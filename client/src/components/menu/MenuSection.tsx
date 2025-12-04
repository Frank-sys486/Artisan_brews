import { useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Coffee, Croissant, Bean } from "lucide-react";

export function MenuSection() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProducts = activeTab === "all" 
    ? products 
    : products.filter(p => p.category === activeTab);

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Our Menu</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Curated selection of premium coffees, fresh pastries, and single-origin beans.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <div className="flex justify-center mb-10">
            <TabsList className="bg-muted/50 p-1 h-auto rounded-full">
              <TabsTrigger 
                value="all" 
                className="rounded-full px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                All Items
              </TabsTrigger>
              <TabsTrigger 
                value="coffee" 
                className="rounded-full px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm flex gap-2 items-center"
              >
                <Coffee size={16} /> Coffee
              </TabsTrigger>
              <TabsTrigger 
                value="pastry" 
                className="rounded-full px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm flex gap-2 items-center"
              >
                <Croissant size={16} /> Pastries
              </TabsTrigger>
              <TabsTrigger 
                value="beans" 
                className="rounded-full px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm flex gap-2 items-center"
              >
                <Bean size={16} /> Beans
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}
