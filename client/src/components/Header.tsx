import { Link } from "wouter";
import logoImage from "@assets/LOGOTIPO_NAIPERS_CLUB (1)_1762202576596.png";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" data-testid="link-home">
          <img src={logoImage} alt="Naiper's Club" className="h-12 md:h-16 w-auto" />
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-foreground hover-elevate px-4 py-2 rounded-lg transition-colors" data-testid="link-nav-home">
            Início
          </Link>
          <Link href="/quiz" className="text-sm font-medium text-foreground hover-elevate px-4 py-2 rounded-lg transition-colors" data-testid="link-nav-quiz">
            Quiz
          </Link>
          <Link href="/admin" className="text-sm font-medium text-muted-foreground hover-elevate px-4 py-2 rounded-lg transition-colors" data-testid="link-nav-admin">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
