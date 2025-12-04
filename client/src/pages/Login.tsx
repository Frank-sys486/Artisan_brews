import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coffee, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "@assets/generated_images/cozy_modern_coffee_shop_interior_with_warm_lighting.png";

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login delay
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/menu");
    }, 1000);
  };

  const handleGuest = () => {
    setLocation("/menu");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 py-12 sm:px-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-auto"
        >
          <div className="flex justify-center mb-8">
            <div className="bg-primary text-primary-foreground p-4 rounded-full shadow-xl">
              <Coffee size={40} />
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl font-bold mb-2">Artisan Brews</h1>
            <p className="text-muted-foreground">Premium coffee, ordered simply.</p>
          </div>

          <Card className="border-none shadow-lg bg-card/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="font-serif text-2xl text-center">Welcome</CardTitle>
              <CardDescription className="text-center">
                Sign in to earn points or order as guest
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Input 
                    type="email" 
                    placeholder="Email" 
                    className="h-12 bg-background/50" 
                    required 
                  />
                  <Input 
                    type="password" 
                    placeholder="Password" 
                    className="h-12 bg-background/50" 
                    required 
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-medium" 
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
              
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-muted" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full h-12 border-primary/20 hover:bg-primary/5 text-primary"
                onClick={handleGuest}
              >
                Continue as Guest <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
