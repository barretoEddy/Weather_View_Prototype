import { Cloud } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Link } from "wouter";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/">
          <div className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-3 py-2 cursor-pointer" data-testid="link-home">
            <Cloud className="h-6 w-6 text-primary" />
            <span className="font-display text-xl font-semibold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              WeatherView
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
