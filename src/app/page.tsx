import { AppWindow, ArrowDownRight, Check, Download, FileLock2, FileText, LockKeyhole } from "lucide-react";
import { toolGroups, tools } from "@/lib/tools";

const steps = [
  { label: "Choose a PDF", icon: FileText },
  { label: "Your browser does the work", icon: AppWindow },
  { label: "Download the finished file", icon: Download },
];

function DocumentArt() {
  return (
    <div aria-hidden="true" className="document-art">
      <div className="paper-stack">
        <div className="sheet back-sheet" />
        <div className="sheet middle-sheet" />
        <div className="sheet front-sheet">
          <div className="paper-fold" />
          <LockKeyhole size={31} strokeWidth={1.6} />
          <div className="paper-lines"><i /><i /><i /></div>
          <span className="paper-type">PDF</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="border-b border-line">
        <div className="frame flex h-16 items-center justify-between sm:h-20">
          <span className="flex items-center gap-2.5 text-[1.35rem] font-bold tracking-tight">
            <FileLock2 aria-hidden="true" size={29} className="text-accent" />NoUploadPDF
          </span>
          <a href="#tools" className="flex items-center gap-2 rounded-sm text-sm font-semibold hover:text-accent">
            All tools <ArrowDownRight aria-hidden="true" size={16} />
          </a>
        </div>
      </header>
      <main className="frame">
        <section className="hero grid items-center gap-7 py-10 md:grid-cols-[1.6fr_1fr] md:gap-12 md:py-14">
          <div>
            <h1 className="text-balance text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.03] font-semibold tracking-[-0.04em]">
              Your files never leave <span className="text-accent">your computer</span>
            </h1>
            <p className="mt-5 text-base text-muted">
              Free PDF tools that run in your browser.
            </p>
            <ul aria-label="Privacy and pricing" className="mt-4 flex flex-wrap items-center gap-2">
              {["No uploads", "No sign-up", "Free"].map((point) => (
                <li key={point} className="inline-flex items-center gap-1 rounded-full border border-line bg-badge px-2.5 py-1 text-xs font-medium">
                  <Check aria-hidden="true" size={14} strokeWidth={2.25} className="text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <DocumentArt />
        </section>
        <section aria-labelledby="how-it-works-heading" className="grid gap-3 border-t border-line py-5 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-8">
          <h2 id="how-it-works-heading" className="font-semibold tracking-tight">How it works</h2>
          <ol role="list" className="grid gap-3 sm:grid-cols-3">
            {steps.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-muted">
                <Icon aria-hidden="true" size={18} strokeWidth={1.65} className="shrink-0 text-accent" />
                {label}
              </li>
            ))}
          </ol>
        </section>
        <section id="tools" aria-labelledby="tools-heading" className="scroll-mt-6 border-t border-line pt-8 pb-16">
          <div className="mb-5 flex items-baseline gap-3">
            <h2 id="tools-heading" className="text-3xl font-semibold tracking-tight">PDF toolbox</h2>
            <span className="text-sm text-muted">{tools.length} tools</span>
          </div>
          <div className="space-y-8">
            {toolGroups.map((group) => (
              <section key={group} aria-labelledby={`group-${group}`}>
                <h3 id={`group-${group}`} className="mb-3 text-sm font-semibold text-muted">{group}</h3>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {tools.filter((tool) => tool.group === group).map(({ id, name, description, icon: Icon, status }) => (
                    <li key={id} className="rounded-xl border border-line bg-card px-5 py-5 sm:px-6">
                      <div className="mb-5 flex items-start justify-between gap-3">
                        <Icon aria-hidden="true" size={27} strokeWidth={1.65} className="text-accent" />
                        <span className="rounded-full bg-badge px-2.5 py-1 text-xs leading-none font-medium text-muted">{status}</span>
                      </div>
                      <h4 className="text-xl font-semibold tracking-tight">{name}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
