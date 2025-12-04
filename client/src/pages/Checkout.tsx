import { useState } from "react";
import { useLocation } from "wouter";
import { useCart } from "@/lib/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, CreditCard, Wallet, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const [location, setLocation] = useLocation();
  const { items, total, clearCart } = useCart();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  if (items.length === 0) {
    setLocation("/menu");
    return null;
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      setLocation("/order-confirmation");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border p-4 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/menu")}>
          <ArrowLeft size={24} />
        </Button>
        <h1 className="font-serif text-xl font-bold">Checkout</h1>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Order Summary */}
          <div className="mb-8">
            <h2 className="font-serif text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-4 bg-card p-4 rounded-xl border shadow-sm">
              {items.map((item) => (
                <div key={item.cartId} className="flex justify-between items-start">
                  <div className="flex gap-3">
                    <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {item.quantity}x
                    </div>
                    <div>
                      <span className="font-medium block">{item.name}</span>
                      {/* Customization Summary */}
                      <div className="text-xs text-muted-foreground mt-1 flex flex-wrap gap-1">
                        {item.selectedSize && <span>{item.selectedSize}</span>}
                        {item.selectedTemperature && <span>• {item.selectedTemperature}</span>}
                        {item.selectedMilk && item.selectedMilk !== 'whole' && <span>• {item.selectedMilk}</span>}
                        {item.selectedSweetness && item.selectedSweetness !== '100%' && <span>• {item.selectedSweetness} sweet</span>}
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-semibold">
                    ${((item.price + (item.selectedSize === 'large' ? 0.75 : 0) + (item.selectedMilk === 'oat' || item.selectedMilk === 'almond' ? 0.50 : 0)) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="border-t border-border my-2 pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${(total * 1.08).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handlePayment} className="space-y-8">
            {/* Pickup Details */}
            <div>
              <h2 className="font-serif text-lg font-semibold mb-4">Pickup Details</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name for Order</Label>
                    <Input id="name" placeholder="Enter your name" required className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(555) 000-0000" className="h-12" />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h2 className="font-serif text-lg font-semibold mb-4">Payment Method</h2>
              <RadioGroup defaultValue="card" className="grid grid-cols-2 gap-4">
                <div>
                  <RadioGroupItem value="card" id="card" className="peer sr-only" />
                  <Label
                    htmlFor="card"
                    className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                  >
                    <CreditCard className="mb-3 h-6 w-6" />
                    Card
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="apple" id="apple" className="peer sr-only" />
                  <Label
                    htmlFor="apple"
                    className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                  >
                    <Wallet className="mb-3 h-6 w-6" />
                    Apple Pay
                  </Label>
                </div>
              </RadioGroup>

              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="0000 0000 0000 0000" className="h-12" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry</Label>
                    <Input id="expiry" placeholder="MM/YY" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvc">CVC</Label>
                    <Input id="cvc" placeholder="123" className="h-12" />
                  </div>
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 text-lg rounded-full shadow-lg shadow-primary/25" 
              disabled={isProcessing}
            >
              {isProcessing ? "Processing..." : `Pay $${(total * 1.08).toFixed(2)}`}
            </Button>
          </form>
        </motion.div>
      </main>
    </div>
  );
}
