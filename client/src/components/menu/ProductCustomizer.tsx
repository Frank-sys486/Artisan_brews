import { useState } from "react";
import { Product, MilkType, SweetnessLevel, Temperature, Size } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/CartContext";
import { Minus, Plus, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface ProductCustomizerProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductCustomizer({ product, isOpen, onClose }: ProductCustomizerProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  // Customization States
  const [milk, setMilk] = useState<MilkType>("whole");
  const [sweetness, setSweetness] = useState<SweetnessLevel>("100%");
  const [temp, setTemp] = useState<Temperature>("hot");
  const [size, setSize] = useState<Size>("regular");

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      selectedMilk: product.customization?.milk ? milk : undefined,
      selectedSweetness: product.customization?.sweetness ? sweetness : undefined,
      selectedTemperature: product.customization?.temperature ? temp : undefined,
      selectedSize: product.customization?.size ? size : undefined,
    });
    onClose();
    // Reset defaults for next time
    setQuantity(1);
    setMilk("whole");
    setSweetness("100%");
    setTemp("hot");
    setSize("regular");
  };

  const calculatePrice = () => {
    let price = product.price;
    if (product.customization?.size && size === 'large') price += 0.75;
    if (product.customization?.milk && (milk === 'oat' || milk === 'almond')) price += 0.50;
    return (price * quantity).toFixed(2);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto p-0 gap-0 bg-card border-none shadow-2xl">
        {/* Header Image */}
        <div className="relative h-48 w-full overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 text-white hover:bg-white/20 rounded-full"
            onClick={onClose}
          >
            <X size={20} />
          </Button>
          <div className="absolute bottom-4 left-6 text-white">
            <h2 className="font-serif text-2xl font-bold">{product.name}</h2>
            <p className="text-white/80 text-sm">${product.price.toFixed(2)} base price</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-muted-foreground text-sm">{product.description}</p>

          {/* Customization Options */}
          {product.customization && (
            <div className="space-y-6">
              {product.customization.size && (
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Size</Label>
                  <RadioGroup value={size} onValueChange={(v) => setSize(v as Size)} className="grid grid-cols-2 gap-4">
                    <div className={cn("border-2 rounded-lg p-3 cursor-pointer hover:bg-accent transition-all", size === 'regular' ? "border-primary bg-primary/5" : "border-muted")}>
                      <RadioGroupItem value="regular" id="regular" className="sr-only" />
                      <Label htmlFor="regular" className="cursor-pointer flex justify-between w-full">
                        <span>Regular</span>
                        <span>12oz</span>
                      </Label>
                    </div>
                    <div className={cn("border-2 rounded-lg p-3 cursor-pointer hover:bg-accent transition-all", size === 'large' ? "border-primary bg-primary/5" : "border-muted")}>
                      <RadioGroupItem value="large" id="large" className="sr-only" />
                      <Label htmlFor="large" className="cursor-pointer flex justify-between w-full">
                        <span>Large</span>
                        <span className="text-xs font-bold text-primary">+$0.75</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              )}

              {product.customization.temperature && (
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Temperature</Label>
                  <RadioGroup value={temp} onValueChange={(v) => setTemp(v as Temperature)} className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="hot" id="hot" />
                      <Label htmlFor="hot">Hot</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="iced" id="iced" />
                      <Label htmlFor="iced">Iced</Label>
                    </div>
                  </RadioGroup>
                </div>
              )}

              {product.customization.milk && (
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Milk Choice</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['whole', 'oat', 'almond', 'soy'].map((m) => (
                      <Button
                        key={m}
                        variant={milk === m ? "default" : "outline"}
                        onClick={() => setMilk(m as MilkType)}
                        className={cn("justify-start capitalize", milk === m && "border-primary")}
                      >
                        {m} {(m === 'oat' || m === 'almond') && <span className="ml-auto text-xs opacity-70">+$0.50</span>}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {product.customization.sweetness && (
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Sweetness</Label>
                  <div className="flex justify-between bg-muted/30 p-1 rounded-lg">
                    {['0%', '25%', '50%', '75%', '100%'].map((s) => (
                      <button
                        key={s}
                        onClick={() => setSweetness(s as SweetnessLevel)}
                        className={cn(
                          "text-xs py-2 px-2 rounded-md transition-all flex-1",
                          sweetness === s 
                            ? "bg-primary text-primary-foreground shadow-sm font-bold" 
                            : "text-muted-foreground hover:bg-white/50"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quantity & Add Button */}
          <div className="pt-4 border-t border-border flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Quantity</span>
              <div className="flex items-center border rounded-full">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-10 w-10 rounded-full"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus size={16} />
                </Button>
                <span className="w-8 text-center font-bold">{quantity}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-10 w-10 rounded-full"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus size={16} />
                </Button>
              </div>
            </div>

            <Button onClick={handleAddToCart} className="w-full h-12 text-lg font-bold rounded-xl shadow-lg shadow-primary/20">
              Add to Order — ${calculatePrice()}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
