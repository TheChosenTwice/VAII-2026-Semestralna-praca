(function () {
    function initializeDiscussionSearch() {
        const list = document.querySelector('.discussion-list-all');
        const searchInput = document.querySelector('#discussion-search');
        const sortSelect = document.querySelector('#discussion-sort');
        const categoryNav = document.querySelector('[data-category-filters]');

        if (!list || !searchInput || !sortSelect || !categoryNav) {
            return;
        }

        const rows = Array.from(list.querySelectorAll('.discussion-row'));
        const noResults = list.querySelector('[data-no-discussions]');
        const countLabel = list.querySelector('[data-discussion-count]');
        const totalLabel = list.querySelector('[data-discussion-total]');
        const resetButtons = document.querySelectorAll('[data-reset-filters]');
        const totalRows = rows.length;
        let selectedCategory = '';

        function normalize(value) {
            return value.trim().toLocaleLowerCase();
        }

        function getCategories() {
            return Array.from(new Set(rows.map(function (row) {
                return row.dataset.category || 'Uncategorized';
            }))).sort(function (first, second) {
                return first.localeCompare(second);
            });
        }

        function renderCategoryFilters() {
            getCategories().forEach(function (category) {
                const link = document.createElement('a');
                link.href = '#';
                link.dataset.category = category;
                link.textContent = '# ' + category;
                link.setAttribute('aria-current', 'false');
                categoryNav.appendChild(link);
            });
            categoryNav.hidden = rows.length === 0;
        }

        function updateActiveCategory() {
            categoryNav.querySelectorAll('[data-category]').forEach(function (link) {
                link.setAttribute(
                    'aria-current',
                    String(link.dataset.category === selectedCategory)
                );
            });
        }

        function sortRows() {
            const direction = sortSelect.value === 'oldest' ? 1 : -1;
            rows.sort(function (first, second) {
                const firstDate = Number(first.dataset.createdAt) || 0;
                const secondDate = Number(second.dataset.createdAt) || 0;
                return (firstDate - secondDate) * direction;
            });
            rows.forEach(function (row) {
                list.insertBefore(row, list.querySelector('.list-footer'));
            });
        }

        function applyFilters() {
            const query = normalize(searchInput.value);
            let visibleCount = 0;

            rows.forEach(function (row) {
                const searchableText = normalize([
                    row.dataset.title,
                    row.dataset.author,
                    row.dataset.category
                ].join(' '));
                const matchesSearch = searchableText.includes(query);
                const matchesCategory = !selectedCategory
                    || row.dataset.category === selectedCategory;
                row.hidden = !(matchesSearch && matchesCategory);
                if (!row.hidden) {
                    visibleCount++;
                }
            });

            if (noResults) {
                noResults.hidden = visibleCount > 0;
            }
            if (countLabel) {
                countLabel.textContent = 'Showing ' + visibleCount + ' of '
                    + totalRows + ' discussion' + (totalRows === 1 ? '' : 's');
            }
            if (totalLabel) {
                totalLabel.textContent = String(visibleCount);
            }
        }

        function resetFilters() {
            searchInput.value = '';
            selectedCategory = '';
            sortSelect.value = 'newest';
            updateActiveCategory();
            sortRows();
            applyFilters();
        }

        categoryNav.addEventListener('click', function (event) {
            const link = event.target.closest('[data-category]');
            if (!link) {
                return;
            }
            event.preventDefault();
            selectedCategory = selectedCategory === link.dataset.category
                ? ''
                : link.dataset.category;
            updateActiveCategory();
            applyFilters();
        });

        searchInput.addEventListener('input', applyFilters);
        searchInput.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                searchInput.value = '';
                applyFilters();
            }
        });
        sortSelect.addEventListener('change', function () {
            sortRows();
            applyFilters();
        });
        resetButtons.forEach(function (button) {
            button.addEventListener('click', resetFilters);
        });

        renderCategoryFilters();
        sortRows();
        applyFilters();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeDiscussionSearch, { once: true });
    } else {
        initializeDiscussionSearch();
    }
}());