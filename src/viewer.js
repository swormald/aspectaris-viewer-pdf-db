function imageUrl(value, baseUrl) {
  if (!value) return;
  try {
    const url = new URL(value, baseUrl);
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.href;
  } catch {
    // The citation remains available when a preview is missing or invalid.
  }
}

function makeTile(row, baseUrl) {
  const button = document.createElement('button');
  button.className = 'ot-publication';
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');

  const cover = document.createElement('span');
  cover.className = 'ot-citation-thumbnail';
  const citationCover = document.createElement('span');
  citationCover.className = 'ot-citation-thumbnail__citation';
  const year = document.createElement('small');
  year.textContent = [row.author, row.year].filter(Boolean).join(' · ');
  const coverTitle = document.createElement('strong');
  coverTitle.textContent = row.title;
  citationCover.append(year, coverTitle);
  cover.append(citationCover);

  const preview = row.preview;
  const url = imageUrl(preview?.kind === 'image' ? preview.url : row.thumbnailUrl, baseUrl);
  if (url) {
    const image = document.createElement('img');
    image.alt = preview?.alt || '';
    image.loading = 'lazy';
    image.className = 'ot-citation-thumbnail__pending';
    image.addEventListener('load', () => {
      image.removeAttribute('class');
      cover.replaceChildren(image);
    }, { once: true });
    image.addEventListener('error', () => image.remove(), { once: true });
    image.src = url;
    cover.append(image);
  }

  const summary = document.createElement('span');
  const title = document.createElement('strong');
  title.textContent = row.title;
  const citation = document.createElement('small');
  citation.textContent = [row.author, row.year, row.design, row.access].filter(Boolean).join(' · ');
  summary.append(title, citation);
  const description = row.summary || row.abstract || preview?.description;
  if (description) {
    const excerpt = document.createElement('small');
    excerpt.className = 'ot-publication__excerpt';
    excerpt.textContent = description;
    summary.append(excerpt);
  }
  button.append(cover, summary);
  return button;
}

export function renderPublicationGallery(container, { rows, onSelect, onOpen, baseUrl }) {
  const list = document.createElement('ul');
  list.className = 'ot-publication-list';
  list.setAttribute('aria-label', 'Publications');
  let selected;
  let selectedRow;
  for (const row of rows) {
    const item = document.createElement('li');
    const button = makeTile(row, baseUrl);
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
    const hovered = event.target.closest?.('button');
    if (!selectedRow && hovered && list.contains(hovered)) hovered.click();
    if (selectedRow) onOpen(selectedRow);
  }, { passive: false });
  container.replaceChildren(list);
  if (rows.length === 1) list.querySelector('button').click();
}
