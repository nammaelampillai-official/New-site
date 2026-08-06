import { readDb } from "@/lib/db";

export default async function CustomerReviews() {
  const db = await readDb();
  const reviews = db.reviews;

  return (
    <section className="py-24 bg-silk/15 dark:bg-[#0a0808] border-b border-black/5 dark:border-white/5 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white mb-4 font-semibold">Words of Grace</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="p-8 border border-black/5 dark:border-white/10 bg-white dark:bg-black/50 backdrop-blur-sm luxury-click hover:border-primary/40 dark:hover:border-primary/30 group shadow-sm hover:shadow-md transition-all duration-300 rounded-md"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-100 text-sm leading-relaxed mb-8 italic">
                &quot;{review.text}&quot;
              </p>
              <div>
                <h4 className="font-serif text-foreground dark:text-white text-lg group-hover:text-primary transition-colors font-semibold">
                  {review.name}
                </h4>
                <p className="font-sans text-xs text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 uppercase tracking-widest font-bold">
                  {review.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
