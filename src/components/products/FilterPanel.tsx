import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FunnelSimple } from '@phosphor-icons/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export type FilterState = {
  categories: string[];
  roastLevel: string[];
  origins: string[];
  maxPrice: number;
};

type FilterPanelProps = {
  filters: FilterState;
  onToggleCategory: (value: string) => void;
  onToggleRoast: (value: string) => void;
  onToggleOrigin: (value: string) => void;
  onPriceChange: (value: number) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onMobileToggle: () => void;
};

export function FilterPanel({
  filters,
  onToggleCategory,
  onToggleRoast,
  onToggleOrigin,
  onPriceChange,
  onReset,
  mobileOpen,
  onMobileToggle,
}: FilterPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (panelRef.current) {
      if (mobileOpen) {
        gsap.to(panelRef.current, {
          x: 0,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        gsap.to(panelRef.current, {
          x: '-100%',
          duration: 0.3,
          ease: 'power2.in',
        });
      }
    }
  }, [mobileOpen]);

  return (
    <>
      {/* Мобильная кнопка-триггер */}
      <button
        className="fixed bottom-4 right-4 z-50 md:hidden bg-primary text-primary-foreground p-3 rounded-full shadow-lg"
        onClick={onMobileToggle}
      >
        <FunnelSimple size={24} />
      </button>

      {/* Панель фильтров */}
      <div
        ref={panelRef}
        className={`fixed top-0 left-0 h-full w-80 bg-background border-r shadow-xl z-40 p-4 overflow-y-auto transform -translate-x-full md:translate-x-0 md:relative md:block ${
          mobileOpen ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Фильтры</h2>
          <button
            onClick={onReset}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Сбросить все
          </button>
        </div>

        <Accordion type="multiple" defaultValue={['categories', 'roast', 'origins', 'price']}>
          {/* Категории */}
          <AccordionItem value="categories">
            <AccordionTrigger>Категории</AccordionTrigger>
            <AccordionContent className="space-y-2">
              {['Зерновой', 'Молотый', 'В капсулах', 'Растворимый'].map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category}`}
                    checked={filters.categories.includes(category)}
                    onCheckedChange={() => onToggleCategory(category)}
                  />
                  <Label htmlFor={`category-${category}`}>{category}</Label>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>

          {/* Степень обжарки */}
          <AccordionItem value="roast">
            <AccordionTrigger>Степень обжарки</AccordionTrigger>
            <AccordionContent className="space-y-2">
              {['Светлая', 'Средняя', 'Темная'].map((roast) => (
                <div key={roast} className="flex items-center space-x-2">
                  <Checkbox
                    id={`roast-${roast}`}
                    checked={filters.roastLevel.includes(roast)}
                    onCheckedChange={() => onToggleRoast(roast)}
                  />
                  <Label htmlFor={`roast-${roast}`}>{roast}</Label>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>

          {/* Страна происхождения */}
          <AccordionItem value="origins">
            <AccordionTrigger>Страна происхождения</AccordionTrigger>
            <AccordionContent className="space-y-2">
              {['Колумбия', 'Бразилия', 'Эфиопия', 'Вьетнам', 'Коста-Рика'].map((origin) => (
                <div key={origin} className="flex items-center space-x-2">
                  <Checkbox
                    id={`origin-${origin}`}
                    checked={filters.origins.includes(origin)}
                    onCheckedChange={() => onToggleOrigin(origin)}
                  />
                  <Label htmlFor={`origin-${origin}`}>{origin}</Label>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>

          {/* Максимальная цена */}
          <AccordionItem value="price">
            <AccordionTrigger>Максимальная цена</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <Slider
                  value={[filters.maxPrice]}
                  onValueChange={(value) => onPriceChange(value[0])}
                  max={5000}
                  step={100}
                />
                <div className="flex justify-between">
                  <Label>до {filters.maxPrice} ₽</Label>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Оверлей для мобильной версии */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onMobileToggle}
        />
      )}
    </>
  );
}