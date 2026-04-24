import { Seo } from "@/seo/Seo";

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Roast Ritual"
        description="Reach Roast Ritual for wholesale inquiries, product recommendations, and support with brewing equipment or orders."
      />

      <section className="section-shell bg-background">
        <div className="container grid gap-10 lg:grid-cols-2">
          {/* Левая колонка — текстовый контент */}
          <div className="space-y-5">
            <p className="font-mono text-small uppercase tracking-[0.2em] text-secondary">
              Контакты
            </p>
            <h1 className="font-serif text-h2 text-foreground">
              Мы поможем с выбором товара и поддержкой заказов
            </h1>
            <p className="text-body text-gray-780">
              По вопросам приготовления кофе, выбора подарков или помощи после
              покупки — свяжитесь с нами, и мы ответим с практическими
              рекомендациями.
            </p>
          </div>

          {/* Правая колонка — контактные данные */}
          <div className="space-y-3">
            <div className="space-y-2">
              <p className="text-body text-foreground">
                <strong>Email:</strong> hello@roastritual.com
              </p>
              <p className="text-body text-foreground">
                <strong>Телефон:</strong> +1 (415) 555-0192
              </p>
              <p className="text-body text-foreground">
                <strong>Студия:</strong> 128 Market Lane, San Francisco, CA
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
