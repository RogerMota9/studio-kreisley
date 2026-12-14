import { useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import {
  CLINIC_INFO,
  FAQ_ITEMS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/clinic';
import { Reveal } from './Reveal';

export function FaqAndContact() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [clientName, setClientName] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const trimmedName = clientName.trim();
  const quickMessage = trimmedName
    ? `Olá! Meu nome é ${trimmedName} e gostaria de agendar ou saber mais sobre ${selectedService} no Studio Kreisley Sobrancelhas.`
    : `Olá! Gostaria de agendar ou saber mais sobre ${selectedService} no Studio Kreisley Sobrancelhas.`;
  const quickWhatsAppHref = buildWhatsAppUrl(quickMessage);

  return (
    <>
      {/* FAQ Accordion Section */}
      <section id="duvidas" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2477A]">
                Dúvidas
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#16181d] sm:text-4xl">
                Perguntas frequentes
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-10 divide-y divide-[#16181d]/10 rounded-[20px] border border-[#16181d]/10 bg-white">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="px-5 sm:px-7">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#C2477A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2477A]"
                    >
                      <span className="text-base font-bold text-[#16181d] sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#C2477A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`faq-panel-${idx}`}
                      className={isOpen ? 'block pb-5' : 'hidden'}
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-[#5b616e]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact & Embedded Google Map Section */}
      <section
        id="contato"
        className="border-t border-[#16181d]/8 bg-[#FBEAF1]/35 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2477A]">
                Onde estamos
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#16181d] sm:text-4xl">
                Fale conosco
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5b616e]">
                Visite o Studio Kreisley Sobrancelhas em {CLINIC_INFO.cityState} ou entre em
                contato pelos canais abaixo.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: Contact Directory & Quick WhatsApp Scheduler */}
            <Reveal className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#16181d]/10 bg-white p-6 sm:p-8 shadow-sm">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C2477A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5b616e]">
                        Endereço
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-[#16181d]">
                        {CLINIC_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C2477A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5b616e]">
                        Telefone e WhatsApp
                      </p>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="mt-1 inline-block text-sm sm:text-base font-medium tabular-nums text-[#16181d] hover:text-[#C2477A] transition-colors"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C2477A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5b616e]">
                        E-mail
                      </p>
                      <a
                        href={CLINIC_INFO.emailHref}
                        className="mt-1 inline-block break-all text-sm sm:text-base font-medium text-[#16181d] hover:text-[#C2477A] transition-colors"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Share2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C2477A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5b616e]">
                        Rede social
                      </p>
                      <a
                        href={CLINIC_INFO.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#4A1830] hover:text-[#C2477A] transition-colors"
                      >
                        <span>Facebook</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick WhatsApp Message Composer */}
                <div className="mt-8 border-t border-[#16181d]/10 pt-6">
                  <p className="text-sm font-bold text-[#16181d]">
                    Solicitar horário pelo WhatsApp
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-name" className="sr-only">
                        Seu nome (opcional)
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Seu nome (opcional)"
                        className="min-h-[44px] w-full rounded-xl border border-[#16181d]/15 bg-white px-3.5 text-sm text-[#16181d] placeholder:text-[#5b616e]/70 focus:border-[#C2477A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="service-select" className="sr-only">
                        Escolha o serviço
                      </label>
                      <select
                        id="service-select"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-[#16181d]/15 bg-white px-3.5 text-sm text-[#16181d] focus:border-[#C2477A] focus:outline-none"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.number} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={quickWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C2477A] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#ad3a69] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2477A]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Chamar no WhatsApp</span>
                    </a>

                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#16181d]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#16181d] whitespace-nowrap transition-colors hover:border-[#C2477A] hover:text-[#4A1830]"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Ligar agora</span>
                    </a>

                    <a
                      href={CLINIC_INFO.emailHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#16181d]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#16181d] whitespace-nowrap transition-colors hover:border-[#C2477A] hover:text-[#4A1830]"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Enviar e-mail</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Embedded Google Map */}
            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#16181d]/10 bg-white shadow-sm">
                <div className="relative min-h-[320px] flex-1 bg-[#FBEAF1]/50">
                  <iframe
                    title="Mapa de localização do Studio Kreisley Sobrancelhas em Maracanaú, CE"
                    src={CLINIC_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[340px] w-full border-0"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#16181d]/10 bg-white px-5 py-4">
                  <span className="text-xs sm:text-sm font-medium text-[#5b616e]">
                    {CLINIC_INFO.shortAddress}
                  </span>
                  <a
                    href={CLINIC_INFO.mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2477A] whitespace-nowrap hover:text-[#4A1830] transition-colors"
                  >
                    <span>Abrir no Google Maps</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
