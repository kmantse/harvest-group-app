"use client";

import { useState } from "react";
import { MapPin, Mail, Phone, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Head Office",
    value: "Tema, Greater Accra Region, Ghana",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@harvestgroup.com",
    href: "mailto:info@harvestgroup.com",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+233 (0) 000 000 000",
    href: "tel:+233000000000",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon – Fri: 8:00 AM – 5:00 PM",
  },
];

const subjects = [
  "General Inquiry",
  "Product / Distribution Enquiry",
  "Partnership / Investment",
  "Media / Press",
  "Careers",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const data = {
      firstName: (form.elements.namedItem("firstName") as HTMLInputElement).value,
      lastName: (form.elements.namedItem("lastName") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-20 bg-harvest-cream relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-harvest-green/5 -translate-y-1/2 translate-x-1/3" />
        </div>
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <span className="section-label mb-4 block">Get In Touch</span>
            <h1 className="section-title mb-6">
              Let&apos;s Start<br />a Conversation
            </h1>
            <p className="section-subtitle max-w-2xl">
              Whether you&apos;re a customer, retailer, investor, or potential partner — we&apos;d love to hear from you. Reach out and our team will respond promptly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <span className="gold-line" />
                <h2 className="text-2xl font-serif font-semibold text-harvest-charcoal mb-3">
                  Contact Information
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Our team is ready to assist you. Reach out through any of the channels below.
                </p>
              </div>

              <div className="space-y-5">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-harvest-green-light flex items-center justify-center shrink-0">
                      <info.icon size={18} className="text-harvest-green" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">{info.label}</div>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-sm font-medium text-harvest-charcoal hover:text-harvest-green transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="text-sm font-medium text-harvest-charcoal">{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Subsidiaries quick contact */}
              <div className="bg-harvest-cream rounded-2xl p-6">
                <h3 className="font-semibold text-sm text-harvest-charcoal mb-4 uppercase tracking-wide">
                  Our Companies
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-500">
                  {[
                    "Harvest Agro Ltd.",
                    "Harvest Delights Bakery",
                    "Harvest Power Solutions",
                    "Harvest Fresh Foods Ltd.",
                  ].map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-harvest-gold shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 bg-harvest-green-light rounded-3xl px-10">
                  <CheckCircle size={48} className="text-harvest-green mb-5" />
                  <h3 className="text-2xl font-serif font-semibold text-harvest-charcoal mb-3">
                    Message Received!
                  </h3>
                  <p className="text-gray-500 max-w-sm leading-relaxed">
                    Thank you for reaching out. A member of our team will get back to you within 1–2 business days.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 btn-outline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        placeholder="John"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-harvest-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-harvest-green/30 focus:border-harvest-green transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        placeholder="Mensah"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-harvest-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-harvest-green/30 focus:border-harvest-green transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-harvest-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-harvest-green/30 focus:border-harvest-green transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+233 ..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-harvest-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-harvest-green/30 focus:border-harvest-green transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-harvest-charcoal focus:outline-none focus:ring-2 focus:ring-harvest-green/30 focus:border-harvest-green transition-colors bg-white"
                    >
                      <option value="">Select a subject</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-harvest-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-harvest-green/30 focus:border-harvest-green transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                      <span className="shrink-0">&#9888;</span>
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center py-4 text-base"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    We typically respond within 1–2 business days.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-10 bg-harvest-cream">
        <div className="section-container">
          <div className="rounded-3xl overflow-hidden h-64 bg-harvest-green-light flex items-center justify-center border border-harvest-green/10">
            <div className="text-center">
              <MapPin size={32} className="text-harvest-green mx-auto mb-3" />
              <p className="text-harvest-green font-medium text-sm">Tema, Greater Accra Region, Ghana</p>
              <p className="text-gray-400 text-xs mt-1">Map integration coming soon</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
