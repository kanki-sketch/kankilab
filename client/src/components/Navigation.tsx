import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { useLanguage } from "@/contexts/LanguageContext";
import { Languages } from "lucide-react";

const navItems = [
  { href: "/", label: "ホーム", labelEn: "Home" },
  { href: "/spaces", label: "スペース", labelEn: "Spaces" },
  { href: "/workshops", label: "工房体験", labelEn: "Workshops" },
  { href: "/gallery", label: "ギャラリー", labelEn: "Gallery" },
  { href: "/vr-tour", label: "VRツアー", labelEn: "VR Tour" },
  { href: "/exhibitions", label: "展覧会", labelEn: "Exhibitions" },
  { href: "/events", label: "イベント", labelEn: "Events" },
  { href: "/contact", label: "お問い合わせ", labelEn: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Kanki Lab" className="h-12 w-auto" />
          <span className="hidden sm:inline text-sm text-muted-foreground">
            Kanki Lab
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={location === item.href ? "secondary" : "ghost"}
                size="sm"
                className="text-sm"
              >
                {language === "ja" ? item.label : item.labelEn}
              </Button>
            </Link>
          ))}
        </nav>

        {/* Language Switcher & Auth & Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const langs: ("ja" | "en" | "zh")[] = ["ja", "en", "zh"];
              const currentIndex = langs.indexOf(language);
              const nextIndex = (currentIndex + 1) % langs.length;
              setLanguage(langs[nextIndex]);
            }}
            className="hidden sm:flex items-center gap-1"
          >
            <Languages className="h-4 w-4" />
            <span className="text-xs">
              {language === "ja" ? "EN" : language === "en" ? "中文" : "日本語"}
            </span>
          </Button>
          {/* Auth buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">
                  {user?.name || "ゲスト"}
                </span>
                <Button variant="outline" size="sm" onClick={() => logout()}>
                  ログアウト
                </Button>
              </>
            ) : (
              <Button variant="outline" size="sm" asChild>
                <a href={getLoginUrl()}>ログイン</a>
              </Button>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">メニューを開く</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    <div
                      className={`flex items-center justify-between py-2 px-3 rounded-md transition-colors ${
                        location === item.href
                          ? "bg-secondary text-secondary-foreground"
                          : "hover:bg-muted"
                      }`}
                    >
                      <span className="font-medium">{item.label}</span>
                      <span className="text-sm text-muted-foreground">
                        {item.labelEn}
                      </span>
                    </div>
                  </Link>
                ))}
                
                {/* Auth - Mobile */}
                <div className="border-t pt-4 mt-4">
                  {isAuthenticated ? (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground px-3">
                        {user?.name || "ゲスト"} としてログイン中
                      </p>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          logout();
                          setIsOpen(false);
                        }}
                      >
                        ログアウト
                      </Button>
                    </div>
                  ) : (
                    <Button variant="default" className="w-full" asChild>
                      <a href={getLoginUrl()}>ログイン</a>
                    </Button>
                  )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
