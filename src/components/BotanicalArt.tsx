import React from 'react';

export function BotanicalHeroPlate() {
  return (
    <div className="relative w-full h-full min-h-[340px] lg:min-h-[460px] bg-surface border border-border rounded-xl p-8 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-xs text-ink-muted">
        <span>Field Reference Plate</span>
        <span className="font-mono tabular-nums">No. 01 · IPM &amp; PHI</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        <svg
          viewBox="0 0 360 280"
          className="w-full max-w-[340px] h-auto text-forest"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Botanical illustration of healthy paddy panicle and neem branch with horizon guide lines"
        >
          {/* Subtle architectural measurement grid */}
          <line x1="20" y1="230" x2="340" y2="230" stroke="#D9DFD6" strokeWidth="1" />
          <line x1="180" y1="20" x2="180" y2="255" stroke="#EEF1EC" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="180" cy="140" r="96" stroke="#E2E8DF" strokeWidth="1" />
          <circle cx="180" cy="140" r="64" stroke="#E8F0EA" strokeWidth="1" />

          {/* Main paddy stalk */}
          <path
            d="M148 230 C148 165, 165 100, 194 44"
            stroke="#1A4D2E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M148 230 C138 175, 118 135, 86 96"
            stroke="#3E6E4E"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M148 230 C168 188, 212 162, 260 156"
            stroke="#5D8468"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Paddy grain nodes along graceful arc */}
          <g fill="#E8F0EA" stroke="#1A4D2E" strokeWidth="1.2">
            <ellipse cx="196" cy="54" rx="5.5" ry="11" transform="rotate(-18 196 54)" />
            <ellipse cx="182" cy="70" rx="5.5" ry="11" transform="rotate(-38 182 70)" />
            <ellipse cx="204" cy="74" rx="5.5" ry="11" transform="rotate(24 204 74)" />
            <ellipse cx="172" cy="92" rx="5.5" ry="11" transform="rotate(-46 172 92)" />
            <ellipse cx="198" cy="98" rx="5.5" ry="11" transform="rotate(32 198 98)" />
            <ellipse cx="164" cy="116" rx="5.5" ry="11" transform="rotate(-52 164 116)" />
            <ellipse cx="190" cy="122" rx="5.5" ry="11" transform="rotate(38 190 122)" />
          </g>

          {/* Left arching neem sprig */}
          <g stroke="#1A4D2E" strokeWidth="1.2" fill="#F7F8F5">
            <path d="M98 111 C74 106, 62 94, 58 80 C74 84, 88 94, 98 111 Z" />
            <path d="M112 128 C84 128, 70 118, 62 104 C80 104, 96 112, 112 128 Z" />
            <path d="M126 149 C98 153, 82 146, 72 132 C92 129, 109 135, 126 149 Z" />
            <path d="M104 114 C106 89, 118 76, 134 70 C128 89, 118 103, 104 114 Z" />
          </g>

          {/* Right protective harvest leaf */}
          <g stroke="#9A5B13" strokeWidth="1.2" fill="#F9F0E3">
            <path d="M214 166 C230 146, 252 138, 278 138 C264 156, 240 166, 214 166 Z" />
            <path d="M214 166 C234 176, 254 186, 274 192 C264 174, 242 166, 214 166 Z" />
          </g>

          {/* Soil root horizon dots */}
          <line x1="90" y1="242" x2="270" y2="242" stroke="#D9DFD6" strokeWidth="1" />
          <line x1="125" y1="252" x2="235" y2="252" stroke="#E5EAE2" strokeWidth="1" />
          <path d="M148 230 C138 242, 132 254, 122 260" stroke="#7B867C" strokeWidth="1" strokeLinecap="round" />
          <path d="M148 230 C152 245, 150 256, 146 264" stroke="#7B867C" strokeWidth="1" strokeLinecap="round" />
          <path d="M148 230 C162 242, 170 252, 180 260" stroke="#7B867C" strokeWidth="1" strokeLinecap="round" />

          {/* Clean figure callout ticks */}
          <text x="234" y="88" fill="#5F6A61" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Bio-Control First
          </text>
          <text x="34" y="182" fill="#5F6A61" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Neem Extract
          </text>
          <text x="238" y="214" fill="#9A5B13" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            PHI Window
          </text>
        </svg>
      </div>

      <div className="pt-5 border-t border-border grid grid-cols-3 gap-4 text-xs">
        <div>
          <p className="text-ink-muted">Guidance Source</p>
          <p className="font-medium text-ink mt-0.5">ICAR &amp; KVK</p>
        </div>
        <div>
          <p className="text-ink-muted">Decision Order</p>
          <p className="font-medium text-ink mt-0.5">Organic First</p>
        </div>
        <div>
          <p className="text-ink-muted">Safety Focus</p>
          <p className="font-medium text-ink mt-0.5">Dose &amp; PHI</p>
        </div>
      </div>
    </div>
  );
}

interface IPMPyramidProps {
  activeTier: number;
  onSelectTier: (tier: number) => void;
}

const TIERS = [
  {
    id: 3,
    label: 'Chemical (Last Resort)',
    short: 'Targeted, ETL only',
    fill: '#F9EBE9',
    stroke: '#9E2F26',
    text: '#7A231B',
  },
  {
    id: 2,
    label: 'Biological Controls',
    short: 'Neem, Bt, Trichoderma, NPV',
    fill: '#F9F0E3',
    stroke: '#9A5B13',
    text: '#76450D',
  },
  {
    id: 1,
    label: 'Mechanical & Physical',
    short: 'Traps, hand-picking, barriers',
    fill: '#E8F0EA',
    stroke: '#2E6A44',
    text: '#1A4D2E',
  },
  {
    id: 0,
    label: 'Cultural Prevention',
    short: 'Crop rotation, compost, resistant seeds',
    fill: '#1A4D2E',
    stroke: '#1A4D2E',
    text: '#FFFFFF',
  },
];

export function IPMPyramidInteractive({ activeTier, onSelectTier }: IPMPyramidProps) {
  return (
    <div className="w-full space-y-2.5">
      {TIERS.map((tier, idx) => {
        const isActive = activeTier === tier.id;
        const widths = ['w-[58%]', 'w-[72%]', 'w-[86%]', 'w-full'];
        return (
          <button
            key={tier.id}
            type="button"
            onClick={() => onSelectTier(tier.id)}
            aria-pressed={isActive}
            className={`mx-auto block ${widths[idx]} rounded-lg border px-4 py-3.5 text-center transition-transform duration-150 cursor-pointer ${
              isActive ? 'scale-[1.02] ring-2 ring-forest/30' : 'hover:scale-[1.01]'
            }`}
            style={{
              backgroundColor: tier.fill,
              borderColor: tier.stroke,
              color: tier.text,
            }}
          >
            <p className="text-sm font-semibold leading-snug whitespace-nowrap truncate">
              {tier.label}
            </p>
            <p className="text-xs opacity-90 mt-0.5 truncate">{tier.short}</p>
          </button>
        );
      })}
      <p className="text-xs text-ink-muted text-center pt-2">
        Select any tier to inspect its role in reducing chemical pesticide use.
      </p>
    </div>
  );
}
