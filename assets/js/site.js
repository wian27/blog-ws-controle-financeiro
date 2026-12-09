(() => {
  const search = document.querySelector('#post-search');
  const chips = [...document.querySelectorAll('.topic-chip')];
  const cards = [...document.querySelectorAll('.post-card')];
  const empty = document.querySelector('#empty-results');
  if (!cards.length) return;

  let selectedCategory = 'all';
  const filterCards = () => {
    const query = (search?.value || '').trim().toLocaleLowerCase('pt-BR');
    let visible = 0;
    cards.forEach((card) => {
      const text = card.dataset.search || '';
      const categoryMatch = selectedCategory === 'all' || text.includes(selectedCategory);
      const textMatch = !query || text.includes(query);
      const show = categoryMatch && textMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible > 0;
  };

  search?.addEventListener('input', filterCards);
  chips.forEach((chip) => chip.addEventListener('click', () => {
    selectedCategory = chip.dataset.category || 'all';
    chips.forEach((item) => item.classList.toggle('is-active', item === chip));
    filterCards();
  }));
})();
