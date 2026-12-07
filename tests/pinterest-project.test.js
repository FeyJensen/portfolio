import assert from 'node:assert/strict';
import { test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

test('Pinterest photo downloader page renders at its registered route', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const [{ default: App }, { pageFromPath, pageMeta }] = await Promise.all([
      server.ssrLoadModule('/src/App.jsx'),
      server.ssrLoadModule('/src/routes.js'),
    ]);
    const path = '/projects/pinterest-photo-downloader';
    const html = renderToStaticMarkup(React.createElement(App, { initialPath: path }));
    assert.equal(pageFromPath(path), 'pinterest-photo-downloader');
    assert.match(html, /<h1>Pinterest Photo Downloader<\/h1>/);
    assert.match(html, /href="https:\/\/github\.com\/FeyJensen\/Pinterest-Board-Photo-Saver"/);
    assert.equal((html.match(/href="https:\/\/github\.com\/FeyJensen\/Pinterest-Board-Photo-Saver"/g) || []).length, 3);
    assert.match(html, /src="\/assets\/photos\/pinterest-photo-downloader\.webp"/);
    assert.match(html, /src="\/assets\/photos\/pinterest-project-workspace\.webp"[^>]*>[\s\S]*?<h2>How it works<\/h2>/);
    assert.match(html, /public Pinterest board/);
    assert.match(html, /Choose a folder on your computer/);
    assert.match(html, /Behind the project/);
    assert.match(html, /Python and Tkinter/);
    assert.match(html, /additional pages\s+of pins/);
    assert.match(html, /background thread/);
    assert.match(html, /<footer class="site-footer">/);
    assert.match(pageMeta['pinterest-photo-downloader'].title, /Pinterest Photo Downloader/);
  } finally {
    await server.close();
  }
});
