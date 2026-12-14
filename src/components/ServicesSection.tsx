import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { MARQUEE_ITEMS, SERVICES, buildWhatsAppUrl, type ServiceItem } from '../data/clinic';
import { Reveal } from './Reveal';

function ServiceCardMedia({ service }: { service: ServiceItem }) {
  const [failed, setFailed] = useState(false);

  if (!service.image || failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#FBEAF1] via-white to-[#FBEAF1]/70 p-6 text-center">
        <Sparkles className="h-7 w-7 text-[#C2477A]" aria-hidden="true" />
        <p className="mt-2 font-serif text-xl italic text-[#4A1830]">{service.title}</p>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#FBEAF1]">
      <img
        src={service.image}
        alt={service.imageAlt || service.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}

export function ServicesSection() {
  const photoServices = SERVICES.slice(0, 3);
  const featureService = SERVICES[3];

  return (
    <>
      {/* Signature Brand Marquee Strip */}
      <div
        className="relative overflow-hidden bg-[#C2477A] py-3.5 text-white"
        aria-label="Especialidades da clínica"
      >
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center"
            >
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dupIndex}-${item}`} className="flex items-center">
                  <span className="px-5 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
                    {item}
                  </span>
                  <span className="text-white/55" aria-hidden="true">
                    ·
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main Services Bento Grid */}
      <section id="servicos" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#16181d]/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2477A]">
                  O que fazemos
                </p>
                <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#16181d] sm:text-4xl">
                  Nossos serviços
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5b616e]">
                Cuidados voltados para o olhar e para a saúde da pele, realizados com atenção a
                cada detalhe.
              </p>
            </div>
          </Reveal>

          {/* Top 3 Photographed Service Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {photoServices.map((service, index) => (
              <Reveal key={service.number} delayMs={index * 70}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#16181d]/10 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#4A1830]/8">
                  <ServiceCardMedia service={service} />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#5b616e]">
                        <span className="tabular-nums text-[#C2477A]">{service.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.subtitle}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold tracking-tight text-[#16181d]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#5b616e]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#16181d]/8 pt-4">
                      <a
                        href={buildWhatsAppUrl(service.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A1830] transition-colors hover:text-[#C2477A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2477A] rounded-sm"
                      >
                        <span>Agendar avaliação</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Asymmetric Wide Editorial Feature Card (Service 04) */}
          <Reveal delayMs={180}>
            <article className="mt-6 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[20px] border border-[#16181d]/10 bg-[#FBEAF1]/55 p-6 sm:p-8 lg:grid-cols-12 lg:p-10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#4A1830]/8">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5b616e]">
                  <span className="tabular-nums text-[#C2477A]">{featureService.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featureService.subtitle}</span>
                </div>

                <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#16181d] sm:text-[1.7rem]">
                  {featureService.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5b616e]">
                  {featureService.description}
                </p>

                <div className="mt-6">
                  <a
                    href={buildWhatsAppUrl(featureService.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1830] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C2477A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2477A]"
                  >
                    <span>Consultar disponibilidade</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Bespoke Minimalist Eyebrow & Facial Harmony Line-Art Visual */}
              <div className="lg:col-span-5">
                <div className="relative flex h-44 sm:h-52 items-center justify-center overflow-hidden rounded-2xl border border-[#4A1830]/10 bg-gradient-to-br from-white via-[#FBEAF1] to-[#f4d3e1] p-6">
                  <svg
                    viewBox="0 0 320 140"
                    fill="none"
                    className="h-full w-full max-w-[280px] text-[#4A1830]"
                    aria-hidden="true"
                  >
                    {/* Symmetry guide lines */}
                    <line
                      x1="160"
                      y1="14"
                      x2="160"
                      y2="126"
                      stroke="#C2477A"
                      strokeOpacity="0.28"
                      strokeDasharray="3 4"
                    />
                    <line
                      x1="36"
                      y1="56"
                      x2="284"
                      y2="56"
                      stroke="#C2477A"
                      strokeOpacity="0.22"
                      strokeDasharray="3 4"
                    />
                    {/* Left & right sculpted eyebrow arches */}
                    <path
                      d="M52 60C76 38 112 36 144 54"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M62 66C84 48 112 46 138 59"
                      stroke="#C2477A"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M268 60C244 38 208 36 176 54"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M258 66C236 48 208 46 182 59"
                      stroke="#C2477A"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    {/* Delicate eye contours */}
                    <path
                      d="M72 82C90 71 116 71 134 82"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M248 82C230 71 204 71 186 82"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    {/* Measurement nodes */}
                    <circle cx="104" cy="44" r="3" fill="#C2477A" />
                    <circle cx="216" cy="44" r="3" fill="#C2477A" />
                    <circle cx="160" cy="56" r="2.5" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
