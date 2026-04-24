export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function assetPath(path: string) {
  const normalizedPath = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${normalizedPath}`;
}

export const imagePaths = {
  hero: assetPath("coffee-hero.png"),
  beans: assetPath("coffee-beans.png"),
  ground: assetPath("ground-coffee.png"),
  gift: assetPath("coffee-gift.png"),
  ethiopia: assetPath("ethiopia-yirgacheffe.avif"),
  colombia: assetPath("colombia-house.avif"),
  brazil: assetPath("brazil-espresso.avif"),
  brewKit: assetPath("morning-brew-kit.avif"),
} as const;

export function getCategoryImage(category: string) {
  const normalized = category.toLowerCase();
  if (normalized.includes("whole")) return imagePaths.beans;
  if (normalized.includes("ground")) return imagePaths.ground;
  if (normalized.includes("access")) return imagePaths.gift;
  if (normalized.includes("gift")) return imagePaths.gift;
  return imagePaths.hero;
}

export function getCategoryAlt(category: string) {
  const normalized = category.toLowerCase();
  if (normalized.includes("whole")) return "whole coffee beans";
  if (normalized.includes("ground")) return "ground coffee preparation";
  if (normalized.includes("access")) return "coffee accessories set";
  if (normalized.includes("gift")) return "coffee gift box";
  return "barista pouring coffee";
}

export function getImageAlt(imageUrl: string, fallback = "coffee product") {
  if (imageUrl.includes("coffee-beans")) return "whole coffee beans";
  if (imageUrl.includes("ground-coffee")) return "ground coffee preparation";
  if (imageUrl.includes("coffee-gift")) return "coffee gift box";
  if (imageUrl.includes("coffee-hero")) return "barista pouring coffee";
  return fallback;
}

export function renderStars(rating: number) {
  const roundedRating = Math.round(rating);
  return Array.from({ length: 5 }, (_, index) => index < roundedRating);
}

// Альтернативная версия renderStars с поддержкой половинчатых звезд (опционально)
export function renderStarsWithHalf(rating: number) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  return {
    full: Array(fullStars).fill(true),
    half: hasHalfStar,
    empty: Array(emptyStars).fill(false),
  };
}

// Вспомогательная функция для получения JSX звезд (если нужно в React компонентах)
export function getStarIcons(rating: number) {
  const roundedRating = Math.round(rating);
  return Array.from({ length: 5 }, (_, index) => ({
    filled: index < roundedRating,
    index,
  }));
}

// Функция для валидации рейтинга (ограничение от 0 до 5)
export function validateRating(rating: number): number {
  return Math.min(5, Math.max(0, rating));
}

// Функция для форматирования рейтинга в строку с одним десятичным знаком
export function formatRating(rating: number): string {
  return validateRating(rating).toFixed(1);
}

// Функция для получения CSS класса звезды в зависимости от состояния
export function getStarClassName(filled: boolean, size: "sm" | "md" | "lg" = "md") {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };
  
  return `${sizes[size]} ${filled ? "text-yellow-400" : "text-gray-300"}`;
}
