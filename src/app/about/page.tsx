import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { readDb } from "@/lib/db";
import { Clock, Users, Gift, ShieldCheck, PhoneCall, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Our Story & Heritage | Namma Elampillai",
  description: "Six decades of masterful weaving. Discover how Namma Elampillai preserves ancient handloom techniques since 1964.",
};

export default async function AboutPage() {
  const db = await readDb();
  const whatsAppNumber = db.settings.whatsAppNumber;

  const stats = [
    { icon: <Clock className="w-6 h-6 text-primary" />, value: "1964", label: "Established Year" },
    { icon: <Users className="w-6 h-6 text-primary" />, value: "500+", label: "Master Loom Artisans" },
    { icon: <Gift className="w-6 h-6 text-primary" />, value: "10K+", label: "Bridal Heirloom Pieces" },
    { icon: <ShieldCheck className="w-6 h-6 text-primary" />, value: "100%", label: "Silk Mark Certified" },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative pt-52 md:pt-60 pb-28 px-6 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-50 pointer-events-none z-0">
          <Image 
            src="/hero-saree.png" 
            alt="Intricate Silk Weave Details"
            fill
            className="object-cover animate-slow-zoom"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent z-0"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold">Our Sacred Legacy</span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight tracking-wide text-white">
            Six Decades of <br />
            <span className="text-primary italic font-light font-serif capitalize">Masterful Weaving</span>
          </h1>
          <div className="w-24 h-0.5 bg-primary mx-auto my-6"></div>
          <p className="font-sans text-neutral-200 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Preserving the divine craftsmanship of Elampillai since 1964. Each saree is a living testament to patience, heritage, and pure luxury.
          </p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Legacy Narrative Text */}
          <div className="space-y-6">
            <span className="text-slate-950 dark:text-white dark:text-slate-200 dark:text-white/50 text-xs tracking-widest uppercase font-bold">The loom of time</span>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 dark:text-white font-bold leading-snug">
              Woven in Tradition, <br />
              <span className="text-primary italic font-light">Tailored for Connoisseurs</span>
            </h2>
            <div className="w-12 h-0.5 bg-primary"></div>
            
            <p className="text-slate-900 dark:text-slate-100 dark:text-slate-100 text-sm md:text-base leading-relaxed">
              Elampillai, a historic hamlet nestled in Tamil Nadu, India, has been the beating heart of Southern handloom weaving for generations. It is here that raw mulberry threads are spun, dyed, and interlaced with pure gold-plated metallic Zari thread under the guidance of heritage loom masters.
            </p>
            <p className="text-slate-900 dark:text-slate-100 dark:text-slate-100 text-sm md:text-base leading-relaxed">
              Founded in 1964 as a single standalone family loom, <strong>Namma Elampillai</strong> has grown into an ethical artisan collective. We support a guild of over 500 local weaver families, providing sustainable wages while keeping ancient jacquard and pit-loom techniques alive in the digital age.
            </p>

            {/* Custom CTA */}
            <div className="pt-4">
              <Link 
                href="/collections" 
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-black text-xs font-bold uppercase tracking-widest hover:bg-primary-dark transition-all rounded-sm shadow-md"
              >
                Explore Active Catalogs <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Luxury Visual Composition */}
          <div className="relative h-[550px] w-full border border-black/10 dark:border-primary/20 rounded-xl overflow-hidden shadow-2xl group bg-slate-900">
            <Image 
              src="/heritage-weaving.png" 
              alt="Artisan weaving silk saree on loom"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-100"
            />
            {/* Visual Gold frame */}
            <div className="absolute inset-6 border border-primary/40 pointer-events-none z-20 transition-all duration-300 group-hover:inset-4"></div>
            <div className="absolute bottom-10 left-10 right-10 bg-black/85 backdrop-blur-md p-6 border border-white/10 z-30 text-left">
              <span className="text-[10px] text-primary tracking-widest font-bold uppercase">Featured loom masterpiece</span>
              <p className="text-white font-serif text-lg font-bold mt-1">Authentic Pure Silk Zari Weaving Process</p>
            </div>
          </div>

        </div>
      </section>

      {/* Dynamic Counters Row */}
      <section className="py-16 bg-silk/25 dark:bg-silk-light border-y border-black/5 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 bg-white dark:bg-black/35 rounded-lg border border-black/5 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                {stat.icon}
              </div>
              <span className="font-serif text-3xl md:text-4xl text-slate-900 dark:text-white font-bold">{stat.value}</span>
              <span className="text-[11px] text-slate-950 dark:text-white dark:text-slate-200 dark:text-white/40 tracking-wider uppercase font-bold mt-2 font-sans">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Cinematic Showroom Invite Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="bg-slate-950 text-white rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl flex flex-col lg:flex-row items-stretch">
          
          {/* Details */}
          <div className="p-8 md:p-16 flex-1 flex flex-col justify-center space-y-6 relative z-10 bg-gradient-to-r from-black to-slate-950">
            <span className="text-primary font-sans text-xs tracking-widest uppercase font-bold">Personal Consultations</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
              Experience the Touch <br />
              <span className="text-primary italic font-light font-serif capitalize">Of Authentic Silk</span>
            </h2>
            <div className="w-12 h-0.5 bg-primary"></div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              While our dynamic online showcase reaches brides around the globe, we welcome visitors at our physical factory headquarters in Salem District, Elampillai. Touch the weight of authentic thread, witness live loom operations, and hand-select your wedding registry.
            </p>

            <div className="space-y-4 pt-4 text-xs font-sans tracking-wider uppercase font-bold text-slate-300">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>Salem District, Elampillai, Tamil Nadu, 637502</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>Open Mon - Sat • 9:00 AM to 8:00 PM</span>
              </div>
            </div>

            <div className="pt-6">
              <a 
                href={`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent("Hi Namma Elampillai! I would like to schedule a virtual showroom viewing or plan a physical showroom visit.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4AF37] hover:bg-[#C59B27] text-slate-950 font-sans font-bold text-xs uppercase tracking-widest transition-transform hover:scale-[1.02] rounded-sm"
              >
                <PhoneCall className="w-4 h-4" /> Book Loom Appointment
              </a>
            </div>
          </div>

          {/* Artistic Image Mock */}
          <div className="w-full lg:w-1/2 min-h-[350px] relative bg-slate-900 border-t lg:border-t-0 lg:border-l border-white/15">
            <Image 
              src="/hero-saree.png" 
              alt="Namma Elampillai Showroom"
              fill
              className="object-cover object-center opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-transparent via-slate-950/70 to-slate-950 pointer-events-none"></div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
