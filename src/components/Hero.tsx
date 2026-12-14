import { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';
import { CLINIC_INFO, HERO_IMAGE, SERVICES, buildWhatsAppUrl } from '../data/clinic';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-gradient-to-b from-[#4A1830] via-[#260d19] to-[#0b0c0f] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 text-white"
    >
      {/* Subtle architectural grid & ambient blurred color accents */}
      <div className="bg-clinic-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#C2477A]/25 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#C2477A]/18 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Value Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#FBEAF1]/80">
              {CLINIC_INFO.segment} <span aria-hidden="true">·</span> {CLINIC_INFO.cityState}
            </p>

            <h1 className="mt-4 max-w-xl text-[2.35rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.55rem]">
              Beleza e cuidado para o seu{' '}
              <span className="font-serif font-medium italic text-[#FBEAF1]">
                olhar e pele
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              Atendimento personalizado em design de sobrancelhas e tratamentos estéticos em{' '}
              {CLINIC_INFO.cityState}, pensado para valorizar a sua beleza natural.
            </p>

            {/* Primary & Secondary Contact Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-2xl bg-[#C2477A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg shadow-[#0b0c0f]/35 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d15287] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/8 px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ligar agora</span>
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-white/15 px-5 py-3 text-sm font-medium text-white/90 whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white/35 hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enviar e-mail</span>
              </a>
            </div>

            {/* Quiet Location Metadata Line */}
            <div className="mt-10 border-t border-white/12 pt-5 text-xs sm:text-[13px] text-white/70">
              <span>{CLINIC_INFO.address}</span>
              <span className="mx-2 text-white/40" aria-hidden="true">
                ·
              </span>
              <a
                href={CLINIC_INFO.phoneHref}
                className="tabular-nums text-white/85 hover:text-white transition-colors"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait & Translucent Treatment Card */}
          <div className="relative lg:col-span-6">
            <div className="relative h-[420px] sm:h-[490px] lg:h-full lg:min-h-[520px] overflow-hidden rounded-[20px] border border-white/12 bg-[#1c0c14] shadow-2xl shadow-black/45">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Mulher com sobrancelhas alinhadas e pele luminosa no Studio Kreisley Sobrancelhas"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="animate-slow-zoom h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#4A1830] to-[#0b0c0f] p-8 text-center">
                  <BrandEmblem size="lg" />
                  <p className="mt-4 font-serif text-2xl italic text-[#FBEAF1]">
                    {CLINIC_INFO.name}
                  </p>
                </div>
              )}

              {/* Measured contrast scrim */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0c0f]/92 via-[#2b0f1e]/30 to-transparent"
                aria-hidden="true"
              />

              {/* Glass directory card anchored inside bottom frame */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 rounded-2xl border border-white/15 bg-[#0b0c0f]/68 p-4 sm:p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <BrandEmblem size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">
                        {CLINIC_INFO.name}
                      </p>
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#FBEAF1]/80">
                        Especialidades
                      </p>
                    </div>
                  </div>
                  <a
                    href="#servicos"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#FBEAF1] whitespace-nowrap shrink-0 hover:text-white transition-colors"
                  >
                    <span>Ver todos</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SERVICES.map((service) => (
                    <li key={service.number}>
                      <a
                        href={buildWhatsAppUrl(service.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <span className="truncate">
                          <span className="mr-1.5 tabular-nums text-[#C2477A] font-semibold">
                            {service.number}
                          </span>
                          {service.title}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-white/40 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
