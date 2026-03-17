import { Scissors } from "lucide-react";

const Footer = () => (
  <footer className="bg-secondary border-t border-border py-12">
    <div className="container mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Scissors className="w-5 h-5 text-primary" />
        <span className="font-display text-xl font-bold text-foreground">BLADE & CO.</span>
      </div>
      <p className="font-body text-sm text-muted-foreground mb-6">
        Premium grooming for the modern gentleman.
      </p>
      <div className="divider-gold w-16 mx-auto mb-6" />
      <p className="font-body text-xs text-muted-foreground">
        © 2024 Blade & Co. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
