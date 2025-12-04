import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/CartContext";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export function CartSheet({ children }: { children: React.ReactNode }) {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { toast } = useToast();

  const handleCheckout = () => {
    toast({
      title: "Order Placed!",
      description: "Your coffee will be ready in 15 minutes.",
      variant: "default",
    });
    clearCart();
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full">
        <SheetHeader>
          <SheetTitle className="font-serif text-2xl">Your Order</SheetTitle>
          <SheetDescription>
            Review your items before checkout.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-hidden mt-8">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
              <p className="mb-4">Your cart is empty</p>
              <Button variant="outline" className="w-full max-w-xs" asChild>
                <SheetTrigger>Browse Menu</SheetTrigger>
              </Button>
            </div>
          ) : (
            <ScrollArea className="h-full pr-4">
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.cartId} className="flex gap-4">
                    <div className="h-20 w-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <h4 className="font-medium">{item.name}</h4>
                        <span className="font-bold">
                          ${((item.price + (item.selectedSize === 'large' ? 0.75 : 0) + (item.selectedMilk === 'oat' || item.selectedMilk === 'almond' ? 0.50 : 0)) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-1 line-clamp-1">{item.description}</p>
                      
                      {/* Display Customizations */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.selectedSize && <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded text-secondary-foreground">{item.selectedSize}</span>}
                        {item.selectedTemperature && <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded text-secondary-foreground capitalize">{item.selectedTemperature}</span>}
                        {item.selectedMilk && item.selectedMilk !== 'whole' && <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded text-secondary-foreground capitalize">{item.selectedMilk}</span>}
                        {item.selectedSweetness && item.selectedSweetness !== '100%' && <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded text-secondary-foreground">{item.selectedSweetness} sweet</span>}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border rounded-md">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 rounded-none"
                            onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                          >
                            <Minus size={14} />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 rounded-none"
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </Button>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => removeFromCart(item.cartId)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-auto pt-6">
            <Separator className="mb-4" />
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Taxes (8%)</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-serif text-xl font-bold mt-4">
                <span>Total</span>
                <span>${(total * 1.08).toFixed(2)}</span>
              </div>
            </div>
            <SheetFooter>
              <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90" onClick={handleCheckout}>
                Checkout Now
              </Button>
            </SheetFooter>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
