import type { Metadata } from "next";
import Link from "next/link";
import {
  Sprout,
  Cake,
  Zap,
  ShoppingBag,
  ArrowRight,
  CheckCircle,
  Leaf,
  Sun,
  Snowflake,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Companies",
  description:
    "Discover the four subsidiaries of Harvest Group Ltd. — Harvest Agro, Harvest Delights Bakery, Harvest Power Solutions, and Harvest Fresh Foods.",
};

const subsidiaries = [
  {
    id: "agro",
    icon: Sprout,
    name: "Harvest Agro Ltd.",
    tagline: "Agriculture & Poultry Farming",
    description:
      "Focused on poultry farming and agribusiness, Harvest Agro supplies fresh, high-quality poultry and agricultural products to meet growing demand in Ghana's food sector.",
    details:
      "Harvest Agro Ltd. is committed to modern farming practices that ensure the highest standards of food safety, animal welfare, and environmental responsibility. We supply to households, restaurants, hotels, and food processors across Ghana.",
    highlights: [
      "Fresh, high-quality poultry products",
      "Modern agribusiness practices",
      "Support for local farmers",
      "Supply to retail and food service sectors",
    ],
    accentColor: "border-l-emerald-500",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
    badgeBg: "bg-emerald-50 text-emerald-700",
    iconAccent: Leaf,
  },
  {
    id: "bakery",
    icon: Cake,
    name: "Harvest Delights Bakery",
    tagline: "Artisan Baked Goods",
    description:
      "A modern bakery producing wholesome breads, pastries, and baked goods. Known for freshness and taste, Harvest Delights Bakery serves families, retailers, and businesses.",
    details:
      "Every product from Harvest Delights Bakery is crafted with carefully selected ingredients and a commitment to consistent freshness. We cater to individual families, supermarkets, hotels, and corporate clients seeking premium baked goods.",
    highlights: [
      "Fresh breads, pastries, and specialty items",
      "No preservatives — baked fresh daily",
      "Retail and wholesale supply",
      "Customizable orders for events and businesses",
    ],
    accentColor: "border-l-amber-500",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
    badgeBg: "bg-amber-50 text-amber-700",
    iconAccent: Sun,
  },
  {
    id: "power",
    icon: Zap,
    name: "Harvest Power Solutions",
    tagline: "Electrical & Energy Services",
    description:
      "A provider of electrical installations, supplies, and energy solutions. The company supports both residential and industrial clients, with future plans to expand into renewable energy systems.",
    details:
      "Harvest Power Solutions delivers reliable, safe, and efficient electrical services to homes, commercial buildings, and industrial facilities. Our certified technicians bring expertise and professionalism to every project — from simple installations to large-scale industrial setups.",
    highlights: [
      "Residential and industrial electrical installations",
      "Electrical supply and equipment",
      "Energy consulting and planning",
      "Future expansion into renewable/solar energy",
    ],
    accentColor: "border-l-blue-500",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
    badgeBg: "bg-blue-50 text-blue-700",
    iconAccent: Sun,
  },
  {
    id: "fresh",
    icon: ShoppingBag,
    name: "Harvest Fresh Foods Ltd.",
    tagline: "Frozen Foods & Grocery Distribution",
    description:
      "Specializing in frozen foods and grocery distribution, Harvest Fresh Foods brings high-quality provisions — including frozen meats, rice, oil, and other essentials — to households and retail outlets.",
    details:
      "Harvest Fresh Foods Ltd. is your trusted partner for quality provisions. Our product range covers everything from frozen turkey wings and sausages to rice, vegetable oil, tomato paste, canned mackerel, and household cleaning products — all under the trusted Harvest brand.",
    highlights: [
      "Frozen meats: turkey, sausages, chicken",
      "Staples: rice, vegetable oil, tomato paste",
      "Canned goods: mackerel and more",
      "Household cleaning and hygiene products",
    ],
    accentColor: "border-l-purple-500",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
    badgeBg: "bg-purple-50 text-purple-700",
    iconAccent: Snowflake,
  },
];

export default function SubsidiariesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-20 bg-harvest-cream relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-harvest-green/5 -translate-y-1/2 translate-x-1/3" />
        </div>
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <span className="section-label mb-4 block">Our Companies</span>
            <h1 className="section-title mb-6">
              The Harvest Family<br />of Businesses
            </h1>
            <p className="section-subtitle max-w-2xl">
              Four distinct companies, each a leader in its sector, united by shared values of quality, integrity, and community impact — all under the Harvest Group umbrella.
            </p>
          </div>
        </div>
      </section>

      {/* Overview cards */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {subsidiaries.map((sub) => (
              <a
                key={sub.id}
                href={`#${sub.id}`}
                className="flex items-center gap-3 p-4 rounded-xl hover:bg-harvest-green-light transition-colors group"
              >
                <div className={`w-9 h-9 rounded-lg ${sub.iconBg} flex items-center justify-center shrink-0`}>
                  <sub.icon size={18} className={sub.iconColor} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-harvest-charcoal group-hover:text-harvest-green transition-colors leading-tight">
                    {sub.name.replace("Harvest ", "").replace(" Ltd.", "")}
                  </div>
                  <div className="text-xs text-gray-400">{sub.tagline.split(" ")[0]}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Individual subsidiaries */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="space-y-20">
            {subsidiaries.map((sub, index) => (
              <div
                key={sub.id}
                id={sub.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Text content */}
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <div className={`inline-flex items-center gap-2 ${sub.badgeBg} rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider mb-5`}>
                    <sub.icon size={12} />
                    {sub.tagline}
                  </div>
                  <h2 className="text-3xl font-serif font-semibold text-harvest-charcoal mb-4">{sub.name}</h2>
                  <p className="text-gray-600 leading-relaxed mb-4">{sub.description}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8">{sub.details}</p>

                  <div className="space-y-3 mb-8">
                    {sub.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-harvest-gold mt-0.5 shrink-0" />
                        <span className="text-sm text-gray-700">{h}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/contact" className="btn-primary">
                    Enquire About This Company
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Visual panel */}
                <div className={index % 2 === 1 ? "lg:col-start-2 lg:row-start-1" : ""}>
                  <div className={`rounded-3xl border-l-4 ${sub.accentColor} bg-harvest-cream p-10 h-full min-h-64 flex flex-col justify-between`}>
                    <div className={`w-16 h-16 rounded-2xl ${sub.iconBg} flex items-center justify-center mb-6`}>
                      <sub.icon size={32} className={sub.iconColor} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">{sub.tagline}</div>
                      <div className="font-serif font-semibold text-2xl text-harvest-charcoal">{sub.name}</div>
                      <div className="mt-6 flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-harvest-gold rounded"></div>
                        <span className="text-xs text-harvest-gold font-medium">Harvest Group Ltd.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-harvest-green text-white">
        <div className="section-container text-center">
          <span className="text-harvest-gold font-semibold text-sm uppercase tracking-widest mb-4 block">
            Partnership Opportunities
          </span>
          <h2 className="text-3xl lg:text-4xl font-serif font-semibold text-white mb-5">
            Interested in Working With Us?
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
            Whether you&apos;re a supplier, distributor, retailer, or investor — we welcome conversations that create mutual value.
          </p>
          <Link href="/contact" className="btn-gold text-base px-8 py-4">
            Get In Touch
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
