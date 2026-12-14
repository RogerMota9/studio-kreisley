import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';
import { CLINIC_INFO } from '../data/clinic';

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-[#16181d]/10 bg-white/92 text-[#16181d] backdrop-blur-md shadow-xs'
          : 'bg-[#0b0c0f]/45 text-white backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#topo"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2477A] rounded-md"
        >
          <BrandEmblem size="sm" />
          <span className="text-[15px] sm:text-base font-bold tracking-tight">
            Studio Kreisley Sobrancelhas
          </span>
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C2477A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2477A] rounded-xs ${
                scrolled
                  ? 'text-[#5b616e] hover:text-[#16181d]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CLINIC_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#C2477A] px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#ad3a69] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2477A]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl md:hidden transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2477A] ${
              scrolled || menuOpen
                ? 'text-[#16181d] hover:bg-[#FBEAF1]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#16181d]/10 bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#16181d] transition-colors hover:bg-[#FBEAF1] hover:text-[#4A1830]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-sheen mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C2477A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ad3a69]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Chamar no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
