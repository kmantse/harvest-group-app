import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";

const subsidiaries = [
  { name: "Harvest Agro Ltd.", href: "/subsidiaries#agro" },
  { name: "Harvest Delights Bakery", href: "/subsidiaries#bakery" },
  { name: "Harvest Power Solutions", href: "/subsidiaries#power" },
  { name: "Harvest Fresh Foods Ltd.", href: "/subsidiaries#fresh" },
];

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Companies", href: "/subsidiaries" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-harvest-green-dark text-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-harvest-gold/20 border border-harvest-gold/40 flex items-center justify-center">
                <span className="text-harvest-gold font-serif font-bold text-lg">H</span>
              </div>
              <div>
                <span className="block font-serif font-semibold text-white text-base leading-none">Harvest Group</span>
                <span className="block text-xs text-white/50 tracking-wide">Ltd.</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Building sustainable businesses that empower communities and create lasting value across West Africa.
            </p>
            <div className="mt-6 flex items-center gap-1">
              <span className="block w-6 h-0.5 bg-harvest-gold rounded"></span>
              <span className="block w-2 h-0.5 bg-harvest-gold/50 rounded"></span>
              <span className="block w-1 h-0.5 bg-harvest-gold/30 rounded"></span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 uppercase tracking-widest mb-5">Company</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-harvest-gold transition-colors flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subsidiaries */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 uppercase tracking-widest mb-5">Our Companies</h4>
            <ul className="space-y-3">
              {subsidiaries.map((s) => (
                <li key={s.name}>
                  <Link
                    href={s.href}
                    className="text-white/60 text-sm hover:text-harvest-gold transition-colors flex items-center gap-1 group"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-harvest-gold mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">Tema, Ghana</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-harvest-gold shrink-0" />
                <span className="text-white/60 text-sm">info@harvestgroup.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-harvest-gold shrink-0" />
                <span className="text-white/60 text-sm">+233 (0) 000 000 000</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Harvest Group Ltd. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">Tema, Ghana &mdash; West Africa</p>
        </div>
      </div>
    </footer>
  );
}
