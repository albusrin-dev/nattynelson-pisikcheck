import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-display text-2xl tracking-widest text-white">
          {siteConfig.brand.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <Link href="/#shop" className="hover:text-white">Shop</Link>
          <a href={`mailto:${siteConfig.brand.supportEmail}`} className="hover:text-white">Support</a>
        </nav>
      </div>
    </header>
  );
}
