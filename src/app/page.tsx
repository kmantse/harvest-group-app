import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sprout,
  Zap,
  ShoppingBag,
  Cake,
  CheckCircle2,
  TrendingUp,
  Users,
  Globe,
  Award,
} from "lucide-react";

const subsidiaries = [
  {
    id: "agro",
    icon: Sprout,
    name: "Harvest Agro Ltd.",
    tagline: "Agriculture & Poultry",
    description:
      "Fresh, high-quality poultry and agricultural products meeting Ghana's growing food demand.",
    color: "bg-emerald-50 text-emerald-700 border-emerald-100",
    iconBg: "bg-emerald-100",
  },
  {
    id: "bakery",
    icon: Cake,
    name: "Harvest Delights Bakery",
    tagline: "Bakery & Pastries",
    description:
      "Wholesome breads, pastries, and baked goods known for freshness — served to families, retailers, and businesses.",
    color: "bg-amber-50 text-amber-700 border-amber-100",
    iconBg: "bg-amber-100",
  },
  {
    id: "power",
    icon: Zap,
    name: "Harvest Power Solutions",
    tagline: "Electrical & Energy",
    description:
      "Electrical installations, supplies, and energy solutions for residential and industrial clients.",
    color: "bg-blue-50 text-blue-700 border-blue-100",
    iconBg: "bg-blue-100",
  },
  {
    id: "fresh",
    icon: ShoppingBag,
    name: "Harvest Fresh Foods Ltd.",
    tagline: "Frozen Foods & Grocery",
    description:
      "Premium frozen meats, rice, oil, canned goods, and household essentials for homes and retail outlets.",
    color: "bg-purple-50 text-purple-700 border-purple-100",
    iconBg: "bg-purple-100",
  },
];

const values = [
  { icon: Award, label: "Integrity", text: "Building businesses on trust and transparency." },
  { icon: CheckCircle2, label: "Quality", text: "Delivering excellence in every product and service." },
  { icon: Globe, label: "Sustainability", text: "Growing businesses that support people and the planet." },
  { icon: TrendingUp, label: "Innovation", text: "Adapting to change and creating modern solutions." },
  { icon: Users, label: "Community Impact", text: "Empowering communities through job creation." },
];

const stats = [
  { number: "4+", label: "Subsidiaries" },
  { number: "5", label: "Core Sectors" },
  { number: "Ghana", label: "Headquartered" },
  { number: "West Africa", label: "Market Focus" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-harvest-cream pt-20">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-harvest-green/5" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-harvest-gold/8" />
          <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-harvest-green/4" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="max-w-3xl">
            <span className="inline-block section-label mb-4">
              Harvest Group Ltd. &mdash; Tema, Ghana
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold text-harvest-charcoal leading-[1.1] mb-6">
              Building
              <span className="text-harvest-green"> Sustainable</span>
              <br />
              Businesses
              <br />
              <span className="text-harvest-gold">Across West Africa</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-500 leading-relaxed mb-10 max-w-2xl">
              A diversified Ghanaian holding company uniting agriculture, food, energy, and retail under one trusted brand — nurturing growth, empowering communities, and creating long-term value.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/about" className="btn-primary text-base px-8 py-4">
                Discover Our Story
                <ArrowRight size={18} />
              </Link>
              <Link href="/subsidiaries" className="btn-outline text-base px-8 py-4">
                Our Companies
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </section>

      {/* Stats strip */}
      <section className="bg-harvest-green py-12">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-serif font-bold text-white mb-1">{s.number}</div>
                <div className="text-sm text-white/60 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="gold-line" />
              <span className="section-label mb-3 block">Who We Are</span>
              <h2 className="section-title mb-6">
                One Group,<br />Many Pillars of Growth
              </h2>
              <p className="section-subtitle mb-6">
                Harvest Group Ltd. is a diversified Ghanaian holding company dedicated to building sustainable businesses that provide quality products and services across key industries.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Established with a vision to nurture growth, empower communities, and create long-term value, we bring together ventures in agriculture, food processing, bakery, electrical solutions, and retail distribution under one trusted umbrella brand.
              </p>
              <Link href="/about" className="btn-primary">
                Learn More About Us
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-harvest-green-light rounded-2xl p-6 text-center">
                  <Sprout size={32} className="text-harvest-green mx-auto mb-3" />
                  <div className="font-semibold text-harvest-charcoal">Agriculture</div>
                  <div className="text-xs text-gray-500 mt-1">Poultry & Agribusiness</div>
                </div>
                <div className="bg-amber-50 rounded-2xl p-6 text-center mt-6">
                  <Cake size={32} className="text-amber-600 mx-auto mb-3" />
                  <div className="font-semibold text-harvest-charcoal">Bakery</div>
                  <div className="text-xs text-gray-500 mt-1">Fresh Baked Goods</div>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6 text-center">
                  <Zap size={32} className="text-blue-600 mx-auto mb-3" />
                  <div className="font-semibold text-harvest-charcoal">Energy</div>
                  <div className="text-xs text-gray-500 mt-1">Electrical Solutions</div>
                </div>
                <div className="bg-purple-50 rounded-2xl p-6 text-center mt-6">
                  <ShoppingBag size={32} className="text-purple-600 mx-auto mb-3" />
                  <div className="font-semibold text-harvest-charcoal">Retail</div>
                  <div className="text-xs text-gray-500 mt-1">Foods & Distribution</div>
                </div>
              </div>
              {/* Decorative dot */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full border-4 border-harvest-gold/20 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Subsidiaries */}
      <section className="section-padding bg-harvest-cream">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="gold-line mx-auto" />
            <span className="section-label mb-3 block">Our Companies</span>
            <h2 className="section-title mb-4">The Harvest Family of Businesses</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Four distinct companies, each a leader in its sector, united by shared values of quality, integrity, and community impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subsidiaries.map((sub) => (
              <div key={sub.id} className={`card p-8 border ${sub.color.split(" ")[2]}`}>
                <div className={`w-12 h-12 rounded-xl ${sub.iconBg} flex items-center justify-center mb-5`}>
                  <sub.icon size={24} className={sub.color.split(" ")[1]} />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                  {sub.tagline}
                </div>
                <h3 className="text-xl font-serif font-semibold text-harvest-charcoal mb-3">{sub.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{sub.description}</p>
                <Link
                  href={`/subsidiaries#${sub.id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-harvest-green mt-5 hover:gap-2 transition-all"
                >
                  Learn more <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/subsidiaries" className="btn-outline">
              View All Companies
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="gold-line mx-auto" />
            <span className="section-label mb-3 block">What Drives Us</span>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((v) => (
              <div key={v.label} className="text-center group">
                <div className="w-14 h-14 rounded-2xl bg-harvest-green-light flex items-center justify-center mx-auto mb-4 group-hover:bg-harvest-green transition-colors duration-300">
                  <v.icon size={24} className="text-harvest-green group-hover:text-white transition-colors duration-300" />
                </div>
                <h4 className="font-semibold text-harvest-charcoal mb-2">{v.label}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Teaser */}
      <section className="section-padding bg-harvest-cream">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="gold-line mx-auto" />
            <span className="section-label mb-3 block">Our Products</span>
            <h2 className="section-title">Quality You Can Trust</h2>
            <p className="section-subtitle max-w-xl mx-auto mt-4">
              From frozen foods to cleaning products, every Harvest product is crafted with quality and care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card overflow-hidden group">
              <div className="relative h-56 bg-gradient-to-br from-blue-50 to-blue-100 flex items-end justify-center overflow-hidden">
                <Image
                  src="/images/cleaning-products.jpeg"
                  alt="Harvest Cleaning Products"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-harvest-gold">Home Care</span>
                <h3 className="font-serif font-semibold text-lg text-harvest-charcoal mt-1 mb-2">Cleaning Products</h3>
                <p className="text-sm text-gray-500">All-purpose cleaners, laundry detergents, and antibacterial solutions for every home.</p>
              </div>
            </div>

            <div className="card overflow-hidden group">
              <div className="relative h-56 bg-gradient-to-br from-red-50 to-orange-50 flex items-end justify-center overflow-hidden">
                <Image
                  src="/images/mackerel.png"
                  alt="Harvest Mackerel"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-harvest-gold">Canned Goods</span>
                <h3 className="font-serif font-semibold text-lg text-harvest-charcoal mt-1 mb-2">Mackerel & Provisions</h3>
                <p className="text-sm text-gray-500">Premium canned mackerel in tomato sauce, available in 155g and 425g packs.</p>
              </div>
            </div>

            <div className="card overflow-hidden group">
              <div className="relative h-56 bg-gradient-to-br from-amber-50 to-yellow-50 overflow-hidden">
                <Image
                  src="/images/fresh-foods.png"
                  alt="Harvest Fresh Foods"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-harvest-gold">Frozen & Grocery</span>
                <h3 className="font-serif font-semibold text-lg text-harvest-charcoal mt-1 mb-2">Frozen Foods & Staples</h3>
                <p className="text-sm text-gray-500">Rice, frozen turkey, sausages, french fries, vegetable oil, and more for every household.</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link href="/products" className="btn-primary">
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Future Outlook */}
      <section className="section-padding bg-harvest-green text-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-harvest-gold font-semibold text-sm uppercase tracking-widest mb-4">
              Looking Ahead
            </span>
            <h2 className="text-3xl lg:text-5xl font-serif font-semibold text-white mb-6 leading-tight">
              Positioned for Expansion Across West Africa
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Harvest Group Ltd. is set for expansion into new sectors including real estate, logistics, and renewable energy — strengthening our role as a diversified business group that powers Ghana&apos;s growth and development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold text-base px-8 py-4">
                Partner With Us
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-medium text-base hover:bg-white/10 transition-colors duration-200"
              >
                Our Vision
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="bg-harvest-cream rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl lg:text-3xl font-serif font-semibold text-harvest-charcoal mb-3">
                Ready to work with us?
              </h3>
              <p className="text-gray-500 max-w-md">
                Whether you&apos;re a retailer, distributor, investor, or partner — we&apos;d love to hear from you.
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              <Link href="/contact" className="btn-primary text-base px-8 py-4">
                Contact Us
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
