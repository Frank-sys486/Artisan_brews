import { Link } from "wouter";
import { ShoppingBag, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartSheet } from "@/components/cart/CartSheet";
import { useCart } from "@/lib/CartContext";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-border py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-primary text-primary-foreground p-2 rounded-full transition-transform group-hover:rotate-12">
              <Coffee size={20} />
            </div>
            <span className={cn(
              "font-serif text-xl font-bold tracking-tight transition-colors",
              scrolled ? "text-foreground" : "text-white"
            )}>
              Artisan Brews
            </span>
        </Link>

        <div className="flex items-center gap-4">
          <CartSheet>
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "relative hover:bg-primary/10 transition-colors",
                scrolled ? "text-foreground" : "text-white hover:text-white hover:bg-white/20"
              )}
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-in zoom-in">
                  {itemCount}
                </span>
              )}
            </Button>
          </CartSheet>
        </div>
      </div>
    </nav>
  );
}
