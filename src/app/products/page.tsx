import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Harvest Group's range of quality products — cleaning solutions, canned goods, frozen foods, staples, and more.",
};

const cleaningProducts = [
  { name: "All Purpose Cleaner", size: "500ml", description: "Versatile formula for every surface in your home." },
  { name: "Antibacterial Bathroom Cleaner", size: "500ml", description: "Kills 99.9% of bacteria for a hygienic bathroom." },
  { name: "Liquid Laundry Detergent", size: "2L", description: "Powerful clean with a fresh long-lasting scent." },
  { name: "Dishwashing Liquid", size: "500ml", description: "Cuts through grease with lemon freshness." },
  { name: "Antibacterial Surface Cleaner", size: "500ml", description: "Sanitizes all hard surfaces with every wipe." },
];

const groceryProducts = [
  { name: "Harvest Rice", variants: "10kg / 18kg / 95g", description: "Premium long-grain rice, fluffy and aromatic." },
  { name: "Vegetable Oil", variants: "1L / 5L", description: "100% pure vegetable oil for healthy cooking." },
  { name: "Tomato Paste", variants: "70g / 400g", description: "Rich, concentrated tomato paste for vibrant dishes." },
  { name: "Mackerel in Tomato Sauce", variants: "155g / 425g", description: "Premium Atlantic mackerel in a rich tomato sauce." },
];

const frozenProducts = [
  { name: "Frozen Turkey Wings", weight: "1kg bags", description: "Tender, premium-quality turkey wings — keep frozen." },
  { name: "Harvest Sausages", weight: "500g packs", description: "Juicy sausages made from quality cuts of meat." },
  { name: "French Fries", weight: "1kg bags", description: "Crispy golden fries, restaurant quality at home." },
  { name: "Mixed Vegetables", weight: "500g packs", description: "Farm-fresh frozen vegetables for quick, nutritious meals." },
  { name: "Frozen Chicken", weight: "Various sizes", description: "High-quality frozen chicken from Harvest Agro." },
];

const qualityBadges = [
  { icon: ShieldCheck, label: "Quality Assured", text: "Every product meets our strict quality standards." },
  { icon: Leaf, label: "No Harmful Additives", text: "Natural ingredients where possible, transparently sourced." },
  { icon: Star, label: "Trusted by Households", text: "Chosen by thousands of families across Ghana." },
];

export default function ProductsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-20 bg-harvest-cream relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-harvest-green/5 -translate-y-1/2 translate-x-1/3" />
        </div>
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <span className="section-label mb-4 block">Our Products</span>
            <h1 className="section-title mb-6">
              Quality Products<br />for Every Home
            </h1>
            <p className="section-subtitle max-w-2xl">
              From frozen foods to cleaning essentials, every Harvest product is built on our commitment to quality, safety, and value for every Ghanaian household.
            </p>
          </div>
        </div>
      </section>

      {/* Quality badges */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {qualityBadges.map((b) => (
              <div key={b.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-harvest-green-light flex items-center justify-center shrink-0">
                  <b.icon size={20} className="text-harvest-green" />
                </div>
                <div>
                  <div className="font-semibold text-harvest-charcoal text-sm">{b.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{b.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cleaning Products */}
      <section className="section-padding bg-white" id="cleaning">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="gold-line" />
              <span className="section-label mb-3 block">Home Care</span>
              <h2 className="section-title mb-5">Cleaning Products</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                The Harvest cleaning range delivers powerful, effective cleaning for every corner of your home. From the bathroom to the kitchen, our products are formulated to clean, sanitize, and protect.
              </p>
              <div className="space-y-4">
                {cleaningProducts.map((p) => (
                  <div key={p.name} className="flex items-start gap-4 p-4 rounded-xl bg-harvest-cream">
                    <div className="w-2 h-2 rounded-full bg-harvest-gold mt-2 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-sm text-harvest-charcoal">{p.name}</span>
                        <span className="text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full border border-gray-200">
                          {p.size}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-blue-50 to-sky-100 p-4">
                <Image
                  src="/images/cleaning-products.jpeg"
                  alt="Harvest Cleaning Products Range"
                  width={600}
                  height={500}
                  className="w-full h-auto object-contain rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Canned & Grocery Products */}
      <section className="section-padding bg-harvest-cream" id="grocery">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-red-50 to-orange-100 p-4">
                <Image
                  src="/images/mackerel.png"
                  alt="Harvest Mackerel in Tomato Sauce"
                  width={600}
                  height={500}
                  className="w-full h-auto object-contain rounded-2xl"
                />
              </div>
            </div>
            <div>
              <span className="gold-line" />
              <span className="section-label mb-3 block">Pantry Staples</span>
              <h2 className="section-title mb-5">Groceries & Canned Goods</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Harvest Fresh Foods brings premium pantry essentials to your home — from long-grain rice and cooking oil to rich tomato paste and flavourful canned mackerel.
              </p>
              <div className="space-y-4">
                {groceryProducts.map((p) => (
                  <div key={p.name} className="flex items-start gap-4 p-4 rounded-xl bg-white">
                    <div className="w-2 h-2 rounded-full bg-harvest-gold mt-2 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-sm text-harvest-charcoal">{p.name}</span>
                        <span className="text-xs text-gray-400 bg-harvest-cream px-2 py-0.5 rounded-full border border-gray-200">
                          {p.variants}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frozen Foods */}
      <section className="section-padding bg-white" id="frozen">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="gold-line" />
              <span className="section-label mb-3 block">Frozen & Chilled</span>
              <h2 className="section-title mb-5">Frozen Foods Range</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Convenience without compromise. Our frozen food range is packed at peak freshness to deliver great taste and nutrition to your table — every time.
              </p>
              <div className="space-y-4">
                {frozenProducts.map((p) => (
                  <div key={p.name} className="flex items-start gap-4 p-4 rounded-xl bg-harvest-cream">
                    <div className="w-2 h-2 rounded-full bg-harvest-gold mt-2 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-sm text-harvest-charcoal">{p.name}</span>
                        <span className="text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full border border-gray-200">
                          {p.weight}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-amber-50 to-orange-100 p-4">
                <Image
                  src="/images/fresh-foods.png"
                  alt="Harvest Fresh Foods Range"
                  width={600}
                  height={500}
                  className="w-full h-auto object-contain rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distribution CTA */}
      <section className="py-20 bg-harvest-green text-white">
        <div className="section-container text-center">
          <span className="text-harvest-gold font-semibold text-sm uppercase tracking-widest mb-4 block">
            For Retailers & Distributors
          </span>
          <h2 className="text-3xl lg:text-4xl font-serif font-semibold text-white mb-5">
            Interested in Stocking Harvest Products?
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
            We work with supermarkets, retailers, wholesalers, and distributors across Ghana. Contact us to discuss supply arrangements.
          </p>
          <Link href="/contact" className="btn-gold text-base px-8 py-4">
            Contact Our Sales Team
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
