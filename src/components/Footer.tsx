import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5 py-10 text-center text-sm text-muted">
      <p className="font-display text-xl tracking-widest text-white">{siteConfig.brand.name}</p>
      <p className="mt-2">{siteConfig.brand.tagline}</p>
      <p className="mt-4">© {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.</p>
    </footer>
  );
}
