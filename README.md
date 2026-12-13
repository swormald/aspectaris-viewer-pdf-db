# Aspectaris PDF database viewer

Render publication tiles in the main viewing area. The host resolves the selected organization’s index, passes its rows to the viewer, and handles zoom navigation to the selected paper.

Import `renderPublicationGallery(container, { rows, onSelect })` from `src/viewer.js` and include `src/style.css`. A row provides a title, optional year and study design, and optional `thumbnailUrl`. The callback receives the selected row.

[Open the standalone demo](https://swormald.github.io/aspectaris-viewer-pdf-db/).
