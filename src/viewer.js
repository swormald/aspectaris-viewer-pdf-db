function makeTile(row) {
  const button = document.createElement('button');
  button.className = 'ot-publication';
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');

  const cover = document.createElement('span');
  cover.className = 'ot-citation-thumbnail';
  cover.setAttribute('aria-hidden', 'true');
  cover.textContent = row.year ?? '';

  if (row.thumbnailUrl) {
    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('load', () => cover.replaceChildren(image), { once: true });
    image.src = row.thumbnailUrl;
    cover.append(image);
  }

  const summary = document.createElement('span');
  const title = document.createElement('strong');
  title.textContent = row.title;
  const citation = document.createElement('small');
  citation.textContent = [row.year, row.design].filter(Boolean).join(' · ');
  summary.append(title, citation);
  button.append(cover, summary);
  return button;
}

export function renderPublicationGallery(container, { rows, onSelect, onOpen }) {
  const list = document.createElement('ul');
  list.className = 'ot-publication-list';
  list.setAttribute('aria-label', 'Publications');
  let selected;
  let selectedRow;
  for (const row of rows) {
    const item = document.createElement('li');
    const button = makeTile(row);
    button.addEventListener('click', () => {
      selected?.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      selected = button;
      selectedRow = row;
      onSelect(row);
    });
    if (onOpen) {
      button.addEventListener('dblclick', () => onOpen(row));
      button.addEventListener('keydown', event => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        onOpen(row);
      });
    }
    item.append(button);
    list.append(item);
  }
  list.addEventListener('wheel', event => {
    if (!event.metaKey || event.deltaY <= 0 || !onOpen) return;
    event.preventDefault();
    const hovered = event.target.closest('button');
    if (!selectedRow && hovered && list.contains(hovered)) hovered.click();
    if (selectedRow) onOpen(selectedRow);
  }, { passive: false });
  container.replaceChildren(list);
  if (rows.length === 1) list.querySelector('button').click();
}
