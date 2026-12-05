import { FileLock2 } from "lucide-react";
import Link from "next/link";
import { groupedTools } from "@/lib/tools";
import GroupDropdown from "./group-dropdown";

export default function SiteHeader() {
  return (
    <header className="border-b border-line bg-card">
      <div className="frame header-inner">
        <Link href="/" className="brand">
          <FileLock2 aria-hidden="true" size={27} className="text-accent" />
          NoUploadPDF
        </Link>
        <nav aria-label="Main navigation" className="site-nav">
          {groupedTools.map(({ group, tools }) => (
            <GroupDropdown key={group} group={group}>
              {tools.map(({ slug, name }) => (
                <li key={slug}><Link href={`/tools/${slug}`}>{name}</Link></li>
              ))}
            </GroupDropdown>
          ))}
          <Link href="/about" className="nav-trigger">About</Link>
        </nav>
      </div>
    </header>
  );
}
