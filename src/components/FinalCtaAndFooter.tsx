import { useEffect, useState } from 'react';
import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, HERO_IMAGE } from '../data/clinic';
import { BrandLockup } from './BrandEmblem';
import { Reveal } from './Reveal';

const FOOTER_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
];

export function FinalCtaAndFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Final Callout Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4A1830] via-[#7c2a4f] to-[#C2477A] py-20 sm:py-24 text-white">
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 mix-blend-luminosity"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#4A1830]/92 via-[#4A1830]/82 to-[#C2477A]/80"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FBEAF1]/85">
              {CLINIC_INFO.name} · {CLINIC_INFO.cityState}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
              Entre em contato
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85">
              Para mais informações ou para agendar seu atendimento em Maracanaú, fale
              diretamente com nossa equipe.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#4A1830] whitespace-nowrap shadow-lg shadow-black/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FBEAF1]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#C2477A]" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ligar agora</span>
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-white/25 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/12"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enviar e-mail</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="bg-[#0b0c0f] py-12 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
            <a href="#topo" className="inline-block w-fit">
              <BrandLockup variant="dark" showSubtitle />
            </a>

            <nav aria-label="Navegação do rodapé" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/75 transition-colors hover:text-white whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/75 transition-colors hover:text-[#FBEAF1] whitespace-nowrap"
              >
                Facebook
              </a>
            </nav>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-white/60 sm:flex-row sm:items-center">
            <p>© 2026 {CLINIC_INFO.name}. Todos os direitos reservados.</p>
            <p>{CLINIC_INFO.cityState}</p>
          </div>
        </div>
      </footer>

      {/* Mobile Floating WhatsApp Button + Back to Top */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#16181d]/12 bg-white/95 text-[#16181d] shadow-md backdrop-blur-sm transition-all duration-150 hover:border-[#C2477A] hover:text-[#C2477A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2477A]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <a
          href={CLINIC_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chamar no WhatsApp"
          title="Chamar no WhatsApp"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#C2477A] text-white shadow-lg shadow-[#4A1830]/35 transition-transform duration-150 hover:scale-105 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2477A]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
