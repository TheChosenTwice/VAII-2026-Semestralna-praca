<?php

/** @var \Framework\Support\LinkGenerator $link */
/** @var \Framework\Auth\AppUser $user */
/** @var array<int, array{user: \App\Models\User, topics: array<int, array{topic: \App\Models\Topic, category: ?\App\Models\Category}>}> $users */
?>

<main class="discussions-page">
    <div class="discussion-heading">
        <h1>Discussions</h1>
        <?php if ($user->isLoggedIn()) { ?>
            <div class="discussion-actions">
                <a class="btn btn-secondary" href="<?= $link->url('topic.mytopics') ?>">My topics</a>
                <a class="btn btn-primary" href="<?= $link->url('topic.create') ?>">Create new topic</a>
            </div>
        <?php } ?>
    </div>
    <p class="page-description">Ask questions, share ideas, and join the conversation</p>

    <div class="discussions-layout">
        <aside class="discussion-sidebar">
            <p class="section-label">BROWSE</p>
            <div class="browse-buttons">
                <button type="button" data-reset-filters>All discussions</button>
            </div>

            <p class="section-label">CATEGORIES</p>
            <nav class="categories" aria-label="Filter by category" data-category-filters></nav>

            <h2>A space for everyone</h2>
            <p>Be curious, stay respectful, and<br>keep the conversation helpful.</p>
            <a class="guidelines" href="#">Community guidelines</a>
        </aside>

        <section class="discussion-content">
            <div class="discussion-tools">
                <label class="search-box">
                    <span>⌕</span>
                    <input id="discussion-search" type="search" placeholder="Search discussions"
                           aria-label="Search by topic, user, or category">
                </label>
                <select class="activity-button" id="discussion-sort" aria-label="Sort discussions">
                    <option value="newest">Newest posts</option>
                    <option value="oldest">Oldest posts</option>
                </select>
                <button class="activity-button reset-filters" type="button" data-reset-filters>Reset filters</button>
            </div>

            <div class="discussion-list discussion-list-all">
                <header class="list-header">
                <div><h2>Discussion list</h2><small data-discussion-total><?= array_sum(array_map(
                    static fn(array $userData): int => count($userData['topics']),
                    $users
                )) ?></small></div>
                <div class="list-columns"><span>Replies</span><span>Activity</span></div>
            </header>

            <p class="no-discussions" data-no-discussions role="status" hidden>No discussions match your filters.</p>

            <?php
            $topicCount = 0;
            foreach ($users as $userData) {
                $author = $userData['user'];

                foreach ($userData['topics'] as $topicData) {
                    $topic = $topicData['topic'];
                    $category = $topicData['category'];
                    $topicCount++;
                    ?>
                <article class="discussion-row"
                         data-title="<?= e($topic->getTitle()) ?>"
                         data-author="<?= e($author->getName()) ?>"
                         data-category="<?= e($category?->getName() ?? 'Uncategorized') ?>"
                         data-created-at="<?= e($topic->getCreatedAt()->format('U')) ?>">
                    <div class="discussion-main">
                        <span class="avatar">
                            <img src="<?= $link->asset($author->getProfilePicture()) ?>"
                                 alt="<?= e($author->getName()) ?>'s profile picture">
                        </span>
                        <div>
                            <a href="<?= $link->url('topic.index', ['id' => $topic->getId()]) ?>"><?= e($topic->getTitle()) ?></a>
                            <p><?= e($category?->getName() ?? 'Uncategorized') ?> · <?= e($author->getName()) ?></p>
                        </div>
                    </div>
                    <div class="discussion-stats">
                        <span>—</span>
                        <span><?= e($topic->getCreatedAt()->format('Y-m-d H:i')) ?></span>
                    </div>
                </article>
                <?php }
            } ?>

            <footer class="list-footer">
                <span data-discussion-count>Showing <?= $topicCount ?> discussion<?= $topicCount === 1 ? '' : 's' ?></span>
                <nav><a href="#">1</a><a href="#">2</a><a href="#">3</a><a href="#">22</a></nav>
            </footer>
            </div>
        </section>
    </div>
</main>
