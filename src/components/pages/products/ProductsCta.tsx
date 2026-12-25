import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function ProductsCta() {
  return (
    <section className="relative bg-[#fdfbf7] pt-4">
      <div className="relative isolate overflow-hidden bg-linear-to-r from-[#124228] via-leaf-dark to-[#114429] text-white md:rounded-t-[2.25rem]">
        {/* Left botanical leaves accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-2 bottom-0 -z-10 h-32 w-auto opacity-85 sm:h-40 md:h-48"
        >
          <path
            d="M-6 185 C10 140, 42 122, 82 128 C64 166, 26 190, -6 185 Z"
            fill="#84b84c"
          />
          <path
            d="M-6 185 C18 164, 48 148, 76 132"
            stroke="#2f6b3a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-8 148 C6 104, 34 78, 66 76 C56 116, 28 146, -8 148 Z"
            fill="#9cc95e"
          />
          <path
            d="M-8 148 C14 122, 36 98, 60 80"
            stroke="#2f6b3a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-10 112 C-4 72, 10 38, 28 18 C36 56, 20 96, -10 112 Z"
            fill="#78ad44"
          />
          <path
            d="M-8 106 C4 74, 14 48, 25 24"
            stroke="#2f6b3a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Right botanical leaf accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-2 top-0 -z-10 h-28 w-auto opacity-90 sm:h-36 md:h-44"
        >
          <path
            d="M142 108 C92 102, 50 66, 40 8 C96 14, 134 52, 142 108 Z"
            fill="#95c358"
          />
          <path
            d="M138 102 C104 78, 74 48, 46 14"
            stroke="#2f6b3a"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M108 78 C96 72, 86 64, 78 54"
            stroke="#2f6b3a"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M84 56 C76 46, 70 36, 66 26"
            stroke="#2f6b3a"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        <div className="container-page relative z-10 flex flex-col gap-6 py-10 sm:px-10 md:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <Reveal y={18} className="max-w-2xl">
            <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-[2.05rem]">
              Let&apos;s Create Something{" "}
              <span className="text-ember-soft">Meaningful Together.</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/90 sm:text-[15px] md:text-base">
              Whether you are looking for ready-to-market products, customized
              designs or bulk manufacturing, R3R NEXTGEN is ready to discuss
              your requirements.
            </p>
          </Reveal>

          <Reveal y={14} delay={0.1} className="flex shrink-0 flex-wrap gap-3.5">
            <Button
              href="/contact"
              variant="light"
              className="px-7! py-3.5! text-sm! font-bold!"
            >
              Request a Quote
            </Button>
            <Button
              href="/manufacturing/oem"
              variant="on-dark-outline"
              arrow={false}
              className="px-7! py-3.5! text-sm! font-bold!"
            >
              Discuss Your Requirement
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
