# Aspectaris PDF database viewer

Render publication tiles in the main viewing area. Scroll browses the gallery. Double-click or press Enter to open a tile. Command + scroll down opens the selected tile.

Import `renderPublicationGallery(container, { rows, baseUrl, onSelect, onOpen })` from `src/viewer.js` and include `src/style.css`. Each row has a title and can include author, year, study design, access status, and a summary or abstract excerpt. Both callbacks receive the full row.

For a cover, supply `preview: { kind: "image", url, alt }`. URLs can point to an existing image host or a database-hosted file. Relative URLs resolve against `baseUrl`, typically the organization index URL. The previous `thumbnailUrl` field also works. A row without a working image displays its citation as the cover.

[Open the standalone demo](https://swormald.github.io/aspectaris-viewer-pdf-db/).

Set `data-tile-size` to `compact` or `large` on the gallery or an
ancestor for fixed-density layouts. The default fits the available columns
to the result count. The manifest can specify a readable `displayName`
and icon and site links in `entrypoints`.
