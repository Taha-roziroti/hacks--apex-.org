import { initForumVotes } from './forum-votes.ts';

type SortMode = 'popular' | 'latest' | 'discussed';

export function initForumHub(): void {
  const hub = document.querySelector<HTMLElement>('[data-forum-hub]');
  if (!hub) return;

  const cards = () =>
    [...hub.querySelectorAll<HTMLElement>('[data-forum-card]')];
  const sortButtons = hub.querySelectorAll<HTMLButtonElement>('[data-forum-sort]');
  const categoryButtons = hub.querySelectorAll<HTMLButtonElement>('[data-forum-category]');
  const searchInput = hub.querySelector<HTMLInputElement>('[data-forum-search]');
  const empty = hub.querySelector<HTMLElement>('[data-forum-empty]');
  const resultsCount = hub.querySelector<HTMLElement>('[data-forum-results-count]');

  let sort: SortMode = 'popular';
  let category = 'all';
  let query = '';

  const apply = () => {
    const normalized = query.trim().toLowerCase();
    let visible = 0;

    const sorted = cards().sort((a, b) => {
      if (sort === 'latest') {
        return Number(b.dataset.latest ?? 0) - Number(a.dataset.latest ?? 0);
      }
      if (sort === 'discussed') {
        return Number(b.dataset.discussed ?? 0) - Number(a.dataset.discussed ?? 0);
      }
      return Number(b.dataset.popular ?? 0) - Number(a.dataset.popular ?? 0);
    });

    const list = hub.querySelector('[data-forum-list]');
    if (list) {
      sorted.forEach((card) => list.appendChild(card));
    }

    sorted.forEach((card) => {
      const cardCategory = card.dataset.category ?? '';
      const haystack = `${card.dataset.title ?? ''} ${card.dataset.excerpt ?? ''}`.toLowerCase();
      const matchesCategory = category === 'all' || cardCategory === category;
      const matchesQuery = !normalized || haystack.includes(normalized);
      const show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (empty) empty.hidden = visible > 0;
    if (resultsCount) {
      const total = cards().length;
      resultsCount.textContent =
        normalized || category !== 'all'
          ? `${visible} discussion${visible === 1 ? '' : 's'} shown`
          : `${total} discussion${total === 1 ? '' : 's'}`;
    }
  };

  sortButtons.forEach((button) => {
    button.addEventListener('click', () => {
      sort = (button.getAttribute('data-forum-sort') as SortMode) ?? 'popular';
      sortButtons.forEach((b) => b.classList.toggle('is-active', b === button));
      apply();
    });
  });

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      category = button.getAttribute('data-forum-category') ?? 'all';
      categoryButtons.forEach((b) => b.classList.toggle('is-active', b === button));
      apply();
    });
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    apply();
  });

  apply();
  initForumVotes();
}