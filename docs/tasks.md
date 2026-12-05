# NoUploadPDF tasks

Each checkbox is one chat’s work. Tick it after checking the result described below.

## Foundation

- [x] **1. Home page and navigation.** Put a brief explanation of the browser-based PDF tools and all eleven
  tool links on the first screen. Open the home page on desktop and mobile and verify that the explanation
  and every tool link are visible together before scrolling or opening a menu.
  Check the top menu on the home page, every tool page and the About page. Open each group dropdown and follow
  its links to the matching tool pages. Follow the separate About link and verify the page explains local processing.
- [ ] **2. Branded favicon.** Give the site a metallic space rocket as its tab icon.
  Open the home page in a fresh browser tab, inspect the icon the page serves, and verify the branded mark is visible.
- [x] **3. Tool pages.** Build a page for each entry in the [tool registry](../src/lib/tools.ts).
  Follow all eleven home-page cards to distinct URLs. Reload each URL and verify that the name, description
  and “Coming soon” status match its registry entry.
- [ ] **4. Shared tool shell.** Move the common tool-page layout into one shell with a place for tool-specific controls.
  Verify that all tool pages use it. Open Merge PDFs and Sign PDF and check that the same shell shows each tool’s own
  title, description and “Coming soon” status.
- [ ] **5. PDF engine in a Web Worker.** Connect the shared shell to a single worker-backed PDF engine.
  In a browser check, pass a labelled two-page PDF to the worker and confirm the shell receives a page count of two.
  Inspect network requests to verify that no file data leaves the browser.

## Tools in home-page order

For each task, connect the operation to its tool page through the shared engine. Check the workflow from the
home-page card through download using sample files. Once it works, update the registry so the card and page both
show the tool is available.

- [ ] **6. Merge PDFs.** Merge two sample bank statements with distinct page labels. Reopen the single output PDF
  and verify every page from the first statement precedes every page from the second.
- [ ] **7. Split PDF.** Split a four-page sample after page two. Open both outputs and verify the first contains
  pages 1 and 2 and the second contains pages 3 and 4.
- [ ] **8. Extract pages.** Select pages 2 and 4 from a four-page sample. Open the downloaded PDF and verify that
  it contains exactly those two pages in that order.
- [ ] **9. Rotate pages.** Turn one sideways page upright in a two-page sample. Reopen the result and verify
  the selected page is upright and its neighbour keeps its original orientation.
- [ ] **10. Reorder or delete pages.** Start with pages labelled A, B and C. Delete B and move C to the front.
  Reopen the output and verify it contains exactly C followed by A.
- [ ] **11. Images to PDF.** Select two photos of notes, put them in the desired reading order and download one PDF.
  Verify it opens with two pages and the correct photo on each.
- [ ] **12. PDF to images.** Export a two-page PDF with a different label on each page. Open both resulting
  images and verify each shows the corresponding page.
- [ ] **13. Page numbers.** Number a three-page PDF. Reopen it and verify the visible numbers read 1, 2 and 3
  on the corresponding pages.
- [ ] **14. Watermark.** Apply a visible watermark to both pages of a two-page sample. Reopen the output and
  verify the mark appears on both pages and the underlying content remains readable.
- [ ] **15. Sign PDF.** Place a signature on a sample form’s signature line. Download and reopen the PDF.
  Verify the signature is visible on the chosen line and the form text is intact.
- [ ] **16. Compress PDF.** Process a known compressible sample, such as a PDF containing a large photo.
  Compare byte counts, then reopen the smaller output and verify every original page is present and readable.
