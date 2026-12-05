import {
  Combine, Scissors, Files, RotateCw, PanelsTopLeft, Images, ImageDown,
  ListOrdered, Droplets, Signature, Shrink, type LucideIcon,
} from "lucide-react";

export const toolGroups = ["Organize", "Convert", "Edit", "Optimize"] as const;

type Tool = {
  group: (typeof toolGroups)[number];
  readonly slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  status: "Coming soon";
};

export const tools: Tool[] = [
  {
    slug: "merge", group: "Organize", name: "Merge PDFs",
    description: "Combine multiple PDFs into one file.",
    icon: Combine, status: "Coming soon",
  },
  {
    slug: "split", group: "Organize", name: "Split PDF",
    description: "Divide a PDF into separate files.",
    icon: Scissors, status: "Coming soon",
  },
  {
    slug: "extract", group: "Organize", name: "Extract pages",
    description: "Save selected pages as a new PDF.",
    icon: Files, status: "Coming soon",
  },
  {
    slug: "rotate", group: "Organize", name: "Rotate pages",
    description: "Turn pages to the right orientation.",
    icon: RotateCw, status: "Coming soon",
  },
  {
    slug: "organize", group: "Organize", name: "Reorder or delete pages",
    description: "Move pages around or remove them.",
    icon: PanelsTopLeft, status: "Coming soon",
  },
  {
    slug: "images-to-pdf", group: "Convert", name: "Images to PDF",
    description: "Collect your images in a single PDF.",
    icon: Images, status: "Coming soon",
  },
  {
    slug: "pdf-to-images", group: "Convert", name: "PDF to images",
    description: "Export PDF pages as image files.",
    icon: ImageDown, status: "Coming soon",
  },
  {
    slug: "page-numbers", group: "Edit", name: "Page numbers",
    description: "Add page numbers to your document.",
    icon: ListOrdered, status: "Coming soon",
  },
  {
    slug: "watermark", group: "Edit", name: "Watermark",
    description: "Place a watermark on your pages.",
    icon: Droplets, status: "Coming soon",
  },
  {
    slug: "sign", group: "Edit", name: "Sign PDF",
    description: "Place your signature on a PDF.",
    icon: Signature, status: "Coming soon",
  },
  {
    slug: "compress", group: "Optimize", name: "Compress PDF",
    description: "Reduce the file size of a PDF.",
    icon: Shrink, status: "Coming soon",
  },
];

export const groupedTools = toolGroups.map((group) => ({
  group,
  tools: tools.filter((tool) => tool.group === group),
}));
