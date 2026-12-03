# PDF engine

- Run engine code in a Web Worker. Do not use the DOM, React, or `window`.
- Keep file contents entirely in the browser. Do not use `fetch` or analytics.
- Put one PDF operation in each source file.
