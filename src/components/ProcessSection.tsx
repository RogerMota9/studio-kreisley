import { PROCESS_STEPS } from '../data/clinic';
import { Reveal } from './Reveal';

export function ProcessSection() {
  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-[#0b0c0f] py-20 sm:py-24 lg:py-28 text-white"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#4A1830]/35 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2477A]">
              Atendimento
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
              Como funciona
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/75">
              Passos para agendar e realizar um tratamento no Studio Kreisley Sobrancelhas.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {/* Connecting hairline on desktop */}
          <div
            className="pointer-events-none absolute top-7 right-16 left-16 hidden h-px bg-white/15 md:block"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delayMs={index * 90}>
              <div className="relative flex flex-col">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#C2477A]/60 bg-[#181219] text-base font-bold tabular-nums text-[#FBEAF1] shadow-md shadow-black/40">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-white/72">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
