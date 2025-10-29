import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Chat with AI", path: "/chat" }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container h-16 px-4 mx-auto flex items-center md:grid md:grid-cols-3">
        <div className="mr-8 md:mr-0 md:justify-self-start">
          <Logo showText={false} />
        </div>

        {/* Desktop Navigation (center column) */}
        <div className="hidden md:flex items-center justify-center">
          <div className="flex gap-8 justify-between w-full max-w-xl">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <Link
                to="/services"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname.startsWith("/services")
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                Services
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-1/2 -translate-x-1/2 mt-3 w-56 rounded-lg border border-border bg-popover shadow-lg p-2">
                <div className="flex flex-col">
                  <Link to="/services/car-rental" className="px-3 py-2 rounded-md hover:bg-accent/10">Car Rental</Link>
                  <Link to="/services/bus-services" className="px-3 py-2 rounded-md hover:bg-accent/10">Bus Services</Link>
                  <Link to="/services/tempo-traveller" className="px-3 py-2 rounded-md hover:bg-accent/10">Tempo Traveller</Link>
                  <Link to="/services/tour-packages" className="px-3 py-2 rounded-md hover:bg-accent/10">Tour Packages</Link>
                </div>
              </div>
            </div>

            <Link
              to="/chat"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/chat") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Chat with AI
            </Link>
          </div>
        </div>

        {/* Desktop CTA (right column) */}
        <div className="hidden md:flex items-center justify-end">
          <Link to="/contact">
            <Button className="bg-transparent border border-white text-white hover:bg-white/10">Book Now</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="ml-auto md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-transparent border border-white text-white hover:bg-white/10">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
