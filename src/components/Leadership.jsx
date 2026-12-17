import { leadershipList } from '../data/portfolioData';

function LeadershipItem({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`relative flex items-center md:justify-between ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Red glowing dot on the timeline */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#ff2a2a] border-2 border-[#0a0a0a] shadow-[0_0_15px_rgba(255,42,42,0.9)] z-10" />

      {/* Timeline card */}
      <div
        data-aos={isEven ? 'fade-right' : 'fade-left'}
        className={`w-full pl-12 md:pl-0 md:w-[45%] ${
          isEven ? 'md:text-right' : 'md:text-left'
        }`}
      >
        <div className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300">
          {item.badge && (
            <span className="inline-block mb-3 px-3 py-1 rounded-full bg-[#ff2a2a]/15 border border-[#ff2a2a]/30 text-[#ff2a2a] text-xs font-bold uppercase tracking-widest">
              {item.badge}
            </span>
          )}
          <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-[#ff2a2a] transition-colors duration-300 mb-1">
            {item.title}
          </h3>
          <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-3">
            {item.role}
          </p>
          <p className="text-sm text-white/60 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      {/* Empty spacer on the opposite side on md+ */}
      <div className="hidden md:block md:w-[45%]" />
    </div>
  );
}

function Leadership() {
  if (!leadershipList.length) return null;

  return (
    <section
      id="leadership"
      className="bg-[#0a0a0a] bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Top torn-paper SVG divider transitioning from the red Internships section */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          className="relative block w-full h-12 md:h-20 rotate-180 -translate-y-[1px] fill-[#ff2a2a]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-10 pt-8">
        {/* Section header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#ff2a2a] text-xs font-semibold uppercase tracking-widest mb-4">
            Activities
          </span>
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white">
            Leadership &amp; Engagement
          </h2>
          <p className="text-white/50 mt-3 max-w-xl mx-auto text-sm md:text-base">
            Competitions, events, and initiatives beyond day-to-day coursework.
          </p>
        </div>

        {/* Vertical timeline */}
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#ff2a2a] via-red-500/50 to-white/10" />
          <div className="space-y-12">
            {leadershipList.map((item, index) => (
              <LeadershipItem
                key={`${item.title}-${index}`}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Leadership;
