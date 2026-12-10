import type { Metadata } from "next";
import Split from "@/components/Split";
import JacketRailEditorial from "@/components/JacketRailEditorial";
import { railJackets } from "@/lib/catalog";

// Design preview only: kept out of search results and the sitemap.
export const metadata: Metadata = {
  title: "Rail design preview",
  robots: { index: false, follow: false },
};

export default function RailPreviewPage() {
  return (
    <main className="section">
      <div className="container">
        <header className="section-intro">
          <h1>
            <Split>Puffer jackets, hung on the rail</Split>
          </h1>
          <p>Hover a jacket to see its back. Open one for the details, sizes and the bag.</p>
        </header>
      </div>
      <JacketRailEditorial jackets={railJackets()} />
    </main>
  );
}
