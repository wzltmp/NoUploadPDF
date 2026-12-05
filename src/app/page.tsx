import Link from "next/link";
import { groupedTools } from "@/lib/tools";

export default function Home() {
  return (
    <main className="frame pb-6">
      <div className="home-intro">
        <h1 className="font-semibold tracking-tight">Your PDF toolbox</h1>
        <p className="mt-1 text-muted">Free tools for your browser. Your files stay on your device.</p>
      </div>
      <div id="tools" className="tool-directory">
        {groupedTools.map(({ group, tools }) => {
          const firstStatus = tools[0]?.status;
          const sharedStatus = tools.every(({ status }) => status === firstStatus) ? firstStatus : undefined;

          return (
            <section key={group} aria-labelledby={`group-${group}`}>
              <div className="group-heading">
                <h2 id={`group-${group}`}>{group}</h2>
                {sharedStatus && <span className="group-status">{sharedStatus}</span>}
              </div>
              <ul className="tool-list">
                {tools.map(({ slug, name, description, icon: Icon, status }) => (
                  <li key={slug}>
                    <Link href={`/tools/${slug}`} className="tool-link" aria-labelledby={`title-${slug}`}>
                      <Icon aria-hidden="true" size={20} strokeWidth={1.7} className="tool-icon" />
                      <div>
                        <h3 id={`title-${slug}`} className="font-semibold leading-tight">{name}</h3>
                        <p className="tool-description">{description}</p>
                        {!sharedStatus && <span className="tool-status">{status}</span>}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
