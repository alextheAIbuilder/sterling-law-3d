"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

export default function Home() {
  return (
    <main className="bg-sterling-dark text-sterling-cream">
      <Navbar />
      <section className="relative h-screen">
        <Hero3D />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10">
          <p className="text-sterling-gold text-sm tracking-[0.3em] uppercase mb-4">Established 1987</p>
          <h1 className="font-heading text-5xl md:text-7xl text-sterling-cream leading-tight">
            Justice.<br />Integrity.<br /><span className="text-sterling-gold">Excellence.</span>
          </h1>
          <p className="mt-6 text-gray-400 max-w-lg text-lg">
            Over three decades of trusted legal counsel for individuals and corporations.
          </p>
          <button className="pointer-events-auto mt-8 px-8 py-3 border-2 border-sterling-gold text-sterling-gold font-semibold hover:bg-sterling-gold hover:text-sterling-navy transition-colors">
            Schedule Consultation
          </button>
        </div>
      </section>

      <section id="practice" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl text-center text-sterling-gold mb-16">Practice Areas</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "Corporate Law", desc: "Strategic counsel for mergers, acquisitions, and corporate governance." },
            { title: "Litigation", desc: "Aggressive representation in complex civil and commercial disputes." },
            { title: "Real Estate", desc: "Comprehensive legal services for commercial and residential transactions." },
          ].map((f) => (
            <div key={f.title} className="border border-sterling-gold/20 p-8 hover:border-sterling-gold/50 transition-colors">
              <h3 className="font-heading text-xl text-sterling-gold mb-3">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="py-24 px-6 bg-sterling-navy/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-sterling-gold mb-12">Client Testimonials</h2>
          <blockquote className="text-2xl text-gray-300 italic font-heading">
            &ldquo;Sterling & Associates handled our acquisition with exceptional precision and care.&rdquo;
          </blockquote>
          <p className="mt-4 text-sterling-gold font-semibold">— James W., CEO</p>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-sterling-gold mb-6">Get in Touch</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">Schedule a confidential consultation with our team.</p>
        <button className="px-10 py-4 border-2 border-sterling-gold text-sterling-gold font-semibold text-lg hover:bg-sterling-gold hover:text-sterling-navy transition-colors">
          Contact Us
        </button>
      </section>

      <Footer />
    </main>
  );
}
