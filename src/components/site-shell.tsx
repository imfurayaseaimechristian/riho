import { Header } from "./header";
import { Footer } from "./footer";
import { Suspense } from "react";
import { AnalyticsTracker } from "./analytics-tracker";
import { getContentBlocks, getManagedSitePages, getSiteSetting } from "@/lib/content";
import { notFound } from "next/navigation";

export async function SiteShell({ children, page }: { children: React.ReactNode; page?: string }) {
  const organisation = await getSiteSetting("siteName", "ROCK OF HOPE");
  const managedPages = await getManagedSitePages();
  const currentPage = managedPages.find((sitePage) => sitePage.slug === page);
  if (currentPage && currentPage.status !== "published") notFound();

  const hiddenPageSlugs = managedPages
    .filter((sitePage) => sitePage.status !== "published")
    .map((sitePage) => sitePage.slug);
  const pageTitles = Object.fromEntries(managedPages.map((sitePage) => [sitePage.slug, sitePage.title]));
  const extraBlocks = page ? await getContentBlocks(page) : [];
  return (
    <div className="public-shell">
      <Suspense fallback={null}>
        <AnalyticsTracker />
      </Suspense>
      <Header organisation={organisation} hiddenPageSlugs={hiddenPageSlugs} pageTitles={pageTitles} />
      <main>
        {children}
        {extraBlocks.length > 0 && (
          <section className="bg-white py-16" data-cms-page={page}>
            <div className="content-shell space-y-12">
              {extraBlocks
                .filter((block) => !["hero-eyebrow", "hero-title", "hero-intro", "hero-image"].includes(block.key))
                .map((block) => (
                  <article key={block.id} className="grid gap-6 border-b border-[#0b5d3b]/10 pb-12 last:border-0 md:grid-cols-[.45fr_1fr]">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">{block.section}</p>
                      <h2 className="display-font mt-3 text-3xl text-[#0b5d3b]">{block.label}</h2>
                    </div>
                    <div>
                      {block.image && <img src={block.image} alt={block.value || block.label} className="mb-5 max-h-[480px] w-full rounded-[6px] object-cover" />}
                      {block.value && <p className="max-w-[700px] text-base leading-8 text-[#5c7067]">{block.value}</p>}
                      {block.link && <a href={block.link} className="mt-5 inline-flex rounded-[4px] bg-[#0b5d3b] px-5 py-3 text-sm font-black text-white">{block.type === "button" ? block.value || "Learn more" : "Open link"}</a>}
                    </div>
                  </article>
                ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
