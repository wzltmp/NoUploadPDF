# NoUploadPDF product requirements

Visitors can choose a PDF tool, work on files in their browser, and download the result for free.

## Who uses it

| Visitor | What success looks like |
| --- | --- |
| Asha is applying for a loan. | She merges two bank statements in the order the lender requested and downloads one PDF to submit. |
| Ravi needs to return a client’s form today. | He places his signature on the form and downloads a signed copy to send back to the client. |
| Meera has photos of her handwritten notes. | She puts the photos in reading order and downloads one PDF with a photo on each page. |

## Home page and navigation

On the first screen, a visitor can see that NoUploadPDF offers free PDF tools that process files in the browser.
All eleven tool names and their links are visible together on the home page without scrolling or opening a menu.

Every page has a menu at the top with one dropdown per tool group (Organize, Convert, Edit, Optimize).
Each dropdown links to every tool in its group. A separate About link opens a page explaining what NoUploadPDF does
and how it keeps files on the visitor’s device.

## Tools

The home page lists these eleven tools in the order below. Each has its own page and shows “Coming soon”
until its workflow is available. The [tool registry](../src/lib/tools.ts) supplies their names, descriptions and status.

| Tool | What the visitor can do |
| --- | --- |
| Merge PDFs | Combine multiple PDFs into one document in the chosen order. |
| Split PDF | Divide a document at a chosen page boundary and save the parts as separate PDFs. |
| Extract pages | Select individual pages and save them together as a new PDF. |
| Rotate pages | Turn selected pages while preserving the orientation of the others. |
| Reorder or delete pages | Move or remove pages and save the resulting sequence. |
| Images to PDF | Arrange images and create a single PDF with one image per page. |
| PDF to images | Save PDF pages as individual images. |
| Page numbers | Add visible, sequential page numbers to a document. |
| Watermark | Place a visible watermark on PDF pages. |
| Sign PDF | Place a visible signature on a page and save the signed PDF. |
| Compress PDF | Reduce the size of a compressible PDF while keeping its pages readable. |

## Requirements for every tool

- **Privacy.** Files never leave the visitor’s browser during processing. This includes photos, signatures,
  previews and generated results. The visitor chooses where to send a downloaded file.
- **Speed.** Work starts locally without waiting for an upload or a server queue.
  The page stays responsive while a Web Worker processes the document.
- **Simplicity.** A first-time visitor can go from the home page to a downloaded result without an account or sign-up.
- **Cost.** The site must fit Vercel’s free Hobby plan. Serving the app must require no paid PDF service,
  server-side file processing or remote file storage.

Use a metallic space rocket for the browser tab icon.

## Out of scope

Password protection, unlocking password-protected PDFs, accounts, and optical character recognition (OCR).
Meera’s handwritten notes remain images on the PDF pages.
