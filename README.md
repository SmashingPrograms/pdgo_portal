# PDGo

Static portfolio and project site for PDGo, an independent software initiative devoted to the public domain.

From this directory, run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Use **Preview theme** in the footer to compare the four styles. The selection carries across pages in the same browser when local storage is available.

The site uses directory indexes for the About and project routes. Serve the directory as a site root on a static host that supports directory indexes.

HTMX 2.0.11 is served locally from `vendor/`. It boosts page links and swaps the header and main content from the destination HTML while keeping the theme selector mounted. Every route serves a complete HTML document, so direct links and navigation without JavaScript work on the same static host.
