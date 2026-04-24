import { Seo } from "@/seo/Seo";
import { imagePaths } from "@/lib/utils";

export function AboutPage() {
  return (
    <>
      <Seo
        title="About Roast Ritual"
        description="Learn how Roast Ritual sources coffee, roasts in small batches, and helps ..."
      />

      <section className="section-shell bg-background">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5">
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-secondary">
              About
            </p>

            <h1 className="font-serif text-h2 text-foreground">
              Built around the calm discipline of better coffee
            </h1>

            <p className="text-body text-gray-700">
              Roast Ritual curates coffees and brewing tools that feel sensory,
              useful, and transparent. We focus on seasonal sourcing, fresh
              roasting, and equipment that supports repeatable quality at home.
            </p>

            <p className="text-body text-gray-700">
              Every product page is written to reduce uncertainty, helping
              customers choose with confidence through roast detail, origin
              notes, and practical guidance.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={imagePaths.hero}
              alt="barista pouring coffee"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
