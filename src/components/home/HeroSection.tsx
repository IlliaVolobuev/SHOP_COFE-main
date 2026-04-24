import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { imagePaths } from "@/lib/utils";

export function HeroSection() {
  const navigate = useNavigate();
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    timeline
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power1.inOut" }
      )
      .fromTo(
        copyRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power1.inOut" }
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(0.5)" },
        "-=0.2"
      );
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Фоновое изображение */}
      <img
        src={imagePaths.hero}
        alt="barista pouring coffee"
        fetchpriority="high"
        className="h-[75vh] min-h-[540px] w-full object-cover"
      />
      
      {/* Градиентный оверлей */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30" />
      
      {/* Контент */}
      <div className="absolute inset-0">
        <div className="container flex h-full flex-col items-center justify-center px-8 py-16 text-center md:items-start md:text-left">
          <div className="max-w-3xl space-y-6">
            {/* Бейдж */}
            <p className="font-mono text-small uppercase tracking-[0.24em] text-amber-100">
              Small batch roasted weekly
            </p>
            
            {/* Заголовок */}
            <h1
              ref={headlineRef}
              className="font-serif text-4xl leading-tight text-white md:text-5xl lg:text-h1"
            >
              Discover coffee that inspires
              <br />
              every morning ritual
            </h1>
            
            {/* Описание */}
            <p
              ref={copyRef}
              className="max-w-2xl text-lg text-amber-50/90 md:text-xl"
            >
              Artisanal roasts sourced directly from sustainable farms worldwide. 
              Fresh roasted and shipped within 48 hours.
            </p>
            
            {/* CTA кнопки */}
            <div
              ref={ctaRef}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button
                size="lg"
                className="bg-amber-600 text-white hover:bg-amber-700"
                onClick={() => navigate("/products")}
              >
                Shop Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black"
                onClick={() => navigate("/about")}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
