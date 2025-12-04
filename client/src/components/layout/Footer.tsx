import { Coffee, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="h-8 w-8" />
              <span className="font-serif text-2xl font-bold">Artisan Brews</span>
            </div>
            <p className="text-primary-foreground/80 max-w-sm mb-6 leading-relaxed">
              Dedicated to sourcing the finest beans and crafting the perfect cup. 
              Join us in our pursuit of coffee excellence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Visit Us</h4>
            <address className="not-italic text-primary-foreground/80 space-y-2">
              <p>123 Brewer's Lane</p>
              <p>Coffee District, NY 10012</p>
              <p className="mt-4">Mon - Fri: 7am - 7pm</p>
              <p>Sat - Sun: 8am - 6pm</p>
            </address>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Contact</h4>
            <div className="text-primary-foreground/80 space-y-2">
              <p>hello@artisanbrews.com</p>
              <p>+1 (555) 123-4567</p>
              <div className="mt-6">
                <a href="#" className="underline underline-offset-4 hover:text-white transition-colors">Careers</a>
              </div>
              <div>
                <a href="#" className="underline underline-offset-4 hover:text-white transition-colors">Privacy Policy</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-16 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Artisan Brews Coffee Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
