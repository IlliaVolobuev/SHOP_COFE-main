import { Card, CardContent } from "@/components/ui/card";
import { ChatCenteredText, Leaf, LockKey } from "@phosphor-icons/react";

export function TrustSection() {
  const trustItems = [
    {
      icon: LockKey,
      title: "Secure payments",
      description:
        "Encrypted checkout, recognized payment networks, and transparent order status updates.",
    },
    {
      icon: ChatCenteredText,
      title: "Customer praise",
      description:
        '"Balanced, fragrant, and surprisingly easy to dial in. Fast delivery and thoughtful packaging."',
    },
    {
      icon: Leaf,
      title: "Sustainable sourcing",
      description:
        "Direct trade partnerships with family farms. Every bag supports ethical growing practices.",
    },
  ];

  return (
    <section className="section-shell bg-background py-16 md:py-24">
      <div className="container space-y-12">
        {/* Заголовок секции */}
        <div className="max-w-2xl space-y-4 text-center md:text-left">
          <p className="font-mono text-small uppercase tracking-[0.2em] text-secondary">
            Trust and safety
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-h2">
            Quality signals designed to feel clear and calm
          </h2>
        </div>

        {/* Сетка карточек доверия */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="border-border bg-card transition duration-300 hover:shadow-lg"
              >
                <CardContent className="space-y-4 p-6">
                  <Icon size={32} weight="regular" className="text-secondary" />
                  <h3 className="font-serif text-h5 text-card-foreground">
                    {item.title}
                  </h3>
                  <p className="text-body text-gray-700 leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}