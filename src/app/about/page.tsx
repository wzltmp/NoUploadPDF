import type { Metadata } from "next";

export const metadata: Metadata = { title: "About | NoUploadPDF" };

export default function About() {
  return (
    <main className="frame py-8 sm:py-12">
      <h1 className="text-4xl font-semibold tracking-tight">About NoUploadPDF</h1>
      <div className="mt-4 max-w-prose space-y-3 text-lg text-muted">
        <p>NoUploadPDF is designed to handle PDF files in your browser. Your files are never uploaded.</p>
        <p>You can browse the tool directory today. Tools marked “Coming soon” are still in development.</p>
      </div>
    </main>
  );
}
