import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe,
  TrendingUp,
  Users,
  Eye,
  Target,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Harvest Group Ltd. — a diversified Ghanaian holding company dedicated to quality, sustainability, and innovation across West Africa.",
};

const values = [
  {
    icon: Award,
    label: "Integrity",
    text: "Building businesses on trust and transparency. Every decision we make is guided by honesty and accountability.",
    color: "bg-green-50 text-green-700",
    iconBg: "bg-green-100",
  },
  {
    icon: CheckCircle2,
    label: "Quality",
    text: "Delivering excellence in every product and service. We set high standards and consistently meet them.",
    color: "bg-amber-50 text-amber-700",
    iconBg: "bg-amber-100",
  },
  {
    icon: Globe,
    label: "Sustainability",
    text: "Growing businesses that support people and the planet. We build for tomorrow, not just today.",
    color: "bg-blue-50 text-blue-700",
    iconBg: "bg-blue-100",
  },
  {
    icon: TrendingUp,
    label: "Innovation",
    text: "Adapting to change and creating modern solutions. We embrace new ideas to stay ahead and serve better.",
    color: "bg-purple-50 text-purple-700",
    iconBg: "bg-purple-100",
  },
  {
    icon: Users,
    label: "Community Impact",
    text: "Empowering communities through job creation and responsible business practices across Ghana.",
    color: "bg-rose-50 text-rose-700",
    iconBg: "bg-rose-100",
  },
];

const missions = [
  "To deliver high-quality products and services that meet the everyday needs of our customers.",
  "To build businesses that create jobs, empower farmers, and support local communities.",
  "To innovate across industries while maintaining integrity, trust, and customer satisfaction.",
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-20 bg-harvest-cream relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-harvest-green/5 -translate-y-1/2 translate-x-1/3" />
        </div>
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <span className="section-label mb-4 block">About Us</span>
            <h1 className="section-title mb-6">
              A Ghanaian Company<br />Built for the Long Run
            </h1>
            <p className="section-subtitle max-w-2xl">
              Harvest Group Ltd. is a diversified holding company dedicated to building sustainable businesses that provide quality products and services across key industries in Ghana and West Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="gold-line" />
              <span className="section-label mb-3 block">Our Story</span>
              <h2 className="section-title mb-6">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Harvest Group Ltd. was established with a clear vision — to nurture growth, empower communities, and create long-term value across West Africa. What began as a focused venture has grown into a diversified holding company spanning multiple critical industries.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Today, Harvest Group brings together four distinct subsidiaries operating in agriculture, bakery, electrical solutions, and retail distribution — all united under one trusted umbrella brand.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Headquartered in Tema, Ghana, we are proud to be a Ghanaian enterprise contributing to the nation&apos;s economic growth, food security, and community development.
              </p>
            </div>

            <div className="space-y-5">
              <div className="bg-harvest-green rounded-2xl p-8 text-white">
                <Building2 size={32} className="text-harvest-gold mb-4" />
                <h3 className="font-serif font-semibold text-xl mb-2">Diversified by Design</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  By operating across agriculture, food, energy, and retail, Harvest Group creates resilient businesses that complement each other and serve Ghana&apos;s evolving market needs.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-harvest-cream rounded-2xl p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-harvest-green mb-1">4</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Subsidiaries</div>
                </div>
                <div className="bg-harvest-cream rounded-2xl p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-harvest-green mb-1">5+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Industries</div>
                </div>
                <div className="bg-harvest-cream rounded-2xl p-6 text-center">
                  <div className="text-sm font-semibold text-harvest-green mb-1">Tema, Ghana</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">HQ Location</div>
                </div>
                <div className="bg-harvest-cream rounded-2xl p-6 text-center">
                  <div className="text-sm font-semibold text-harvest-green mb-1">West Africa</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Market</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section-padding bg-harvest-green text-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-harvest-gold/20 border border-harvest-gold/40 flex items-center justify-center">
                  <Eye size={20} className="text-harvest-gold" />
                </div>
                <span className="text-harvest-gold font-semibold text-sm uppercase tracking-widest">Our Vision</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-semibold text-white mb-6 leading-tight">
                A Leading Multi-Sector Business Group in West Africa
              </h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To become a leading multi-sector business group in West Africa, recognized for quality, sustainability, and innovation across food, energy, and services.
              </p>
            </div>
            <div className="border border-white/20 rounded-2xl p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-harvest-gold/20 border border-harvest-gold/40 flex items-center justify-center">
                  <Target size={20} className="text-harvest-gold" />
                </div>
                <span className="text-harvest-gold font-semibold text-sm uppercase tracking-widest">Our Mission</span>
              </div>
              <ul className="space-y-5">
                {missions.map((m, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-harvest-gold/20 border border-harvest-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-harvest-gold text-xs font-bold">{i + 1}</span>
                    </div>
                    <p className="text-white/80 text-sm leading-relaxed">{m}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="gold-line mx-auto" />
            <span className="section-label mb-3 block">What We Stand For</span>
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle max-w-xl mx-auto mt-4">
              Five principles that guide every decision, product, and partnership at Harvest Group.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={v.label}
                className={`card p-8 ${i === 4 ? "lg:col-start-2" : ""}`}
              >
                <div className={`w-12 h-12 rounded-xl ${v.iconBg} flex items-center justify-center mb-5`}>
                  <v.icon size={22} className={v.color.split(" ")[1]} />
                </div>
                <h3 className="font-serif font-semibold text-lg text-harvest-charcoal mb-3">{v.label}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Outlook */}
      <section className="section-padding bg-harvest-cream">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="gold-line mx-auto" />
            <span className="section-label mb-3 block">Future Outlook</span>
            <h2 className="section-title mb-6">Expanding Into New Horizons</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Harvest Group Ltd. is positioned for expansion into new sectors including real estate, logistics, and renewable energy — strengthening our role as a diversified business group that supports Ghana&apos;s growth and development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/subsidiaries" className="btn-primary">
                Our Companies
                <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-outline">
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
