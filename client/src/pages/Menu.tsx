import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useCart } from "@/lib/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Coffee, ChevronLeft } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/menu/ProductCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export default function Menu() {
  const [activeTab, setActiveTab] = useState("all");
  const { itemCount, total } = useCart();
  const [, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = activeTab === "all" 
    ? products 
    : products.filter(p => p.category === activeTab);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Mobile Header */}
      <header 
        className={cn(
          "sticky top-0 z-20 bg-background/95 backdrop-blur-md transition-all duration-300 px-4 py-3 flex items-center justify-between border-b",
          isScrolled ? "border-border shadow-sm" : "border-transparent"
        )}
      >
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-full">
            <Coffee size={18} />
          </div>
          <span className="font-serif text-lg font-bold">Artisan Brews</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setLocation("/")}>
          Log Out
        </Button>
      </header>

      {/* Category Filter */}
      <div className="sticky top-[60px] z-10 bg-background py-4 px-4 border-b border-border overflow-x-auto no-scrollbar">
        <Tabs defaultValue="all" onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-transparent h-auto p-0 gap-2">
            {["all", "coffee", "pastry", "beans"].map((tab) => (
              <TabsTrigger 
                key={tab}
                value={tab} 
                className="rounded-full border border-input bg-background px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary transition-colors capitalize"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Product Grid */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </main>

      {/* Bottom Cart Bar (Mobile Friendly) */}
      {itemCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-background/0 z-30">
          <div className="bg-primary text-primary-foreground rounded-xl shadow-xl shadow-primary/20 p-4 flex items-center justify-between cursor-pointer hover:scale-[1.02] transition-transform active:scale-[0.98]" onClick={() => setLocation("/checkout")}>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg relative">
                <ShoppingBag size={20} />
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm">View Order</span>
                <span className="text-xs opacity-80">{itemCount} items</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">${(total * 1.08).toFixed(2)}</span>
              <ChevronLeft className="rotate-180" size={20} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
