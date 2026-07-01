import { gymConfig } from '../../data/gymConfig';
import ContactForm from '../contact-whatsapp/ContactForm';

const featureIcons = {
  trainer: (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-lime-400" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 20a4 4 0 0 1 8 0v1H4v-1Zm8 0a4 4 0 0 1 8 0v1h-8v-1Z" />
    </svg>
  ),
  equipment: (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-lime-400" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 8h14M7 8v8m10-8v8M8 16h8" />
    </svg>
  ),
  cardio: (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-lime-400" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 12h4l2-4 3 8 2-4h7" />
    </svg>
  ),
  steam: (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-lime-400" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 12c0-2 2-4 4-4 1 0 2 .5 3 1 1-.5 2-1 3-1 2 0 4 2 4 4" />
      <path d="M7 16c1 1 2 1.5 3 1.5 1 0 2-.5 3-1.5" />
    </svg>
  ),
};

const LandingPage = () => {
  return (
    <div id="home">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(132,204,22,0.16),_transparent_32%),linear-gradient(135deg,_#09090b_0%,_#111827_55%,_#020617_100%)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm font-medium text-lime-300">
              Premium Performance • 24/7 Access
            </div>
            <h1 className="text-4xl font-black uppercase tracking-[0.2em] text-white sm:text-5xl lg:text-7xl">
              <span className="block bg-gradient-to-r from-white via-lime-200 to-lime-400 bg-clip-text text-transparent">
                {gymConfig.hero.title}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300 sm:text-xl">
              {gymConfig.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300"
              >
                {gymConfig.hero.primaryCtaText}
              </a>
              <a
                href="#features"
                className="rounded-full border border-zinc-700 px-6 py-3 font-semibold text-zinc-100 transition hover:border-lime-400 hover:text-lime-400"
              >
                Explore Facilities
              </a>
            </div>
          </div>

          <div className="w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Elite Access</p>
                <h2 className="text-xl font-semibold text-white">Train Like a Pro</h2>
              </div>
              <span className="rounded-full bg-lime-400/15 px-3 py-1 text-sm font-medium text-lime-300">
                Now Open
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ['Strength + Conditioning', 'High-performance training zones'],
                ['Recovery Studio', 'Steam, sauna, and mobility support'],
                ['Expert Coaching', 'Tailored plans for every level'],
                ['Flexible Memberships', 'Plans built around your routine'],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-2 text-sm text-zinc-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">Why FitZone</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Built for ambition, crafted for comfort.</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gymConfig.features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg shadow-black/20"
            >
              <div className="mb-4 inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-3">
                {featureIcons[feature.icon] || <div className="h-7 w-7 rounded-full bg-lime-400/20" />}
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 leading-7 text-zinc-400">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">Memberships</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Choose the plan that fits your pace.</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {gymConfig.pricing.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-2xl border bg-zinc-900 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 ${
                plan.isPopular
                  ? 'border-lime-400 shadow-[0_0_0_1px_rgba(163,230,53,0.3),0_0_40px_rgba(163,230,53,0.12)]'
                  : 'border-zinc-800'
              }`}
            >
              {plan.isPopular && (
                <div className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-sm font-medium text-lime-300">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
              <div className="mt-4 flex items-end gap-2">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="pb-1 text-sm text-zinc-400">{plan.duration}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-lime-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">Member Stories</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Trusted by people chasing real progress.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {gymConfig.testimonials.map((review) => (
            <article key={review.name} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
              <div className="flex items-center gap-1 text-lime-400">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <span key={`${review.name}-${index}`}>★</span>
                ))}
              </div>
              <p className="mt-4 text-lg font-semibold text-white">“{review.transformationNote}”</p>
              <p className="mt-4 text-sm text-zinc-400">— {review.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">Support</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {gymConfig.faqs.map((item) => (
            <div key={item.question} className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-5">
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-400">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <div id="contact" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <ContactForm />
      </div>
    </div>
  );
};

export default LandingPage;
