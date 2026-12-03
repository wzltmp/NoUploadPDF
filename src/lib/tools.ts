import {
  Combine, Scissors, Files, RotateCw, PanelsTopLeft, Images, ImageDown,
  ListOrdered, Droplets, Signature, Shrink, type LucideIcon,
} from "lucide-react";

export const toolGroups = ["Organize", "Convert", "Edit", "Optimize"] as const;

type Tool = {
  group: (typeof toolGroups)[number];
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  status: "Coming soon";
};

export const tools: Tool[] = [
  { id: "merge", group: "Organize", name: "Merge PDFs", description: "Combine multiple PDFs into one file.", icon: Combine, status: "Coming soon" },
  { id: "split", group: "Organize", name: "Split PDF", description: "Divide a PDF into separate files.", icon: Scissors, status: "Coming soon" },
  { id: "extract", group: "Organize", name: "Extract pages", description: "Save selected pages as a new PDF.", icon: Files, status: "Coming soon" },
  { id: "rotate", group: "Organize", name: "Rotate pages", description: "Turn pages to the right orientation.", icon: RotateCw, status: "Coming soon" },
  { id: "organize", group: "Organize", name: "Reorder or delete pages", description: "Move pages around or remove them.", icon: PanelsTopLeft, status: "Coming soon" },
  { id: "images-to-pdf", group: "Convert", name: "Images to PDF", description: "Collect your images in a single PDF.", icon: Images, status: "Coming soon" },
  { id: "pdf-to-images", group: "Convert", name: "PDF to images", description: "Export PDF pages as image files.", icon: ImageDown, status: "Coming soon" },
  { id: "page-numbers", group: "Edit", name: "Page numbers", description: "Add page numbers to your document.", icon: ListOrdered, status: "Coming soon" },
  { id: "watermark", group: "Edit", name: "Watermark", description: "Place a watermark on your pages.", icon: Droplets, status: "Coming soon" },
  { id: "sign", group: "Edit", name: "Sign PDF", description: "Place your signature on a PDF.", icon: Signature, status: "Coming soon" },
  { id: "compress", group: "Optimize", name: "Compress PDF", description: "Reduce the file size of a PDF.", icon: Shrink, status: "Coming soon" },
];
