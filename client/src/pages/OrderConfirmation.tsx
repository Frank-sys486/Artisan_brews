import { useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import JSConfetti from 'js-confetti';

export default function OrderConfirmation() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const jsConfetti = new JSConfetti();
    jsConfetti.addConfetti({
      emojis: ['☕', '🥐', '✨'],
      confettiNumber: 50,
    });
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="w-full max-w-md"
      >
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 size={48} />
        </div>

        <h1 className="font-serif text-3xl font-bold mb-2">Order Received!</h1>
        <p className="text-muted-foreground mb-8">
          Your order #8291 has been placed successfully.
        </p>

        <div className="bg-card border rounded-xl p-6 mb-8 shadow-sm text-left space-y-4">
          <div className="flex items-start gap-3">
            <Clock className="text-primary mt-1" size={20} />
            <div>
              <h3 className="font-bold">Estimated Pickup</h3>
              <p className="text-muted-foreground">15 - 20 mins</p>
            </div>
          </div>
          
          <div className="w-full h-px bg-border" />
          
          <div className="flex items-start gap-3">
            <MapPin className="text-primary mt-1" size={20} />
            <div>
              <h3 className="font-bold">Artisan Brews</h3>
              <p className="text-muted-foreground">123 Brewer's Lane<br/>Coffee District, NY</p>
            </div>
          </div>
        </div>

        <Button 
          className="w-full h-12 rounded-full text-lg"
          onClick={() => setLocation("/menu")}
        >
          Return to Menu
        </Button>
      </motion.div>
    </div>
  );
}
