import { useState } from 'react';
import { ABOUT_IMAGE, CLINIC_INFO, WHY_CHOOSE_ITEMS } from '../data/clinic';
import { BrandEmblem } from './BrandEmblem';
import { Reveal } from './Reveal';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre" className="bg-[#FBEAF1] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Vertical Studio Interior Photo with Floating Brand Emblem */}
          <div className="lg:col-span-5">
            <Reveal className="h-full">
              <div className="relative h-[400px] sm:h-[480px] lg:h-full lg:min-h-[520px] overflow-hidden rounded-[20px] border border-[#4A1830]/10 bg-white shadow-lg shadow-[#4A1830]/10">
                {!imgError ? (
                  <img
                    src={ABOUT_IMAGE}
                    alt="Ambiente interno do Studio Kreisley Sobrancelhas em Maracanaú, CE"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FBEAF1] to-[#4A1830]/20 p-8 text-center">
                    <BrandEmblem size="lg" />
                    <p className="mt-4 font-serif text-2xl italic text-[#4A1830]">
                      {CLINIC_INFO.name}
                    </p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4A1830]/30 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute top-5 left-5 rounded-2xl bg-white/90 p-2 backdrop-blur-md shadow-sm">
                  <BrandEmblem size="md" />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Clinic Introduction + Numbered Pillars */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <Reveal delayMs={80}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2477A]">
                Sobre nós
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#16181d] sm:text-4xl">
                {CLINIC_INFO.name}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5b616e]">
                A Studio Kreisley Sobrancelhas é uma clínica de estética localizada em{' '}
                {CLINIC_INFO.cityState}, dedicada a oferecer cuidados para o olhar, a pele e o
                bem-estar em um espaço acolhedor.
              </p>

              <div className="mt-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#4A1830]">
                  Por que nos escolher
                </h3>

                <div className="mt-5 divide-y divide-[#4A1830]/12 border-y border-[#4A1830]/12">
                  {WHY_CHOOSE_ITEMS.map((item) => (
                    <div
                      key={item.number}
                      className="flex flex-col gap-1.5 py-5 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <span className="shrink-0 text-sm font-bold tabular-nums text-[#C2477A]">
                        {item.number}
                      </span>
                      <div>
                        <h4 className="text-base font-bold text-[#16181d]">{item.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#5b616e]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
