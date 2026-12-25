import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { globalCtaHighlights } from "@/lib/data/global-supply-data";

export default function GlobalSupplyCta() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0a2d1f] text-white">
      {/* Subtle dark forest foliage texture */}
      <Image
        src="/images/home/footer-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-30 object-cover object-left opacity-45"
      />

      {/* Deep emerald atmospheric gradient matching the forest backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_78%_52%,rgba(47,133,90,0.42),rgba(10,45,31,0.92)_58%,#071f15_100%)]"
      />

      {/* Glowing Earth Globe with Golden-Orange Trade Network Arcs on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 size-[26rem] -translate-y-1/2 opacity-40 sm:size-[32rem] sm:opacity-55 lg:-right-8 lg:size-[36rem] lg:opacity-90 xl:right-6"
      >
        <svg
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <defs>
            <radialGradient id="globeGlow" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.45" />
              <stop offset="35%" stopColor="#1e6b48" stopOpacity="0.85" />
              <stop offset="72%" stopColor="#0d3d2a" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#071f15" stopOpacity="1" />
            </radialGradient>
            <radialGradient id="rimLight" cx="25%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.7" />
              <stop offset="45%" stopColor="#34d399" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
            </radialGradient>
            <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer atmospheric halo */}
          <circle cx="250" cy="250" r="218" fill="#34d399" fillOpacity="0.12" />
          <circle cx="250" cy="250" r="206" fill="url(#globeGlow)" />
          <circle
            cx="250"
            cy="250"
            r="206"
            stroke="#a7f3d0"
            strokeOpacity="0.38"
            strokeWidth="2"
          />

          {/* Subtle latitude / longitude grid */}
          <g stroke="#a7f3d0" strokeOpacity="0.14" strokeWidth="1">
            <ellipse cx="250" cy="250" rx="206" ry="72" />
            <ellipse cx="250" cy="250" rx="206" ry="140" />
            <ellipse cx="250" cy="250" rx="88" ry="206" />
            <ellipse cx="250" cy="250" rx="154" ry="206" />
            <line x1="44" y1="250" x2="456" y2="250" />
          </g>

          {/* Stylized continent silhouettes (Europe, Africa, Middle East, India, Asia) */}
          <g fill="#4ade80" fillOpacity="0.22">
            {/* Europe */}
            <path d="M180 120 C205 108, 245 106, 268 122 C278 134, 264 156, 242 162 C218 168, 192 160, 178 144 Z" />
            {/* Africa */}
            <path d="M170 198 C202 184, 244 190, 266 218 C286 248, 272 308, 246 350 C226 376, 196 368, 184 334 C172 296, 152 246, 170 198 Z" />
            {/* Middle East & India */}
            <path d="M272 178 C302 172, 336 184, 356 210 C366 232, 344 268, 326 276 C308 264, 294 242, 278 220 Z" />
            {/* East & Central Asia */}
            <path d="M276 118 C322 108, 382 128, 412 170 C424 196, 404 236, 374 242 C348 232, 326 196, 286 172 Z" />
          </g>

          {/* Rim highlight */}
          <circle cx="250" cy="250" r="206" fill="url(#rimLight)" />

          {/* Golden-orange global trade arcs radiating from India & Europe */}
          <g stroke="#fbbf24" strokeOpacity="0.8" strokeWidth="1.6" fill="none">
            <path d="M332 232 Q272 146 214 148" />
            <path d="M332 232 Q364 182 396 188" />
            <path d="M332 232 Q290 220 264 206" />
            <path d="M332 232 Q278 278 228 310" />
            <path d="M214 148 Q164 134 114 166" />
            <path d="M214 148 Q304 112 396 188" strokeOpacity="0.55" />
            <path d="M332 232 Q382 282 406 322" strokeOpacity="0.65" />
          </g>

          {/* Glowing orange/gold hub nodes */}
          <g filter="url(#nodeGlow)">
            {/* India primary hub */}
            <circle cx="332" cy="232" r="6" fill="#fc4d02" />
            <circle cx="332" cy="232" r="3" fill="#fef3c7" />
            {/* Europe hub */}
            <circle cx="214" cy="148" r="5.5" fill="#fc4d02" />
            <circle cx="214" cy="148" r="2.8" fill="#fef3c7" />
            {/* Middle East */}
            <circle cx="264" cy="206" r="4" fill="#fbbf24" />
            {/* East Asia */}
            <circle cx="396" cy="188" r="4.5" fill="#fbbf24" />
            {/* Africa */}
            <circle cx="228" cy="310" r="3.5" fill="#fbbf24" />
            {/* West / Americas route */}
            <circle cx="114" cy="166" r="3.5" fill="#fbbf24" />
            {/* Australia route */}
            <circle cx="406" cy="322" r="3.5" fill="#fbbf24" />
          </g>
        </svg>
      </div>

      {/* Left-to-right readability veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#082419]/95 via-[#082419]/75 via-48% to-transparent"
      />

      <div className="container-page relative z-10 py-10 md:py-14">
        <div className="max-w-2xl">
          <Reveal y={16}>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-ember-soft">
              Building Global Partnerships
            </p>
          </Reveal>
          <Reveal y={20} delay={0.05}>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-white md:text-4xl lg:text-[2.65rem]">
              Let&apos;s Take Your Brand{" "}
              <span className="text-ember-soft">to the World</span>
            </h2>
          </Reveal>
          <Reveal y={16} delay={0.1}>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
              Partner with R3R NextGen for reliable, high-quality and
              sustainable wooden toys and children&apos;s furniture — delivered
              globally.
            </p>
          </Reveal>
        </div>

        {/* Inline CTA button + 4 Trust Highlights row (matches design on lg+, stacks cleanly on mobile/tablet) */}
        <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
          <Reveal y={14} delay={0.14} className="shrink-0">
            <Button href="/contact" variant="light">
              Discuss Your Supply Requirements
            </Button>
          </Reveal>

          <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:gap-7">
            {globalCtaHighlights.map((item, idx) => (
              <RevealItem
                key={item.title}
                className="flex items-center gap-2.5"
              >
                <span
                  className={`shrink-0 ${
                    idx % 2 === 0 ? "text-white" : "text-ember-soft"
                  }`}
                >
                  <Icon name={item.icon} className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <span className="max-w-32 text-xs font-semibold leading-snug text-white/95 sm:text-[13px]">
                  {item.title}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
