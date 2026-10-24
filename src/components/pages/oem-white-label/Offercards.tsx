import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { oemPoints, whiteLabelPoints } from "@/lib/data/oem-white-label-data";

const cards = [
  {
    id: "oem",
    icon: "settings",
    title: "OEM Manufacturing",
    text: "Designed for brands that need products developed and manufactured to their specifications.",
    items: oemPoints,
    img: "oem-white-label/oem-manufacturing.png",
    alt: "Hand sketching a wooden toy design",
  },
  {
    id: "white-label",
    icon: "tag",
    title: "White Label Manufacturing",
    text: "Ready-to-market products manufactured under your brand.",
    items: whiteLabelPoints,
    img: "oem-white-label/white-label.png",
    alt: "Branded cartons beside wooden toy vehicles",
  },
];

export default function OfferCards() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid gap-6 lg:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.id} y={24} delay={i * 0.1}>
            <article
              id={c.id}
              className="card relative isolate h-full scroll-mt-24 overflow-hidden border border-leaf-dark/10 bg-sand/60 p-6 md:p-8"
            >
              <Image
                src={`/images/${c.img}`}
                alt={c.alt}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="-z-20 object-cover object-right"
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-linear-to-r from-cream/30 via-cream/80 to-cream/10 max-sm:to-cream/70"
              />

              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-leaf-dark shadow-soft">
                  <Icon name={c.icon} className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h2 className="text-2xl font-extrabold leading-tight text-leaf-dark">
                  {c.title}
                </h2>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/85">
                {c.text}
              </p>

              <ul className="mt-5 space-y-2.5">
                {c.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-ink/90">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-leaf" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}