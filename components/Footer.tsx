import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-border/40 py-8 px-4 md:px-6 bg-white/50">
      <div className="container max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-medium text-muted-foreground">
        <p>© 2023 LogiCalc. Engineered for Global Commerce.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-primary transition-colors">Support Center</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
