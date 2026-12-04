import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools } from "@/lib/tools";

export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}

function toolForSlug(slug: string) {
  return tools.find((tool) => tool.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/tools/[slug]">) {
  const tool = toolForSlug((await params).slug);
  return { title: `${tool.name} | NoUploadPDF`, description: tool.description };
}

export default async function ToolPage({ params }: PageProps<"/tools/[slug]">) {
  const { name, description, status, icon: Icon } = toolForSlug((await params).slug);

  return (
    <main className="frame py-8 sm:py-12">
      <Link href="/#tools" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent">
        <ArrowLeft aria-hidden="true" size={16} /> All tools
      </Link>
      <article className="mt-6 max-w-3xl rounded-xl border border-line bg-card p-6 sm:p-10">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Icon aria-hidden="true" size={36} strokeWidth={1.65} className="text-accent" />
          <span className="rounded-full bg-badge px-3 py-1 text-sm font-medium text-muted">{status}</span>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{name}</h1>
        <p className="mt-3 text-lg text-muted">{description}</p>
      </article>
    </main>
  );
}
