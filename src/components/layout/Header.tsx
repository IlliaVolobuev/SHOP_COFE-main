import { useState } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@animaapp/playground-react-sdk";
import {
  List,
  MagnifyingGlass,
  ShoppingCart,
  User,
  X,
} from "@phosphor-icons/react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type HeaderProps = {
  cartCount: number;
  onCartOpen: () => void;
};

const navItems = [
  { label: "Shop", href: "/products", matcher: "/products" },
  { label: "About", href: "/about", matcher: "/about" },
  { label: "Blog", href: "/blog", matcher: "/blog" },
  { label: "Contact", href: "/contact", matcher: "/contact" },
];

export function Header({ cartCount, onCartOpen }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = typeof useAuth === "function" ? useAuth() : null;
  const user = auth?.user ?? null;
  const login = auth?.login ?? (async () => {});
  const logout = auth?.logout ?? (async () => {});
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}#products`);
    } else {
      navigate("/#products");
    }
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const handleNavClick = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
    setIsMobileOpen(false);
  };

  const isActiveRoute = (item: typeof navItems[0]) => {
    if (item.matcher) {
      return location.pathname === item.matcher;
    }
    return item.label === "Shop" && location.pathname === "/";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex min-h-16 items-center justify-between gap-4 px-4 md:px-8">
        {/* Логотип */}
        <Link to="/" className="flex items-center gap-3" aria-label="Roast Ritual home">
          <div className="rounded-lg bg-primary px-3 py-2">
            <span className="font-serif text-h6 text-primary-foreground">RR</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-serif text-h6 text-foreground">Roast Ritual</p>
          </div>
        </Link>

        {/* Десктопная навигация */}
        <NavigationMenu className="hidden md:block">
          <NavigationMenuList className="flex gap-1">
            {navItems.map((item) => {
              const isActive = isActiveRoute(item);
              return (
                <NavigationMenuItem key={item.label}>
                  <button
                    type="button"
                    onClick={handleNavClick(item.href)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                      isActive
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </button>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Правая секция: поиск, корзина, пользователь */}
        <div className="flex items-center gap-2">
          {/* Поиск */}
          {isSearchOpen ? (
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <Input
                type="text"
                placeholder="Поиск..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-48 md:w-64"
                autoFocus
              />
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="h-9 w-9"
              >
                <MagnifyingGlass size={18} />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                onClick={() => setIsSearchOpen(false)}
              >
                <X size={18} />
              </Button>
            </form>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
              className="text-foreground hover:bg-primary hover:text-primary-foreground"
            >
              <MagnifyingGlass size={20} />
            </Button>
          )}

          {/* Корзина */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onCartOpen}
            className="relative text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Button>

          {/* Пользователь / Аутентификация */}
          {user ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              className="text-foreground hover:bg-primary hover:text-primary-foreground"
            >
              <User size={20} />
            </Button>
          ) : (
            <Button
              variant="default"
              size="sm"
              onClick={login}
              className="hidden sm:flex"
            >
              Войти
            </Button>
          )}

          {/* Мобильное меню бургер */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            <List size={24} />
          </Button>
        </div>
      </div>

      {/* Мобильное меню */}
      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px] md:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
          <nav className="fixed right-0 top-0 z-50 h-full w-64 border-l border-border bg-background/95 shadow-2xl backdrop-blur-md md:hidden">
            <div className="border-b border-border bg-card/90 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-lg text-foreground">Menu</p>
                  <p className="text-xs text-muted-foreground">Navigate Roast Ritual</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileOpen(false)}
                >
                  <X size={24} />
                </Button>
              </div>
            </div>
            <div className="p-4">
              <div className="rounded-xl border border-border bg-card/95 p-2 shadow-sm">
                <ul className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={handleNavClick(item.href)}
                        className={cn(
                          "w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-foreground transition duration-300 ease-in hover:bg-primary hover:text-primary-foreground",
                          location.pathname === item.href && "bg-primary text-primary-foreground"
                        )}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                  {!user && (
                    <li>
                      <button
                        type="button"
                        onClick={login}
                        className="w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-foreground transition duration-300 ease-in hover:bg-primary hover:text-primary-foreground"
                      >
                        Войти
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
