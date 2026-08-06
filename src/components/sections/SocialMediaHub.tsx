interface SocialMediaHubProps {
  instagram: string;
  facebook: string;
  youtube: string;
  twitter: string;
  youtubeVideoIds: string[];
}

const SOCIALS = [
  {
    key: "instagram",
    name: "Instagram",
    handle: "@NammaElampillai",
    desc: "Behind-the-scenes weaving & new arrivals",
    gradient: "from-[#833ab4] via-[#fd1d1d] to-[#fcb045]",
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    key: "facebook",
    name: "Facebook",
    handle: "Namma Elampillai",
    desc: "Saree showcases, offers & customer stories",
    gradient: "from-[#1877f2] to-[#0c5ebd]",
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    key: "youtube",
    name: "YouTube",
    handle: "@NammaElampillai",
    desc: "Weaving process videos & new collections",
    gradient: "from-[#ff0000] to-[#c00]",
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    key: "twitter",
    name: "X (Twitter)",
    handle: "@NammaElampillai",
    desc: "Latest updates, offers & silk silk stories",
    gradient: "from-[#000] to-[#333]",
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

export default function SocialMediaHub({ instagram, facebook, youtube, twitter, youtubeVideoIds }: SocialMediaHubProps) {
  const urlMap: Record<string, string> = { instagram, facebook, youtube, twitter };

  return (
    <section className="py-20 bg-background relative overflow-hidden transition-colors duration-300 border-t border-black/5 dark:border-white/5">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-primary font-sans tracking-[0.3em] text-xs uppercase font-bold block mb-2">Connect With Us</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white font-semibold mb-3">Follow Our Journey</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mb-4"></div>
          <p className="text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 text-sm max-w-lg mx-auto font-sans">
            Stay connected with Namma Elampillai across all platforms for the latest collections, weaving stories, and exclusive offers.
          </p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {SOCIALS.map((social) => (
            <a
              key={social.key}
              href={urlMap[social.key] || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-pointer"
            >
              {/* Gradient top bar */}
              <div className={`h-1.5 bg-gradient-to-r ${social.gradient}`}></div>

              <div className="p-6">
                {/* Icon with gradient bg on hover */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${social.gradient} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {social.icon}
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground dark:text-white mb-1">{social.name}</h3>
                <p className="text-primary text-xs font-bold font-sans tracking-widest mb-2">{social.handle}</p>
                <p className="text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 text-xs font-sans leading-relaxed">{social.desc}</p>

                <div className={`mt-5 py-2 px-4 rounded-full bg-gradient-to-r ${social.gradient} text-white text-[10px] font-bold uppercase tracking-widest text-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0`}>
                  Follow Now →
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* YouTube Video Section */}
        {youtubeVideoIds && youtubeVideoIds.length > 0 && (
          <div>
            <div className="text-center mb-10">
              <span className="text-primary font-sans tracking-[0.3em] text-xs uppercase font-bold block mb-2">Watch & Learn</span>
              <h3 className="font-serif text-3xl md:text-4xl text-foreground dark:text-white font-semibold">Latest on YouTube</h3>
              <div className="w-12 h-0.5 bg-primary mx-auto mt-3"></div>
            </div>

            <div className={`grid gap-6 ${youtubeVideoIds.length === 1 ? "grid-cols-1 max-w-2xl mx-auto" : youtubeVideoIds.length === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}>
              {youtubeVideoIds.map((videoId, idx) => (
                <div key={idx} className="relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-lg group aspect-video bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title={`Namma Elampillai YouTube Video ${idx + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <a href={youtube || "#"} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#ff0000] hover:bg-[#cc0000] text-white font-sans text-xs font-bold uppercase tracking-widest rounded-full shadow-lg transition-all hover:scale-105">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                View All Videos on YouTube
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
