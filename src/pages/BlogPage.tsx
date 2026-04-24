import { Card, CardContent } from "@/components/ui/card";
import { imagePaths } from "@/lib/utils";
import { Seo } from "@/seo/Seo";

const articles = [
  {
    title: 'How to choose a roast for filter brewing',
    copy: 'A practical framework for matching light, medium, and dark roasts to brewing goals and flavor preference.',
    imageUrl: imagePaths.beans,
    alt: 'whole coffee beans',
  },
  {
    title: 'Grinding coffee for clarity and sweetness',
    copy: 'Understand how grind consistency changes extraction, texture, and cup balance in everyday brewing.',
    imageUrl: imagePaths.ground,
    alt: 'ground coffee preparation',
  },
  {
    title: 'A starter guide to thoughtful coffee gifting',
    copy: 'Pair beans, accessories, and tasting notes to create a gift that feels personal and easy to enjoy.',
    imageUrl: imagePaths.gift,
    alt: 'coffee gift box',
  },
];

export function BlogPage() {
  return (
    <>
      <Seo
        title="Brewing Guides | Roast Ritual"
        description="Read practical brewing guides and coffee education content designed to help customers choose and brew with more confidence."
      />

      <section className="section-shell bg-muted">
        <div className="container space-y-8">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-small uppercase tracking-[0.2em] text-secondary">
              Blog
            </p>
            <h1 className="font-serif text-h2 text-foreground">
              Brewing guides for better decisions and better cups
            </h1>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <Card key={article.title} className="overflow-hidden">
              <div className="block">
                <img
                  src={article.imageUrl}
                  alt={article.alt}
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
                <CardContent className="p-4">
                  <h2 className="text-primary font-semibold text-lg">
                    {article.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mt-2">
                    {article.copy}
                  </p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
