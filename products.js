const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.catalogue-card');
document.querySelector('.catalogue-tools').hidden = false;
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  let visible = 0;
  cards.forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    if (card.hidden) card.open = false;
    else visible++;
  });
  document.querySelector('#product-count').textContent = `${visible} product ${visible === 1 ? 'group' : 'groups'}`;
}));
cards.forEach(card => card.addEventListener('toggle', () => {
  const cue = card.querySelector('.details-cue');
  cue.textContent = card.open ? 'Hide details ↑' : 'View details ↓';
  card.querySelector('.expand-mark').textContent = card.open ? '−' : '+';
}));
