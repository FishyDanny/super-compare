import { Link, NavLink } from "react-router-dom";
import { TrendingUp, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/about", label: "About" },
] as const;

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "text-sm transition-colors",
    isActive
      ? "text-secondary font-semibold"
      : "text-muted-foreground hover:text-foreground",
  );

export const Navbar = () => {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <TrendingUp className="h-6 w-6 text-secondary" />
          <span className="text-xl font-bold text-primary">RetireMate</span>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
          <Button variant="hero" asChild>
            <Link to="/questionnaire">Get Started</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open navigation menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-6 mt-8">
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === "/"} className={navLinkClass}>
                  {label}
                </NavLink>
              ))}
              <Button variant="hero" asChild className="w-full">
                <Link to="/questionnaire">Get Started</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};
