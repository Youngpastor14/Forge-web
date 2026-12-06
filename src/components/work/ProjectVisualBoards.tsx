import type { GalleryBoardId } from '@/types/content'

// ─── ProjectVisualBoards ─────────────────────────────────────────────────────
// High-precision vector identity specifications, website screen captures, and
// responsive multi-device UI mockups engineered for case study proof galleries.
// Each board adapts fluidly inside a 4:3 showcase frame with zero overflow.
// ─────────────────────────────────────────────────────────────────────────────

function HavenLogoSvg({ stroke = '#221F1D', className = 'w-12 h-12' }: { stroke?: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M10 27L32 10L54 27V54H40V38H24V54H10V27Z" stroke={stroke} strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M22 25V46M42 25V46M22 35.5H42" stroke={stroke} strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  )
}

function KlinaraCrossSvg({ color = '#1D6F72', className = 'w-5 h-5' }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="13" y="4" width="10" height="28" rx="5" stroke={color} strokeWidth="2.2" />
      <rect x="4" y="13" width="28" height="10" rx="5" stroke={color} strokeWidth="2.2" />
    </svg>
  )
}

function KestrelMonogramSvg({ stroke = '#E5E7EB', className = 'w-16 h-16' }: { stroke?: string; className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <line x1="18" y1="12" x2="18" y2="68" stroke={stroke} strokeWidth="2.4" />
      <line x1="25" y1="12" x2="25" y2="68" stroke={stroke} strokeWidth="2.4" />
      <polyline points="56,12 31,40 56,68" stroke={stroke} strokeWidth="2.4" strokeLinejoin="miter" />
      <polyline points="64,12 39,40 64,68" stroke={stroke} strokeWidth="2.4" strokeLinejoin="miter" />
    </svg>
  )
}

export function ProjectVisualBoard({ boardId }: { boardId: GalleryBoardId }) {
  switch (boardId) {
    /* ══════════════════════════════════════════════════════════════════════
       HAVEN — IDENTITY & WEB BOARDS
    ══════════════════════════════════════════════════════════════════════ */
    case 'haven-logo-system':
      return (
        <div className="aspect-[4/3] w-full bg-[#F5F2EC] p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-[#7A7267]">
            <span>HAVEN · IDENTITY SPEC 01</span>
            <span>GEOMETRIC ROOF MARK</span>
          </div>

          <div className="grid grid-cols-12 gap-3 sm:gap-4 my-auto py-2">
            {/* Construction Blueprint Box */}
            <div className="col-span-7 rounded-xl bg-white border border-[#E2DDD4] p-4 sm:p-5 relative flex flex-col items-center justify-center shadow-sm">
              <div
                className="absolute inset-0 opacity-45 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #EBE6DD 1px, transparent 1px), linear-gradient(to bottom, #EBE6DD 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              />
              <div className="relative z-10 flex flex-col items-center gap-2.5">
                <div className="p-3 border border-dashed border-[#B7AA98]/70 rounded-lg relative">
                  <HavenLogoSvg className="w-12 h-12 sm:w-16 sm:h-16" stroke="#221F1D" />
                  <span className="absolute -top-2 -right-2 text-[8px] font-mono bg-[#221F1D] text-white px-1 rounded">
                    1:1
                  </span>
                </div>
                <span className="font-display text-lg sm:text-2xl tracking-[0.22em] font-semibold text-[#221F1D]">
                  HAVEN
                </span>
              </div>
            </div>

            {/* Light & Obsidian Applications */}
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex-1 rounded-xl bg-[#221F1D] text-[#EAE5DC] p-3 sm:p-4 flex flex-col items-center justify-center gap-1.5">
                <HavenLogoSvg className="w-8 h-8 sm:w-9 sm:h-9" stroke="#EAE5DC" />
                <span className="font-mono text-[9px] tracking-[0.26em]">HAVEN</span>
              </div>
              <div className="flex-1 rounded-xl bg-[#9C7D63] text-white p-3 sm:p-4 flex flex-col items-center justify-center gap-1.5">
                <HavenLogoSvg className="w-8 h-8 sm:w-9 sm:h-9" stroke="#FFFFFF" />
                <span className="font-mono text-[8px] tracking-[0.18em] uppercase opacity-90">Icon Only</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#7A7267] border-t border-[#E2DDD4] pt-2.5">
            <span>CLEARSPACE: 0.5× MARK WIDTH</span>
            <span>MIN DIGITAL: 24PX</span>
          </div>
        </div>
      )

    case 'haven-palette-type':
      return (
        <div className="aspect-[4/3] w-full bg-[#1C1A18] text-[#FAF8F5] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-[#A89F94]">
            <span>HAVEN · COLOR &amp; TYPE SYSTEM</span>
            <span>WARM ARCHITECTURAL</span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-2.5 my-2">
            {[
              { name: 'Limestone', hex: '#F5F2EC', text: '#221F1D' },
              { name: 'Warm Clay', hex: '#9C7D63', text: '#FFFFFF' },
              { name: 'Timber Slate', hex: '#4B453F', text: '#FFFFFF' },
              { name: 'Espresso', hex: '#221F1D', text: '#F5F2EC' },
            ].map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-lg p-2.5 sm:p-3 flex flex-col justify-between h-20 sm:h-24 border border-white/10"
                style={{ backgroundColor: swatch.hex, color: swatch.text }}
              >
                <span className="font-mono text-[8px] sm:text-[9px] font-bold tracking-wider">
                  {swatch.hex}
                </span>
                <span className="text-[10px] sm:text-xs font-medium leading-tight">{swatch.name}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#272421] border border-white/10 p-3.5 sm:p-4 space-y-2">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
              <span className="font-display text-base sm:text-xl font-semibold tracking-tight text-[#FAF8F5]">
                Residences shaped by light.
              </span>
              <span className="font-mono text-[8px] text-[#A89F94] hidden sm:inline">DISPLAY SERIF</span>
            </div>
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#C7BEB2]">
              <span>Architectural restraint paired with transparent pricing.</span>
              <span className="font-mono text-[8px] text-[#A89F94] hidden sm:inline">UI SANS</span>
            </div>
          </div>
        </div>
      )

    case 'haven-web-residence':
      return (
        <div className="aspect-[4/3] w-full bg-[#E9E4DC] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full rounded-xl bg-[#FAF8F5] border border-[#D8D2C8] shadow-xl flex flex-col overflow-hidden">
            {/* Browser Top Chrome */}
            <div className="bg-[#EFECE6] border-b border-[#DED8CE] px-3 py-1.5 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#D1C9BD]" />
                <span className="w-2 h-2 rounded-full bg-[#D1C9BD]" />
                <span className="w-2 h-2 rounded-full bg-[#D1C9BD]" />
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono text-[#6F685E] bg-white/80 px-3 py-0.5 rounded border border-[#E2DDD4]">
                havenliving.co/residences/ikoyi-courtyard
              </span>
              <span className="w-6" />
            </div>

            {/* Web Header */}
            <div className="px-4 sm:px-5 py-2.5 flex items-center justify-between border-b border-[#EDE8E0]">
              <div className="flex items-center gap-1.5">
                <HavenLogoSvg className="w-3.5 h-3.5" stroke="#221F1D" />
                <span className="font-display text-[10px] font-bold tracking-[0.18em] text-[#221F1D]">HAVEN</span>
              </div>
              <div className="flex items-center gap-3 text-[8px] sm:text-[9px] text-[#6F685E]">
                <span>Residences</span>
                <span>Philosophy</span>
                <span className="bg-[#221F1D] text-white px-2 py-0.5 rounded font-medium">Private Viewing</span>
              </div>
            </div>

            {/* Web Residence Body */}
            <div className="flex-1 p-4 sm:p-5 grid grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="col-span-6 space-y-2">
                <span className="font-mono text-[8px] tracking-widest uppercase text-[#9C7D63] block">
                  COLLECTION 04 · IKOYI
                </span>
                <h4 className="font-display text-sm sm:text-lg font-bold text-[#221F1D] leading-tight">
                  The Courtyard Concrete Villa
                </h4>
                <p className="text-[9px] sm:text-[10px] text-[#5F5951] leading-relaxed">
                  Open travertine living spaces, double-height glass atrium, and sunlit lap terrace.
                </p>
                <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-[#EAE4DA]">
                  <div>
                    <div className="text-[10px] font-bold text-[#221F1D]">4 Beds</div>
                    <div className="text-[7px] text-[#7A7267]">En-suite</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-[#221F1D]">640 m²</div>
                    <div className="text-[7px] text-[#7A7267]">Footprint</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-[#221F1D]">Verified</div>
                    <div className="text-[7px] text-[#7A7267]">Title Deed</div>
                  </div>
                </div>
              </div>
              <div className="col-span-6 h-full rounded-lg overflow-hidden border border-[#DED8CE] relative bg-[#D8D3C8]">
                <svg viewBox="0 0 200 150" className="w-full h-full object-cover" aria-hidden="true">
                  <rect width="200" height="150" fill="#DDD7CC" />
                  <rect x="0" y="95" width="200" height="55" fill="#B6C0C4" />
                  <polygon points="24,95 24,42 156,42 178,95" fill="#F3F0EA" />
                  <rect x="44" y="54" width="52" height="36" fill="#2A3035" />
                  <rect x="108" y="54" width="38" height="36" fill="#3B4248" />
                  <rect x="20" y="34" width="144" height="10" fill="#CEC7BA" />
                  <line x1="70" y1="54" x2="70" y2="90" stroke="#7A7267" strokeWidth="1.2" />
                </svg>
                <div className="absolute bottom-2 left-2 bg-white/95 px-2 py-1 rounded text-[8px] font-mono font-semibold text-[#221F1D] shadow-sm">
                  FLOORPLAN · ELEVATION
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'haven-mobile-screens':
      return (
        <div className="aspect-[4/3] w-full bg-[#24211E] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-[#B8AFA4]">
            <span>HAVEN · MOBILE PLATFORM SCREENS</span>
            <span>3-STEP BUYER FLOW</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 my-auto py-1">
            {[
              {
                step: '01',
                title: 'Explore',
                sub: 'Curated Residences',
                card: 'Limestone Terrace · Ikoyi',
                cta: 'Filter Homes',
                accent: false,
              },
              {
                step: '02',
                title: 'Inspect Specs',
                sub: 'Floorplans & Dossier',
                card: 'Verified Title · 580 m²',
                cta: 'Download Pack',
                accent: false,
              },
              {
                step: '03',
                title: 'Book Viewing',
                sub: 'Private Architecture Tour',
                card: 'Thu 14 · 10:30 AM Confirmed',
                cta: 'Calendar Added',
                accent: true,
              },
            ].map((scr) => (
              <div
                key={scr.step}
                className="rounded-xl bg-[#FAF8F5] border-2 border-[#3C3732] p-2.5 sm:p-3 flex flex-col justify-between aspect-[9/14] shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <HavenLogoSvg className="w-3 h-3" stroke="#221F1D" />
                    <span className="font-mono text-[7px] text-[#7A7267]">{scr.step}</span>
                  </div>
                  <div className="font-display text-[10px] sm:text-xs font-bold text-[#221F1D] leading-tight">
                    {scr.title}
                  </div>
                  <div className="text-[7px] sm:text-[8px] text-[#6F685E] mt-0.5">{scr.sub}</div>
                </div>

                <div className="rounded-lg bg-[#EFECE5] border border-[#DDD7CD] p-2 my-1">
                  <div className="h-6 sm:h-8 rounded bg-[#D7D0C4] mb-1.5" />
                  <div className="text-[7px] sm:text-[8px] font-semibold text-[#221F1D] leading-tight">
                    {scr.card}
                  </div>
                </div>

                <div
                  className={`rounded-md py-1 text-center text-[7px] sm:text-[8px] font-semibold ${
                    scr.accent ? 'bg-[#1D6F72] text-white' : 'bg-[#221F1D] text-white'
                  }`}
                >
                  {scr.cta}
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    /* ══════════════════════════════════════════════════════════════════════
       KLINARA — RESPONSIVE HEALTHCARE PLATFORM SCREENS
    ══════════════════════════════════════════════════════════════════════ */
    case 'klinara-responsive-pair':
      return (
        <div className="aspect-[4/3] w-full bg-[#EDF4F4] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-[#4C6E70]">
            <span>KLINARA · RESPONSIVE BREAKPOINTS</span>
            <span>DESKTOP + TABLET + MOBILE</span>
          </div>

          <div className="flex items-end justify-center gap-3 sm:gap-4 my-auto">
            {/* Desktop Window */}
            <div className="w-[68%] rounded-xl bg-white border border-[#C9DEDE] shadow-lg overflow-hidden">
              <div className="bg-[#F4FAFA] border-b border-[#DFECEC] px-2.5 py-1.5 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <KlinaraCrossSvg className="w-3 h-3" />
                  <span className="font-display text-[8px] font-bold tracking-wider text-[#132A2C]">KLINARA</span>
                </div>
                <span className="bg-[#1D6F72] text-white text-[7px] px-1.5 py-0.5 rounded-full">Sign in</span>
              </div>
              <div className="p-3 sm:p-4 grid grid-cols-12 gap-2.5 items-center">
                <div className="col-span-7 space-y-1.5">
                  <div className="font-display text-xs sm:text-sm font-bold text-[#132A2C] leading-tight">
                    Care designed around patients.
                  </div>
                  <p className="text-[7px] sm:text-[8px] text-[#4E696B] leading-snug">
                    Modern healthcare, personalized and reassuring. Connect today.
                  </p>
                  <span className="inline-block bg-[#1D6F72] text-white text-[7px] font-semibold px-2 py-1 rounded-full">
                    Book Consultation
                  </span>
                </div>
                <div className="col-span-5 aspect-square rounded-lg bg-[#DCEBEB] flex items-center justify-center">
                  <KlinaraCrossSvg className="w-7 h-7" />
                </div>
              </div>
            </div>

            {/* Mobile Frame */}
            <div className="w-[26%] rounded-xl bg-white border-2 border-[#1B2B2C] shadow-xl p-2 flex flex-col justify-between aspect-[9/16]">
              <div>
                <div className="flex items-center gap-1 mb-1.5">
                  <KlinaraCrossSvg className="w-2.5 h-2.5" />
                  <span className="font-display text-[7px] font-bold text-[#132A2C]">KLINARA</span>
                </div>
                <div className="font-display text-[8px] sm:text-[9px] font-bold text-[#132A2C] leading-tight">
                  Care designed around patients.
                </div>
              </div>
              <div className="rounded bg-[#DCEBEB] aspect-[4/3] my-1 flex items-center justify-center">
                <KlinaraCrossSvg className="w-4 h-4" />
              </div>
              <div className="bg-[#1D6F72] text-white text-[6.5px] font-semibold text-center py-1 rounded-full">
                Book Visit
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-[#4C6E70] border-t border-[#D3E3E3] pt-2">
            <span>AAA ACCESSIBLE CONTRAST · 16PX+ BASE TYPE</span>
            <span>PALETTE #1D6F72 / #F5FAFA</span>
          </div>
        </div>
      )

    case 'klinara-booking-screen':
      return (
        <div className="aspect-[4/3] w-full bg-[#142324] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full rounded-xl bg-[#F7FBFB] border border-[#CDE0E0] shadow-2xl flex flex-col overflow-hidden">
            <div className="bg-white border-b border-[#E1EDED] px-3.5 py-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <KlinaraCrossSvg className="w-3.5 h-3.5" />
                <span className="font-display text-[10px] font-bold tracking-wider text-[#132A2C]">KLINARA CARE</span>
              </div>
              <span className="font-mono text-[8px] text-[#1D6F72] font-bold">STEP 02 · CLINICIAN &amp; SLOT</span>
            </div>

            <div className="flex-1 p-3.5 sm:p-4 grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-7 bg-white rounded-lg border border-[#DFECEC] p-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] sm:text-xs font-bold text-[#132A2C]">Dr. Amara Okafor, MD</span>
                    <span className="text-[7.5px] font-mono text-[#1D6F72] bg-[#EAF4F4] px-1.5 py-0.5 rounded font-semibold">
                      Available Today
                    </span>
                  </div>
                  <p className="text-[8px] text-[#4E696B] mb-2.5">
                    Family Medicine &amp; Preventive Diagnostics · 11 yrs experience
                  </p>
                </div>

                <div>
                  <div className="text-[8px] font-mono uppercase text-[#607D7F] mb-1.5">Select Time Slot</div>
                  <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono font-semibold text-center">
                    <span className="py-1 rounded border border-[#CBE0E0] text-[#132A2C]">09:30</span>
                    <span className="py-1 rounded bg-[#1D6F72] text-white">11:15</span>
                    <span className="py-1 rounded border border-[#CBE0E0] text-[#132A2C]">14:00</span>
                  </div>
                </div>
              </div>

              <div className="col-span-5 bg-[#0F2628] text-white rounded-lg p-3 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[7.5px] text-[#7AD3D6] uppercase block mb-1">
                    INSTANT SUMMARY
                  </span>
                  <div className="text-[10px] sm:text-xs font-bold leading-snug">25-Min Video Consult</div>
                  <div className="text-[8px] text-white/75 mt-1">Today · 11:15 AM</div>
                </div>
                <div className="bg-[#1D6F72] text-white text-center py-1.5 rounded-lg text-[8px] font-semibold">
                  Confirm Appointment →
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'klinara-mobile-triage':
      return (
        <div className="aspect-[4/3] w-full bg-[#DCE9EA] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-[#355A5C]">
            <span>KLINARA · MOBILE CARE FLOW</span>
            <span>ZERO-FRICTION UX</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 my-auto py-1">
            {[
              {
                num: '01',
                heading: 'How can we help?',
                pills: ['Primary Care', 'Pediatrics', 'Cardiology'],
                btn: 'Continue',
              },
              {
                num: '02',
                heading: 'Matched Specialist',
                pills: ['Dr. K. Mensah', '4.9 Patient Score', 'Today 2:30 PM'],
                btn: 'Book Visit',
              },
              {
                num: '03',
                heading: 'Visit Confirmed',
                pills: ['Secure Video Link', 'Calendar Invites', 'Intake Ready'],
                btn: 'Join Waiting Room',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-xl bg-white border-2 border-[#182B2D] p-2.5 sm:p-3 flex flex-col justify-between aspect-[9/14] shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <KlinaraCrossSvg className="w-3 h-3" />
                    <span className="font-mono text-[7px] text-[#5F7B7D]">{step.num}</span>
                  </div>
                  <div className="font-display text-[9px] sm:text-[11px] font-bold text-[#132A2C] leading-tight mb-2">
                    {step.heading}
                  </div>
                  <div className="space-y-1">
                    {step.pills.map((line) => (
                      <div
                        key={line}
                        className="rounded bg-[#F2F8F8] border border-[#DCEBEB] px-1.5 py-1 text-[7px] text-[#284749] font-medium truncate"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1D6F72] text-white text-[7px] sm:text-[7.5px] font-semibold text-center py-1 rounded-md">
                  {step.btn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    /* ══════════════════════════════════════════════════════════════════════
       KESTREL ATELIER — IDENTITY, MONOGRAM & MONOGRAPH BOARDS
    ══════════════════════════════════════════════════════════════════════ */
    case 'kestrel-monogram-grid':
      return (
        <div className="aspect-[4/3] w-full bg-[#111316] text-white p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-[#8E96A3]">
            <span>KESTREL ATELIER · MONOGRAM SPEC</span>
            <span>45° ARCHITECTURAL MITER</span>
          </div>

          <div className="grid grid-cols-12 gap-3 sm:gap-4 my-auto py-2">
            <div className="col-span-7 rounded-xl bg-[#181B20] border border-white/10 p-4 flex flex-col items-center justify-center relative">
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />
              <KestrelMonogramSvg className="w-16 h-16 sm:w-20 sm:h-20 relative z-10" stroke="#E5E7EB" />
              <span className="font-mono text-[9px] tracking-[0.28em] text-[#D1D5DB] mt-2 relative z-10">
                KESTREL ATELIER
              </span>
            </div>

            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex-1 rounded-xl bg-[#F4F2EE] text-[#111316] p-3 flex flex-col items-center justify-center">
                <KestrelMonogramSvg className="w-9 h-9" stroke="#111316" />
                <span className="font-mono text-[8px] tracking-[0.22em] mt-1">INVERSE</span>
              </div>
              <div className="flex-1 rounded-xl bg-[#1F2329] border border-white/15 p-3 flex items-center justify-center gap-2">
                <KestrelMonogramSvg className="w-7 h-7" stroke="#CBD5E1" />
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#CBD5E1]">KESTREL</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8.5px] font-mono text-[#8E96A3] border-t border-white/10 pt-2.5">
            <span>STROKE WEIGHT: 2.4PT HAIRLINE</span>
            <span>FOIL DEBOSS SPECIFICATION</span>
          </div>
        </div>
      )

    case 'kestrel-stationery-placement':
      return (
        <div className="aspect-[4/3] w-full bg-[#DAD6CE] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-[#5B5852]">
            <span>KESTREL · STATIONERY PLACEMENT</span>
            <span>SILVER FOIL / BLACK COTTON</span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto">
            {/* Business Card Front/Back */}
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="rounded-lg bg-[#141619] text-[#E5E7EB] p-3.5 aspect-[1.75/1] flex items-center justify-center shadow-lg border border-white/10">
                <KestrelMonogramSvg className="w-9 h-9" stroke="#E5E7EB" />
              </div>
              <div className="rounded-lg bg-[#141619] text-[#E5E7EB] p-3 aspect-[1.75/1] flex flex-col justify-between shadow-lg border border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.2em]">KESTREL ATELIER</span>
                  <KestrelMonogramSvg className="w-3.5 h-3.5" stroke="#9CA3AF" />
                </div>
                <div className="text-[7.5px] font-mono text-[#9CA3AF] leading-tight">
                  <div>PRINCIPAL ARCHITECTURE</div>
                  <div>LAGOS · LONDON</div>
                </div>
              </div>
            </div>

            {/* Letterhead & Proposal Stamp */}
            <div className="col-span-7 rounded-lg bg-[#FAF8F4] border border-[#C6C1B7] p-4 flex flex-col justify-between shadow-md">
              <div className="flex items-start justify-between border-b border-[#E5E1D8] pb-2.5">
                <div className="flex items-center gap-2">
                  <KestrelMonogramSvg className="w-6 h-6" stroke="#141619" />
                  <div>
                    <div className="font-mono text-[8.5px] font-bold tracking-[0.2em] text-[#141619]">KESTREL ATELIER</div>
                    <div className="text-[7px] text-[#6B6760]">ARCHITECTURE &amp; INTERIORS</div>
                  </div>
                </div>
                <span className="font-mono text-[7px] text-[#6B6760]">REF. KA-042</span>
              </div>

              <div className="space-y-1.5 my-auto py-2">
                <div className="h-1.5 w-3/4 bg-[#E5E1D8] rounded" />
                <div className="h-1.5 w-full bg-[#EDE9E2] rounded" />
                <div className="h-1.5 w-5/6 bg-[#EDE9E2] rounded" />
              </div>

              <div className="border-t border-[#E5E1D8] pt-2 flex justify-between font-mono text-[7px] text-[#6B6760]">
                <span>850 GSM MATTE BLACK + BOND LETTERHEAD</span>
                <span>BLIND DEBOSS</span>
              </div>
            </div>
          </div>
        </div>
      )

    case 'kestrel-material-spec':
      return (
        <div className="aspect-[4/3] w-full bg-[#1C1F24] text-white p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-[#94A0B0]">
            <span>KESTREL · INK &amp; PAPER PALETTE</span>
            <span>TACTILE MATERIALS</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 my-2">
            {[
              { name: 'Obsidian Cotton', code: '850gsm · #111316', bg: '#111316', fg: '#F3F4F6' },
              { name: 'Brushed Silver', code: 'Foil Stamp · #D5D9DF', bg: '#D5D9DF', fg: '#111316' },
              { name: 'Warm Travertine', code: 'Cover Linen · #E7E3DC', bg: '#E7E3DC', fg: '#1C1F24' },
            ].map((m) => (
              <div
                key={m.name}
                className="rounded-xl p-3 flex flex-col justify-between h-24 sm:h-28 border border-white/15"
                style={{ backgroundColor: m.bg, color: m.fg }}
              >
                <span className="font-mono text-[7.5px] sm:text-[8px] tracking-wider uppercase">{m.code}</span>
                <span className="font-display text-xs sm:text-sm font-semibold">{m.name}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#13161A] border border-white/10 p-3.5 sm:p-4 flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-sm sm:text-lg font-medium text-white tracking-tight">
                Spatial permanence in concrete &amp; light.
              </div>
              <div className="font-mono text-[8px] text-[#94A0B0] mt-1">
                EDITORIAL DISPLAY · SPACE MONO COORDINATE SPEC
              </div>
            </div>
            <KestrelMonogramSvg className="w-8 h-8 shrink-0" stroke="#D5D9DF" />
          </div>
        </div>
      )

    case 'kestrel-monograph-spread':
      return (
        <div className="aspect-[4/3] w-full bg-[#2B2F36] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full rounded-lg bg-[#F5F3EE] shadow-2xl grid grid-cols-2 border border-[#D4CFC5] overflow-hidden">
            {/* Left Page */}
            <div className="p-4 sm:p-5 border-r border-[#DCD7CE] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-mono text-[#6E6A63]">
                <span>KESTREL MONOGRAPH</span>
                <span>014</span>
              </div>
              <div className="space-y-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#6E6A63] block">
                  PLATE 04 · RESIDENCE
                </span>
                <h4 className="font-display text-sm sm:text-lg font-bold text-[#15181C] leading-tight">
                  Pacific Cliff Pavilion
                </h4>
                <p className="text-[8px] sm:text-[9px] text-[#55524C] leading-relaxed">
                  Cantilevered limestone planes framing open horizon water views through recessed triple glazing.
                </p>
              </div>
              <div className="font-mono text-[7.5px] text-[#6E6A63] border-t border-[#DCD7CE] pt-2">
                FLOOR AREA 780 M² · ELEVATION NORTH
              </div>
            </div>

            {/* Right Page — Elevation Line Plate */}
            <div className="bg-[#181B20] p-4 flex flex-col justify-between">
              <div className="text-[7.5px] font-mono text-[#8E96A3] text-right">SCALE 1:100</div>
              <svg viewBox="0 0 180 110" className="w-full my-auto" aria-hidden="true">
                <line x1="10" y1="88" x2="170" y2="88" stroke="#4B5563" strokeWidth="1" />
                <rect x="28" y="34" width="124" height="54" stroke="#E5E7EB" strokeWidth="1.4" fill="none" />
                <line x1="20" y1="34" x2="160" y2="34" stroke="#E5E7EB" strokeWidth="2.2" />
                <line x1="68" y1="34" x2="68" y2="88" stroke="#9CA3AF" strokeWidth="1" />
                <line x1="114" y1="34" x2="114" y2="88" stroke="#9CA3AF" strokeWidth="1" />
              </svg>
              <div className="flex items-center justify-between text-[7.5px] font-mono text-[#9CA3AF]">
                <span>SECTION A—A</span>
                <span>015</span>
              </div>
            </div>
          </div>
        </div>
      )

    /* ══════════════════════════════════════════════════════════════════════
       CADENCE — WEBSITE, PRODUCT UI & MOBILE APP BOARDS
    ══════════════════════════════════════════════════════════════════════ */
    case 'cadence-desktop-app':
      return (
        <div className="aspect-[4/3] w-full bg-[#090D14] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full rounded-xl bg-[#0F131A] border border-white/15 shadow-2xl flex flex-col overflow-hidden text-white">
            {/* App Top Bar */}
            <div className="bg-[#141923] border-b border-white/10 px-3 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#1557FF]" />
                <span className="font-display text-[10px] font-bold">Cadence Workspace</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-mono text-white/60">SPRINT Q2</span>
                <span className="bg-[#1557FF] text-white text-[8px] px-2 py-0.5 rounded font-semibold">+ New Update</span>
              </div>
            </div>

            {/* App Body Grid */}
            <div className="flex-1 grid grid-cols-12 overflow-hidden">
              {/* Left Channels */}
              <div className="col-span-3 border-r border-white/10 p-2.5 space-y-1.5 bg-[#0C1017]">
                {['Design Review', 'Client Thread', 'Shipping Log', 'Roadmap'].map((ch, idx) => (
                  <div
                    key={ch}
                    className={`px-2 py-1 rounded text-[8px] font-medium truncate ${
                      idx === 1 ? 'bg-[#1557FF] text-white' : 'text-white/65'
                    }`}
                  >
                    # {ch}
                  </div>
                ))}
              </div>

              {/* Center Thread */}
              <div className="col-span-5 border-r border-white/10 p-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="bg-[#1A212E] rounded-lg p-2 text-[8px] text-white/85">
                    Updated responsive tokens pushed for milestone 3.
                  </div>
                  <div className="bg-[#1557FF] rounded-lg p-2 text-[8px] text-white ml-4">
                    Verified across iOS &amp; Desktop — approved for ship.
                  </div>
                </div>
                <div className="bg-[#161B25] border border-white/10 rounded px-2 py-1.5 text-[7.5px] text-white/45">
                  Reply to client thread...
                </div>
              </div>

              {/* Right Telemetry Chart */}
              <div className="col-span-4 p-3 flex flex-col justify-between bg-[#0C1017]">
                <div>
                  <span className="font-mono text-[7.5px] text-[#5C8FFF] uppercase block mb-1">
                    VELOCITY TRACKER
                  </span>
                  <div className="text-xs sm:text-sm font-bold tabular-nums">18 / 20 Tasks</div>
                </div>
                <svg viewBox="0 0 120 48" className="w-full" aria-hidden="true">
                  <polyline
                    points="4,40 28,32 52,36 78,18 114,8"
                    fill="none"
                    stroke="#1557FF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-[7.5px] font-mono text-white/55">ON SCHEDULE · SYNCED</div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'cadence-marketing-site':
      return (
        <div className="aspect-[4/3] w-full bg-[#DCE4EE] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full rounded-xl bg-[#0D1117] border border-[#2B3442] shadow-2xl flex flex-col overflow-hidden text-white">
            {/* Browser Bar */}
            <div className="bg-[#151B24] px-3 py-1.5 flex items-center justify-between border-b border-white/10">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-white/25" />
                <span className="w-2 h-2 rounded-full bg-white/25" />
                <span className="w-2 h-2 rounded-full bg-white/25" />
              </div>
              <span className="text-[8px] font-mono text-white/60">cadencework.io</span>
              <span className="w-6" />
            </div>

            <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/10">
              <span className="font-display text-[10px] font-bold">Cadence</span>
              <div className="flex items-center gap-3 text-[8px] text-white/70">
                <span>Product</span>
                <span>Changelog</span>
                <span className="bg-[#1557FF] text-white px-2 py-0.5 rounded font-semibold">Start Trial</span>
              </div>
            </div>

            <div className="flex-1 p-4 sm:p-5 grid grid-cols-12 gap-3 items-center">
              <div className="col-span-7 space-y-2">
                <span className="font-mono text-[8px] uppercase tracking-widest text-[#5C8FFF]">
                  PUBLIC PRODUCT WEBSITE
                </span>
                <h4 className="font-display text-sm sm:text-lg font-bold leading-tight">
                  Calm workspace execution for shipping teams.
                </h4>
                <p className="text-[8px] sm:text-[9px] text-white/70 leading-relaxed">
                  Unite async updates, client threads, and release schedules inside one fast platform.
                </p>
                <div className="flex gap-2 pt-1">
                  <span className="bg-[#1557FF] text-white text-[8px] px-2.5 py-1 rounded font-semibold">
                    Try Free →
                  </span>
                  <span className="border border-white/20 text-white text-[8px] px-2.5 py-1 rounded">
                    Live Demo
                  </span>
                </div>
              </div>
              <div className="col-span-5 h-full rounded-lg bg-[#161E2B] border border-white/10 p-2.5 flex flex-col justify-between">
                <div className="h-2 w-12 bg-[#1557FF] rounded" />
                <div className="space-y-1.5">
                  <div className="h-4 rounded bg-white/10" />
                  <div className="h-4 rounded bg-[#1557FF]/35 border border-[#1557FF]/60" />
                  <div className="h-4 rounded bg-white/10" />
                </div>
                <div className="text-[7px] font-mono text-white/50">REAL-TIME SYNC</div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'cadence-mobile-screens':
      return (
        <div className="aspect-[4/3] w-full bg-[#12161E] text-white p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-[#7A879C]">
            <span>CADENCE · MOBILE COMPANION UI</span>
            <span>IOS &amp; WEB SYNC</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 my-auto py-1">
            {[
              { title: 'Threads', rows: ['Homepage Launch', 'API Security Pass', 'Client Feedback'], badge: '3 New' },
              { title: 'Milestones', rows: ['Design System', 'Web Staging', 'QA Sign-off'], badge: '90%' },
              { title: 'Approvals', rows: ['Brand Kit Approved', 'Home Hero Live', 'Sprint Complete'], badge: 'Done' },
            ].map((view) => (
              <div
                key={view.title}
                className="rounded-xl bg-[#0B0E14] border-2 border-[#273142] p-2.5 sm:p-3 flex flex-col justify-between aspect-[9/14] shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display text-[9px] sm:text-[10px] font-bold">{view.title}</span>
                    <span className="text-[6.5px] font-mono bg-[#1557FF] text-white px-1.5 py-0.5 rounded">
                      {view.badge}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {view.rows.map((r, idx) => (
                      <div
                        key={r}
                        className={`rounded p-1.5 text-[7px] border ${
                          idx === 0
                            ? 'bg-[#1557FF]/20 border-[#1557FF]/50 text-white'
                            : 'bg-[#151B25] border-white/10 text-white/75'
                        }`}
                      >
                        {r}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1557FF] text-white text-[7px] font-semibold text-center py-1 rounded">
                  Open Thread
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'cadence-ui-system':
      return (
        <div className="aspect-[4/3] w-full bg-[#0C1016] text-white p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-[#7A879C]">
            <span>CADENCE · UI TOKEN ARCHITECTURE</span>
            <span>DARK SLATE &amp; COBALT</span>
          </div>

          <div className="grid grid-cols-12 gap-2.5 sm:gap-3 my-auto">
            <div className="col-span-6 space-y-2">
              <div className="rounded-lg bg-[#0F131A] border border-white/10 p-2.5 sm:p-3 flex justify-between items-center gap-1">
                <span className="text-[10px] xl:text-xs font-medium truncate">Canvas Surface</span>
                <span className="font-mono text-[8px] xl:text-[9px] text-white/60 shrink-0">#0F131A</span>
              </div>
              <div className="rounded-lg bg-[#1557FF] p-2.5 sm:p-3 flex justify-between items-center gap-1">
                <span className="text-[10px] xl:text-xs font-semibold truncate">Primary Action</span>
                <span className="font-mono text-[8px] xl:text-[9px] text-white/90 shrink-0">#1557FF</span>
              </div>
              <div className="rounded-lg bg-[#1B222F] border border-white/10 p-2.5 sm:p-3 flex justify-between items-center gap-1">
                <span className="text-[10px] xl:text-xs font-medium truncate">Elevated Card</span>
                <span className="font-mono text-[8px] xl:text-[9px] text-white/60 shrink-0">#1B222F</span>
              </div>
            </div>

            <div className="col-span-6 rounded-xl bg-[#131822] border border-white/10 p-3.5 flex flex-col justify-between">
              <span className="font-mono text-[8px] text-[#5C8FFF] uppercase">COMPONENT PATTERNS</span>
              <div className="space-y-2 my-auto">
                <div className="flex items-center gap-2">
                  <span className="bg-[#1557FF] text-white text-[8px] font-semibold px-2.5 py-1 rounded-md">
                    Approve Build
                  </span>
                  <span className="border border-white/20 text-white/80 text-[8px] px-2.5 py-1 rounded-md">
                    Inspect
                  </span>
                </div>
                <div className="rounded bg-[#0B0E14] border border-white/10 p-2 text-[8px] text-white/80">
                  ⌘K · Switch Workspace
                </div>
              </div>
              <span className="font-mono text-[7.5px] text-white/50">INTER + SPACE MONO TOKENS</span>
            </div>
          </div>
        </div>
      )
  }
}
