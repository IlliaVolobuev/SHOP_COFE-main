import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
};

export function Seo({ title, description, schema }: SeoProps) {
  useEffect(() => {
    // Устанавливаем заголовок страницы
    document.title = title;

    // Обновляем или создаем meta-тег description
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    // Удаляем существующую schema, если есть
    const existingSchema = document.getElementById("page-schema");
    if (existingSchema) {
      existingSchema.remove();
    }

    // Добавляем новую schema, если она предоставлена
    if (schema) {
      const script = document.createElement("script");
      script.id = "page-schema";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    // Функция очистки при размонтировании компонента
    return () => {
      const currentSchema = document.getElementById("page-schema");
      if (currentSchema) {
        currentSchema.remove();
      }
    };
  }, [title, description, schema]);

  return null;
}