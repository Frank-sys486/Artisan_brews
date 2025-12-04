import { Product } from "@/lib/products";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { ProductCustomizer } from "./ProductCustomizer";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
        className="h-full"
      >
        <Card 
          className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-card h-full flex flex-col cursor-pointer"
          onClick={() => setIsCustomizerOpen(true)}
        >
          <div className="relative aspect-square overflow-hidden bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            
            {/* Quick Add Button Overlay */}
            <div className="absolute bottom-3 right-3 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="bg-white text-primary rounded-full p-2 shadow-lg">
                <Plus size={20} />
              </div>
            </div>
          </div>
          
          <CardContent className="p-4 flex-grow">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-serif text-lg font-semibold text-foreground leading-tight">{product.name}</h3>
              <span className="font-sans font-bold text-primary ml-2">${product.price.toFixed(2)}</span>
            </div>
            <p className="text-muted-foreground text-xs line-clamp-2">{product.description}</p>
          </CardContent>
        </Card>
      </motion.div>

      <ProductCustomizer 
        product={product} 
        isOpen={isCustomizerOpen} 
        onClose={() => setIsCustomizerOpen(false)} 
      />
    </>
  );
}
