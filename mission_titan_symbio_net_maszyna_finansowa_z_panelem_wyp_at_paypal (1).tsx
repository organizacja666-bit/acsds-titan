import React, { useState, useEffect, useRef, useMemo } from 'react';

// ============================================================================
// KOMPONENT ERROR BOUNDARY — BEZPIECZNE OBSŁUŻENIE BŁĘDÓW RENDEROWANIA
// ============================================================================
class MissionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error && error.message ? String(error.message) : 'Nieoczekiwany błąd renderowania.'
    };
  }

  componentDidCatch(error, info) {
    console.error('MissionTitan ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-stone-950 text-amber-50 flex items-center justify-center p-6">
          <div className="max-w-lg w-full p-6 rounded-3xl bg-stone-900 border border-rose-500/50 space-y-4">
            <div className="text-xs font-mono text-rose-400 uppercase font-bold">
              MISSION TITAN • SAFE RECOVERY BOUNDARY
            </div>
            <h2 className="text-xl font-black text-white">Przechwycono błąd komponentu</h2>
            <p className="text-xs font-mono text-stone-300 bg-stone-950 p-3 rounded-xl border border-stone-800 break-all">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs cursor-pointer"
            >
              Przywróć widok aplikacji
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// BEZPIECZNE IKONY SVG INLINE (ZERO ZALEŻNOŚCI ZEWNĘTRZNYCH W PODGLĄDZIE UMD)
// ============================================================================
const SvgIcon = ({ name, className = 'w-4 h-4' }) => {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true'
  };

  switch (name) {
    case 'wallet':
      return (
        <svg {...props}>
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
          <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        </svg>
      );
    case 'coins':
      return (
        <svg {...props}>
          <circle cx="8" cy="8" r="6" />
          <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
          <path d="M7 6h1v4" />
          <path d="m16.71 13.88.7.71-2.82 2.82" />
        </svg>
      );
    case 'server':
      return (
        <svg {...props}>
          <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
          <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
          <line x1="6" x2="6.01" y1="6" y2="6" />
          <line x1="6" x2="6.01" y1="18" y2="18" />
        </svg>
      );
    case 'wand':
      return (
        <svg {...props}>
          <path d="m15 4-1 1 5 5 1-1a2.12 2.12 0 0 0-3-3Z" />
          <path d="m14 5-9.5 9.5L4 19l4.5-.5L18 9" />
          <path d="M5 3v4" />
          <path d="M3 5h4" />
          <path d="M19 15v4" />
          <path d="M17 17h4" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...props}>
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'award':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'users':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'rocket':
      return (
        <svg {...props}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'microscope':
      return (
        <svg {...props}>
          <path d="M6 18h8" />
          <path d="M3 22h18" />
          <path d="M14 22a7 7 0 1 0 0-14h-1" />
          <path d="M9 14h2" />
          <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
          <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
        </svg>
      );
    case 'radar':
      return (
        <svg {...props}>
          <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />
          <path d="M4 6h.01" />
          <path d="M2.29 9.62A10 10 0 1 0 21.31 8.35" />
          <path d="M16.24 7.76A6 6 0 1 0 8.23 16.67" />
          <path d="M12 18h.01" />
          <path d="M17.99 11.66A6 6 0 0 1 15.77 16.67" />
          <circle cx="12" cy="12" r="2" />
          <path d="m13.41 10.59 5.66-5.66" />
        </svg>
      );
    case 'bot':
      return (
        <svg {...props}>
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" x2="12" y1="15" y2="3" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...props}>
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...props}>
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
        </svg>
      );
    case 'send':
    default:
      return (
        <svg {...props}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      );
  }
};

// ============================================================================
// WYKRESY SVG INLINE — NIEZALEŻNE OD ZEWNĘTRZNYCH BIBLIOTEK WYKRESÓW
// ============================================================================
const InlineSplitBarChart = ({ data }) => {
  const safeData = Array.isArray(data) ? data : [];
  const maxVal = Math.max(1, ...safeData.map((d) => Number(d.value) || 0));

  return (
    <div className="h-36 w-full bg-stone-950/90 rounded-2xl p-3 border border-stone-800 flex items-end justify-between gap-3">
      {safeData.map((item) => {
        const val = Number(item.value) || 0;
        const pct = Math.max(8, Math.min(100, Math.round((val / maxVal) * 100)));
        return (
          <div key={item.name} className="flex-1 h-full flex flex-col items-center justify-end gap-1 min-w-0">
            <span className="text-[10px] font-mono text-stone-200 truncate w-full text-center">
              {val.toFixed(0)}
            </span>
            <div className="w-full flex-1 flex items-end">
              <div
                className="w-full rounded-t-md transition-all duration-300"
                style={{ height: `${pct}%`, backgroundColor: item.color }}
              />
            </div>
            <span className="text-[9px] font-mono text-stone-400 truncate w-full text-center">
              {item.name}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const InlineBrainwaveChart = ({ data }) => {
  const safeData = Array.isArray(data) ? data : [];
  const width = 520;
  const height = 140;
  const padX = 28;
  const padY = 20;

  const points = safeData.map((d, idx) => {
    const x =
      safeData.length > 1
        ? padX + (idx / (safeData.length - 1)) * (width - padX * 2)
        : width / 2;
    const clamped = Math.max(0, Math.min(100, Number(d.value) || 0));
    const y = height - padY - (clamped / 100) * (height - padY * 2);
    return { x, y, band: d.band, value: clamped };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)} L ${points[0].x.toFixed(
          1
        )} ${(height - padY).toFixed(1)} Z`
      : '';

  return (
    <div className="w-full bg-stone-950 p-2 rounded-2xl border border-stone-800">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-36 overflow-visible">
        <defs>
          <linearGradient id="brainwaveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[25, 50, 75, 100].map((tick) => {
          const yTick = height - padY - (tick / 100) * (height - padY * 2);
          return (
            <line
              key={tick}
              x1={padX}
              x2={width - padX}
              y1={yTick}
              y2={yTick}
              stroke="#1e293b"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
          );
        })}
        {areaPath && <path d={areaPath} fill="url(#brainwaveFill)" />}
        {linePath && <path d={linePath} fill="none" stroke="#22D3EE" strokeWidth="2.5" />}
        {points.map((p) => (
          <g key={p.band}>
            <circle cx={p.x} cy={p.y} r="4" fill="#F59E0B" stroke="#0c0a09" strokeWidth="1.5" />
            <text
              x={p.x}
              y={height - 4}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="9"
              fontFamily="monospace"
            >
              {p.band.split(' ')[0]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// ============================================================================
// WEKTOROWE KOMPONENTY POMOCNICZE (LOGO DRAGONFLY, KOD QR, OKTOKOPTER)
// ============================================================================
const DragonflyLogo = ({ className = 'w-14 h-12', color = '#F59E0B' }) => (
  <svg viewBox="0 0 120 100" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M52 24H12L24 38H48L52 24Z" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M68 24H108L96 38H72L68 24Z" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M46 42H20L28 50H46" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    <path d="M74 42H100L92 50H74" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    <polygon points="60,16 66,22 66,32 60,38 54,32 54,22" stroke={color} strokeWidth="2.5" />
    <polygon points="60,40 65,46 65,58 60,64 55,58 55,46" stroke={color} strokeWidth="2.5" />
    <polygon points="60,66 64,72 64,84 60,90 56,84 56,72" stroke={color} strokeWidth="2.5" />
    <line x1="56" y1="16" x2="52" y2="10" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <line x1="64" y1="16" x2="68" y2="10" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const StylizedQRCode = ({ passengerName = 'Krzysztof Marszalek' }) => {
  const grid = useMemo(() => {
    const size = 15;
    let hash = 0;
    const safeName = String(passengerName || 'MISSION-TITAN');
    for (let i = 0; i < safeName.length; i++) {
      hash = safeName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const cells = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isTopLeft = r < 4 && c < 4;
        const isTopRight = r < 4 && c >= size - 4;
        const isBottomLeft = r >= size - 4 && c < 4;
        if (isTopLeft || isTopRight || isBottomLeft) {
          const border =
            r === 0 ||
            r === 3 ||
            c === 0 ||
            c === 3 ||
            c === size - 1 ||
            c === size - 4 ||
            r === size - 1 ||
            r === size - 4;
          const center =
            (r === 1 || r === 2) &&
            ((c === 1 || c === 2) || (c === size - 2 || c === size - 3));
          cells.push({ active: border || center });
        } else {
          const pseudo = Math.abs(Math.sin(hash + r * 19 + c * 37));
          cells.push({ active: pseudo > 0.48 });
        }
      }
    }
    return cells;
  }, [passengerName]);

  return (
    <div className="bg-amber-400 p-2 rounded-lg shadow-inner border border-amber-300/60 inline-block">
      <div
        className="grid gap-[1.5px] w-24 h-24 sm:w-28 sm:h-28"
        style={{ gridTemplateColumns: 'repeat(15, minmax(0, 1fr))' }}
      >
        {grid.map((cell, idx) => (
          <div
            key={idx}
            className={`rounded-[1px] transition-colors duration-300 ${
              cell.active ? 'bg-stone-950' : 'bg-amber-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const DragonflyCraftIllustration = ({ rotorsSpinning = true, thrustLevel = 65, className = 'w-64 h-44' }) => {
  const spinDuration = rotorsSpinning ? `${Math.max(0.08, 0.45 - (thrustLevel / 100) * 0.35)}s` : '0s';
  return (
    <svg viewBox="0 0 360 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hullGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="45%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="goldFoil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id="rotorBlur" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.05" />
          <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.28" />
          <stop offset="95%" stopColor="#FEF3C7" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M110 155 L235 170 L250 162" stroke="#64748B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M135 135 L125 156 M215 142 L220 167" stroke="#475569" strokeWidth="4" />
      <path d="M78 92 L58 62 L85 68 L98 92 Z" fill="url(#goldFoil)" stroke="#78350F" strokeWidth="1.5" />
      <ellipse cx="108" cy="74" rx="18" ry="8" transform="rotate(-15 108 74)" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
      <path
        d="M80 105 C85 82, 130 78, 195 85 L268 96 C285 99, 292 115, 286 132 L272 148 C255 152, 165 146, 92 132 C76 128, 75 115, 80 105 Z"
        fill="url(#hullGrad)"
        stroke="#1E293B"
        strokeWidth="2"
      />
      <rect x="76" y="102" width="32" height="24" rx="4" fill="url(#goldFoil)" stroke="#92400E" strokeWidth="1.5" />
      <path d="M235 91 L274 98 C286 102, 288 122, 276 136 L242 134 Z" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
      <circle cx="277" cy="112" r="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
      <circle cx="273" cy="123" r="3" fill="#38BDF8" />
      <line x1="125" y1="108" x2="72" y2="118" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      <line x1="215" y1="115" x2="178" y2="132" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      <line x1="160" y1="90" x2="145" y2="75" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <line x1="230" y1="96" x2="275" y2="85" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      {[
        { cx: 70, cy: 115, rx: 46, ry: 13 },
        { cx: 175, cy: 132, rx: 50, ry: 14 },
        { cx: 145, cy: 73, rx: 40, ry: 11 },
        { cx: 280, cy: 84, rx: 42, ry: 11 }
      ].map((rotor, i) => (
        <g key={i}>
          <ellipse cx={rotor.cx} cy={rotor.cy + 6} rx={rotor.rx} ry={rotor.ry} fill="url(#rotorBlur)" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx={rotor.cx} cy={rotor.cy} rx={rotor.rx} ry={rotor.ry} fill="url(#rotorBlur)" stroke="#FDE68A" strokeOpacity="0.7" strokeWidth="1.2" />
          {rotorsSpinning && (
            <g style={{ transformOrigin: `${rotor.cx}px ${rotor.cy}px`, animation: `spinRotor ${spinDuration} linear infinite` }}>
              <line x1={rotor.cx - rotor.rx + 4} y1={rotor.cy} x2={rotor.cx + rotor.rx - 4} y2={rotor.cy} stroke="#FEF3C7" strokeWidth="1.5" strokeOpacity="0.75" />
            </g>
          )}
          <ellipse cx={rotor.cx} cy={rotor.cy} rx="5" ry="2.5" fill="#F59E0B" />
        </g>
      ))}
    </svg>
  );
};

// Bezpieczne odczyty i zapisy do localStorage z obsługą błędów
const safeStorageGet = (key) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (err) {
    console.warn('Mission Titan storage read guard:', err);
  }
  return null;
};

const safeStorageSet = (key, value) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch (err) {
    console.warn('Mission Titan storage write guard:', err);
  }
};

// Walidacja formatu adresu e-mail dla konta PayPal
const isValidPayPalEmail = (email) => {
  const cleaned = String(email || '').trim();
  if (!cleaned) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned);
};

// ============================================================================
// GŁÓWNY KOMPONENT APLIKACJI: MISSION TITAN & SYMBIO-NET + PAYPAL PAYOUT
// ============================================================================
export function MissionTitanApp() {
  // Język interfejsu (domyślnie Polski) i aktywna zakładka
  const [officialLang, setOfficialLang] = useState('pl-PL');
  const isPl = officialLang === 'pl-PL';
  const [activeTab, setActiveTab] = useState('miner');

  // Lista uczestników misji (domyślnie Krzysztof Marszalek jako główny dowódca)
  const initialPassengers = useMemo(
    () => [
      {
        id: 'MT-2028-001',
        name: 'Krzysztof Marszalek',
        callsign: 'KRZYSZTOF MARSZALEK',
        role: 'Mission Commander & SYMBIO-NET Architect',
        seat: 'POD-01 / SEAT A1',
        weightKg: 82,
        note: 'Dowódca misji MISSION TITAN & SYMBIO-NET • Poznań Hub & Titan 2028–2034.',
        theme: 'classic',
        status: 'BOARDED / ZKP VERIFIED',
        isPrimary: true
      },
      {
        id: 'MT-2028-002',
        name: 'Dr. Helena Kowalska',
        callsign: 'HELENA KOWALSKA',
        role: 'Cryo-Astrobiologist (DraMS / Azotosomes)',
        seat: 'POD-01 / SEAT A2',
        weightKg: 64,
        note: 'Badania związków prebiotycznych i azotosomów w środowisku kriogenicznym Tytana.',
        theme: 'classic',
        status: 'BOARDED / ZKP VERIFIED',
        isPrimary: false
      },
      {
        id: 'MT-2028-003',
        name: 'Tomasz Zielinski',
        callsign: 'TOMASZ ZIELINSKI',
        role: 'Quantum Lattice & Telemetry Engineer',
        seat: 'POD-02 / SEAT B1',
        weightKg: 79,
        note: 'Synchronizacja krat postkwantowych 2^5 oraz kanałów łączności orbitalnej.',
        theme: 'classic',
        status: 'BOARDED / ZKP VERIFIED',
        isPrimary: false
      }
    ],
    []
  );

  const [passengers, setPassengers] = useState(() => {
    const saved = safeStorageGet('mission_titan_passengers_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        // Ignoruj uszkodzony wpis localStorage
      }
    }
    return initialPassengers;
  });

  const [activePassengerId, setActivePassengerId] = useState(() => {
    const savedId = safeStorageGet('mission_titan_active_passenger_v1');
    return savedId || 'MT-2028-001';
  });

  useEffect(() => {
    safeStorageSet('mission_titan_passengers_v1', JSON.stringify(passengers));
  }, [passengers]);

  useEffect(() => {
    safeStorageSet('mission_titan_active_passenger_v1', activePassengerId);
  }, [activePassengerId]);

  const activePassenger = useMemo(
    () => passengers.find((p) => p.id === activePassengerId) || passengers[0],
    [passengers, activePassengerId]
  );

  const passengerName = activePassenger.name;

  const setPassengerName = (newName) => {
    const trimmed = String(newName || '').trim();
    if (!trimmed) return;
    setPassengers((prev) =>
      prev.map((p) =>
        p.id === activePassenger.id
          ? { ...p, name: trimmed, callsign: trimmed.toUpperCase() }
          : p
      )
    );
  };

  // --------------------------------------------------------------------------
  // 1. WSKAŹNIKI SYMBIOZY 4 DOMEN, KALKULATOR WYCENY & KSIĘGA ROZLICZENIOWA
  // --------------------------------------------------------------------------
  const [d1Human, setD1Human] = useState(0.88);
  const [d2Ai, setD2Ai] = useState(0.92);
  const [d3Animal, setD3Animal] = useState(0.82);
  const [d4Biosphere, setD4Biosphere] = useState(0.86);

  const [baseRateB, setBaseRateB] = useState(1450);
  const [entropyHout, setEntropyHout] = useState(0.18);
  const [latticeLevelLk, setLatticeLevelLk] = useState(5);
  const [qualityAuditQ] = useState(1.25);
  const [syncFactorS] = useState(1.18);
  const [zkpOptInVerified, setZkpOptInVerified] = useState(true);
  const [monetizationFeedback, setMonetizationFeedback] = useState('');

  // Magiczny Mnożnik (Magic Multiplier) — stan i silnik
  const [magicMode, setMagicMode] = useState('symbiotic');
  const [magicHarmonyIndex, setMagicHarmonyIndex] = useState(0.88);
  const [magicBurstRemainingTicks, setMagicBurstRemainingTicks] = useState(0);
  const [magicBurstCount, setMagicBurstCount] = useState(0);

  // Parametry astro-neuro-grawimetryczne (Złota Trójca)
  const [populationBillions, setPopulationBillions] = useState(8.1);
  const [titanOrbitalBoost, setTitanOrbitalBoost] = useState(1.15);
  const [compressionZeroActive, setCompressionZeroActive] = useState(true);

  const magicMultiplierEngine = useMemo(() => {
    const domainHarmony = (d1Human + d2Ai + d3Animal + d4Biosphere) / 4;
    const compressionPurity = compressionZeroActive
      ? Math.max(0.75, 1 - entropyHout * 0.15)
      : Math.max(0.5, 1 - entropyHout * 0.25);
    const modeBase =
      magicMode === 'overdrive' ? 2.45 : magicMode === 'symbiotic' ? 1.85 : 1.25;
    const anomalyBalanceFactor = 1 + (5 + 3 + 2) * 0.045;
    const isBurstActive = magicBurstRemainingTicks > 0;
    const burstBoost = isBurstActive ? 1.35 : 1.0;

    const rawMagic =
      modeBase *
      (0.65 + magicHarmonyIndex * 0.55) *
      (0.75 + domainHarmony * 0.45) *
      compressionPurity *
      anomalyBalanceFactor *
      burstBoost;

    const mMagic = Math.min(12.5, Math.max(1.0, +rawMagic.toFixed(2)));
    const resonanceTier =
      mMagic >= 7.0
        ? 'HYPER-RESONANCE-OMEGA'
        : mMagic >= 4.0
        ? 'RESONANCE-SYNC-7.83HZ'
        : 'HARMONIC-LOCK-ALPHA';

    return {
      mMagic,
      domainHarmony,
      compressionPurity,
      anomalyBalanceFactor,
      isBurstActive,
      burstBoost,
      resonanceTier
    };
  }, [
    d1Human,
    d2Ai,
    d3Animal,
    d4Biosphere,
    compressionZeroActive,
    entropyHout,
    magicMode,
    magicHarmonyIndex,
    magicBurstRemainingTicks
  ]);

  const symbioValuation = useMemo(() => {
    const hSafe = Math.max(0.01, entropyHout);
    const vInfo = baseRateB / hSafe;
    const avgFour = (d1Human + d2Ai + d3Animal + d4Biosphere) / 4;
    const harmonicBoost = 1 + 0.35 * Math.min(d1Human, d2Ai, d3Animal, d4Biosphere);
    const mSymb = Math.min(3.5, Math.max(1.0, +(avgFour * 3.1 * harmonicBoost).toFixed(2)));
    const mMagic = magicMultiplierEngine.mMagic;
    const rTaskTotal = +(vInfo * mSymb * qualityAuditQ * syncFactorS * (0.85 + mMagic * 0.15)).toFixed(2);
    const isGoldenSymbiosis = mSymb >= 3.45;
    const latticeDimension = Math.pow(2, latticeLevelLk);
    const qubitBasisStates = Math.pow(2, 6) + 1;

    return {
      vInfo,
      mSymb,
      mMagic,
      rTaskTotal,
      isGoldenSymbiosis,
      latticeDimension,
      qubitBasisStates,
      shareParticipant55: +(rTaskTotal * 0.55).toFixed(2),
      shareProPublico25: +(rTaskTotal * 0.25).toFixed(2),
      shareInfraAi15: +(rTaskTotal * 0.15).toFixed(2),
      shareSecurity5: +(rTaskTotal * 0.05).toFixed(2)
    };
  }, [
    baseRateB,
    entropyHout,
    latticeLevelLk,
    d1Human,
    d2Ai,
    d3Animal,
    d4Biosphere,
    qualityAuditQ,
    syncFactorS,
    magicMultiplierEngine.mMagic
  ]);

  const infoObjectCatalog = useMemo(
    () => [
      {
        id: 'OBJ-01',
        category: '4 DOMENY • FALA ALFA',
        titlePl: 'Zanonimizowany Pakiet Rezonansu Alfa (8–12 Hz) & ZKP',
        titleEn: 'Anonymized Alpha Resonance Packet (8–12 Hz) & ZKP',
        descPl: 'Wzorzec koncentracji i synchronizacji poznawczej bez danych osobowych (Zero-PII).',
        descEn: 'Cognitive focus & synchronization pattern without personal data (Zero-PII).',
        baseB: 1650,
        hout: 0.12,
        defaultLk: 5
      },
      {
        id: 'OBJ-02',
        category: 'TYTAN 2034 • KRIO-CHEMIA',
        titlePl: 'Spektrum Azotosomów & Toliny Shangri-La (-179.5 °C)',
        titleEn: 'Azotosome & Shangri-La Tholin Spectrum (-179.5 °C)',
        descPl: 'Model błon prebiotycznych w ciekłym metanie oraz telemetria DraMS.',
        descEn: 'Prebiotic membrane model in liquid methane & DraMS telemetry.',
        baseB: 2200,
        hout: 0.14,
        defaultLk: 5
      },
      {
        id: 'OBJ-03',
        category: 'CYBER-POLIGON WOC • PQC',
        titlePl: 'Wektor Predykcji Zagrożeń 6-Kubit (65 Stanów) & Krata 2^5',
        titleEn: '6-Qubit Threat Prediction Vector (65 States) & 2^5 Lattice',
        descPl: 'Symulacja obrony infrastruktury krytycznej i łaty Pro Publico Bono.',
        descEn: 'Critical infrastructure defense simulation & Pro Publico Bono patch.',
        baseB: 1950,
        hout: 0.15,
        defaultLk: 5
      },
      {
        id: 'OBJ-04',
        category: 'BIOMIMETYKA • SWARM',
        titlePl: 'Algorytm Rojowy Anomalii IoT & Klucz Bio-Elektryczny',
        titleEn: 'IoT Anomaly Swarm Algorithm & Bio-Electric Key',
        descPl: 'Detekcja anomalii w rozproszonych węzłach z użyciem kluczy biomimetycznych.',
        descEn: 'Distributed edge anomaly detection using biomimetic keys.',
        baseB: 1500,
        hout: 0.16,
        defaultLk: 4
      }
    ],
    []
  );

  const [selectedInfoObjId, setSelectedInfoObjId] = useState('OBJ-01');

  useEffect(() => {
    const found = infoObjectCatalog.find((o) => o.id === selectedInfoObjId);
    if (found) {
      setBaseRateB(found.baseB);
      setEntropyHout(found.hout);
      setLatticeLevelLk(found.defaultLk);
    }
  }, [selectedInfoObjId, infoObjectCatalog]);

  const [ledgerEntries, setLedgerEntries] = useState(() => {
    const saved = safeStorageGet('mission_titan_ledger_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        // Ignoruj uszkodzony wpis localStorage
      }
    }
    return [
      {
        txId: 'TX-MT-9041',
        timestamp: '2026-12-02 21:10:00 UTC',
        participantId: 'MT-2028-001',
        participantName: 'Krzysztof Marszalek',
        seat: 'POD-01 / SEAT A1',
        objectTitle: 'Zanonimizowany Pakiet Rezonansu Alfa (8–12 Hz) & ZKP',
        mSymb: 3.5,
        mMagic: 2.65,
        totalRTask: 18450.0,
        participant55: 10147.5,
        proPublico25: 4612.5,
        infraAi15: 2767.5,
        security5: 922.5,
        zkpProof: 'ZKP-SHA256-9A4F82E1'
      }
    ];
  });

  useEffect(() => {
    safeStorageSet('mission_titan_ledger_v1', JSON.stringify(ledgerEntries));
  }, [ledgerEntries]);

  const ledgerTotals = useMemo(() => {
    return ledgerEntries.reduce(
      (acc, item) => {
        acc.totalVolume += Number(item.totalRTask) || 0;
        acc.participant55 += Number(item.participant55) || 0;
        acc.proPublico25 += Number(item.proPublico25) || 0;
        acc.infraAi15 += Number(item.infraAi15) || 0;
        acc.security5 += Number(item.security5) || 0;
        return acc;
      },
      { totalVolume: 0, participant55: 0, proPublico25: 0, infraAi15: 0, security5: 0 }
    );
  }, [ledgerEntries]);

  const handleMonetizeInfoPackage = () => {
    if (!zkpOptInVerified) {
      setMonetizationFeedback(
        isPl
          ? 'Wymagana weryfikacja zgody RODO Opt-In oraz dowodu ZKP przed monetyzacją.'
          : 'GDPR Opt-In consent and ZKP attestation are required before monetization.'
      );
      return;
    }
    const selectedObj = infoObjectCatalog.find((o) => o.id === selectedInfoObjId) || infoObjectCatalog[0];
    const txId = `TX-MT-${Math.floor(1000 + Math.random() * 9000)}`;
    const zkpProof = `ZKP-256-${Math.random().toString(16).substring(2, 10).toUpperCase()}`;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';

    const newTx = {
      txId,
      timestamp: now,
      participantId: activePassenger.id,
      participantName: passengerName,
      seat: activePassenger.seat,
      objectTitle: isPl ? selectedObj.titlePl : selectedObj.titleEn,
      mSymb: symbioValuation.mSymb,
      mMagic: symbioValuation.mMagic,
      totalRTask: symbioValuation.rTaskTotal,
      participant55: symbioValuation.shareParticipant55,
      proPublico25: symbioValuation.shareProPublico25,
      infraAi15: symbioValuation.shareInfraAi15,
      security5: symbioValuation.shareSecurity5,
      zkpProof
    };

    setLedgerEntries((prev) => [newTx, ...prev]);
    setMonetizationFeedback(
      `Zaksięgowano ${txId} dla ${passengerName}: R_task = ${symbioValuation.rTaskTotal.toFixed(
        2
      )} PLN (55% operator: ${symbioValuation.shareParticipant55.toFixed(
        2
      )} PLN, 25% Pro Publico Bono: ${symbioValuation.shareProPublico25.toFixed(2)} PLN).`
    );
  };

  // --------------------------------------------------------------------------
  // 2. MASZYNA WIRTUALNA (VM) & KOPARKA ZANONIMIZOWANYCH ANOMALII CZŁOWIEKA
  // --------------------------------------------------------------------------
  const [minerActive, setMinerActive] = useState(true);
  const [minerMode, setMinerMode] = useState('symbio4d');
  const [minerHpNodes, setMinerHpNodes] = useState(8.1);
  const [minerAutoLedgerSync, setMinerAutoLedgerSync] = useState(true);
  const [minerCycleProgress, setMinerCycleProgress] = useState(0);
  const [vmFilterAnomalyType, setVmFilterAnomalyType] = useState('ALL');
  const [selectedMinedPacketId, setSelectedMinedPacketId] = useState('PKT-VM-801');
  const [minerFeedback, setMinerFeedback] = useState('');

  const minerAstroMath = useMemo(() => {
    const mBase = 15;
    const fStream = 19 * minerHpNodes * (minerMode === 'turbo5x' ? 1.45 : minerMode === 'symbio4d' ? 1.25 : 1.0);
    const pPower = Math.pow(mBase + fStream, 2) + (compressionZeroActive ? 0 : Math.pow(2, 12));
    const exp = pPower > 0 ? Math.floor(Math.log10(pPower)) : 0;
    const mantissa = pPower > 0 ? +(pPower / Math.pow(10, exp)).toFixed(3) : 0;
    const modeFactor = minerMode === 'symbio4d' ? 3.5 : minerMode === 'turbo5x' ? 2.45 : 1.5;
    const mMagic = magicMultiplierEngine.mMagic;
    const estPacketPln = +(148.5 * modeFactor * (0.7 + mMagic * 0.25) * (0.85 + magicHarmonyIndex * 0.25)).toFixed(2);
    const packetsPerMin = minerMode === 'turbo5x' ? 30 : minerMode === 'symbio4d' ? 18 : 6;

    return {
      mBase,
      fStream,
      pPower,
      pMantissa: mantissa,
      pExp: exp,
      mMagic,
      estPacketPln,
      packetsPerMin
    };
  }, [minerHpNodes, minerMode, compressionZeroActive, magicMultiplierEngine.mMagic, magicHarmonyIndex]);

  const [minedPackets, setMinedPackets] = useState(() => {
    const saved = safeStorageGet('mission_titan_vm_packets_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        // Ignoruj uszkodzony wpis localStorage
      }
    }
    return [
      {
        packetId: 'PKT-VM-801',
        timestamp: '2026-12-02 21:20:00 UTC',
        operatorName: 'Krzysztof Marszalek',
        seat: 'POD-01 / SEAT A1',
        anomalyDomain: 'NEURO',
        anomalyCategoryPl: 'Anomalia Koherencji Alfa 10.4 Hz (Zero-PII)',
        anomalyCategoryEn: 'Alpha 10.4 Hz Coherence Anomaly (Zero-PII)',
        piiStatus: 'ZERO-PII • RODO OPT-IN + ZKP',
        zkpHash: 'ZKP-SHA256-77C91E4B',
        mMagicApplied: 2.65,
        totalValuePln: 519.75,
        split55OperatorPln: 285.86,
        split25ProPublicoPln: 129.94,
        split15InfraPln: 77.96,
        split5SecurityPln: 25.99,
        anonymizedVector: {
          schema: 'MISSION-TITAN/ZERO-PII-ANOMALY/v2.4',
          subject_identity: 'REDACTED_ZERO_PII_ZKP_ONLY',
          consent_mode: 'EXPLICIT_RODO_OPT_IN_VERIFIED',
          frequency_band_hz: 10.4,
          phase_coherence_delta: 0.94,
          compression_2_pow_N: 0,
          magic_multiplier_M_magic: 2.65,
          revenue_split_pct: { operator: 55, pro_publico_bono: 25, super_ai_vm: 15, reserve: 5 }
        }
      }
    ];
  });

  useEffect(() => {
    safeStorageSet('mission_titan_vm_packets_v1', JSON.stringify(minedPackets));
  }, [minedPackets]);

  const minerStats = useMemo(() => {
    return minedPackets.reduce(
      (acc, pkt) => {
        acc.count += 1;
        acc.totalPln += Number(pkt.totalValuePln) || 0;
        acc.operator55Pln += Number(pkt.split55OperatorPln) || 0;
        acc.proPublico25Pln += Number(pkt.split25ProPublicoPln) || 0;
        acc.infra15Pln += Number(pkt.split15InfraPln) || 0;
        acc.security5Pln += Number(pkt.split5SecurityPln) || 0;
        return acc;
      },
      { count: 0, totalPln: 0, operator55Pln: 0, proPublico25Pln: 0, infra15Pln: 0, security5Pln: 0 }
    );
  }, [minedPackets]);

  const createAnonymizedPacket = (customValuePln) => {
    const domains = ['NEURO', 'EQ', 'GRAV'];
    const dom = domains[minedPackets.length % domains.length];
    const pktId = `PKT-VM-${Math.floor(1000 + Math.random() * 9000)}`;
    const zkpHash = `ZKP-SHA256-${Math.random().toString(16).substring(2, 10).toUpperCase()}`;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    const val = +(customValuePln ?? minerAstroMath.estPacketPln).toFixed(2);
    const s55 = +(val * 0.55).toFixed(2);
    const s25 = +(val * 0.25).toFixed(2);
    const s15 = +(val * 0.15).toFixed(2);
    const s5 = +(val * 0.05).toFixed(2);

    const catPl =
      dom === 'NEURO'
        ? 'Anomalia Rezonansu 7.83 Hz & Fali Gamma (Zero-PII)'
        : dom === 'EQ'
        ? 'Anomalia Empatii Kognitywnej & EQ Shield (Zero-PII)'
        : 'Anomalia Grawimetryczna M=15 & Tytan Cryo-Sync (Zero-PII)';

    const catEn =
      dom === 'NEURO'
        ? '7.83 Hz & Gamma Resonance Anomaly (Zero-PII)'
        : dom === 'EQ'
        ? 'Cognitive Empathy & EQ Shield Anomaly (Zero-PII)'
        : 'M=15 Gravimetric & Titan Cryo-Sync Anomaly (Zero-PII)';

    const packet = {
      packetId: pktId,
      timestamp: now,
      operatorName: passengerName,
      seat: activePassenger.seat,
      anomalyDomain: dom,
      anomalyCategoryPl: catPl,
      anomalyCategoryEn: catEn,
      piiStatus: 'ZERO-PII • RODO OPT-IN + ZKP',
      zkpHash,
      mMagicApplied: minerAstroMath.mMagic,
      totalValuePln: val,
      split55OperatorPln: s55,
      split25ProPublicoPln: s25,
      split15InfraPln: s15,
      split5SecurityPln: s5,
      anonymizedVector: {
        schema: 'MISSION-TITAN/ZERO-PII-ANOMALY/v2.4',
        packet_id: pktId,
        subject_identity: 'REDACTED_ZERO_PII_ZKP_ONLY',
        consent_mode: 'EXPLICIT_RODO_OPT_IN_VERIFIED',
        anomaly_domain: dom,
        compression_2_pow_N: compressionZeroActive ? 0 : 1,
        magic_multiplier_M_magic: minerAstroMath.mMagic,
        valuation_pln: val,
        zkp_attestation: zkpHash
      }
    };

    setMinedPackets((prev) => [packet, ...prev.slice(0, 49)]);
    setSelectedMinedPacketId(pktId);

    if (minerAutoLedgerSync) {
      setLedgerEntries((prev) => [
        {
          txId: `TX-${pktId}`,
          timestamp: now,
          participantId: activePassenger.id,
          participantName: passengerName,
          seat: activePassenger.seat,
          objectTitle: isPl ? catPl : catEn,
          mSymb: symbioValuation.mSymb,
          mMagic: minerAstroMath.mMagic,
          totalRTask: val,
          participant55: s55,
          proPublico25: s25,
          infraAi15: s15,
          security5: s5,
          zkpProof: zkpHash
        },
        ...prev.slice(0, 49)
      ]);
    }

    return packet;
  };

  useEffect(() => {
    if (!minerActive && magicBurstRemainingTicks <= 0) return;
    const intervalMs = magicBurstRemainingTicks > 0 ? 1100 : minerMode === 'turbo5x' ? 1400 : 2400;
    const timer = setInterval(() => {
      setMinerCycleProgress((prev) => {
        if (prev + 25 >= 100) {
          createAnonymizedPacket();
          return 0;
        }
        return prev + 25;
      });
      if (magicBurstRemainingTicks > 0) {
        setMagicBurstRemainingTicks((t) => Math.max(0, t - 1));
      }
    }, intervalMs);
    return () => clearInterval(timer);
  });

  const mineSingleAnonymizedPacket = () => {
    const pkt = createAnonymizedPacket();
    setMinerFeedback(
      `Wykopano pakiet ${pkt.packetId} (${pkt.totalValuePln.toFixed(2)} PLN • 55% operator: ${pkt.split55OperatorPln.toFixed(
        2
      )} PLN • Zero-PII + ZKP).`
    );
  };

  const triggerMagicBurst = (spawnExtraPackets = true) => {
    setMagicBurstRemainingTicks(8);
    setMagicBurstCount((c) => c + 1);
    if (spawnExtraPackets) {
      createAnonymizedPacket(minerAstroMath.estPacketPln * 1.25);
    }
    setMinerFeedback(
      `Aktywowano Magic Burst! M_magic = ${magicMultiplierEngine.mMagic.toFixed(2)}x.`
    );
  };

  const handleResetMiner = () => {
    setMinerCycleProgress(0);
    setMinerFeedback('Zresetowano licznik cyklu VM i wyzerowano komunikaty robocze.');
  };

  const filteredMinedPackets = useMemo(() => {
    if (vmFilterAnomalyType === 'ALL') return minedPackets;
    return minedPackets.filter((p) => p.anomalyDomain === vmFilterAnomalyType);
  }, [minedPackets, vmFilterAnomalyType]);

  const selectedMinedPacket = useMemo(
    () => minedPackets.find((p) => p.packetId === selectedMinedPacketId) || minedPackets[0],
    [minedPackets, selectedMinedPacketId]
  );

  // --------------------------------------------------------------------------
  // DEDYKOWANY PANEL WYPŁAT NA KONTO PAYPAL ('paypal-payout')
  // --------------------------------------------------------------------------
  const [paypalEmail, setPaypalEmail] = useState(() => {
    const savedEmail = safeStorageGet('mission_titan_paypal_email_v1');
    return savedEmail || 'krzysztof.marszalek.titan@symbio-net.pl';
  });
  const [paypalCurrency, setPaypalCurrency] = useState(() => {
    const savedCurr = safeStorageGet('mission_titan_paypal_currency_v1');
    return savedCurr === 'USD' || savedCurr === 'EUR' || savedCurr === 'PLN' ? savedCurr : 'PLN';
  });
  const [payoutAmountPlnInput, setPayoutAmountPlnInput] = useState('250.00');
  const [payoutNote, setPayoutNote] = useState('Wypłata środków 55% operatora — MISSION TITAN & SYMBIO-NET');
  const [payoutStatusBanner, setPayoutStatusBanner] = useState(null);

  const [payoutHistory, setPayoutHistory] = useState(() => {
    const savedHistory = safeStorageGet('mission_titan_paypal_payouts_v1');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        // Ignoruj uszkodzony wpis localStorage
      }
    }
    return [
      {
        payoutId: 'PP-MT-5001',
        timestamp: '2026-12-02 20:45:00 UTC',
        operatorName: 'Krzysztof Marszalek',
        participantId: 'MT-2028-001',
        paypalEmail: 'krzysztof.marszalek.titan@symbio-net.pl',
        currency: 'PLN',
        fxRateFromPln: 1,
        amountInCurrency: 150.0,
        deductedPln: 150.0,
        status: 'COMPLETED (SIMULATED SANDBOX)',
        zkpProof: 'PP-ZKP-88F10A2C',
        note: 'Wypłata testowa środków 55% operatora'
      }
    ];
  });

  useEffect(() => {
    safeStorageSet('mission_titan_paypal_email_v1', paypalEmail);
  }, [paypalEmail]);

  useEffect(() => {
    safeStorageSet('mission_titan_paypal_currency_v1', paypalCurrency);
  }, [paypalCurrency]);

  useEffect(() => {
    safeStorageSet('mission_titan_paypal_payouts_v1', JSON.stringify(payoutHistory));
  }, [payoutHistory]);

  // Kursy przeliczeniowe z PLN na walutę docelową wypłaty
  const fxRatesFromPln = useMemo(
    () => ({
      PLN: 1.0,
      USD: 0.25,
      EUR: 0.232
    }),
    []
  );

  // Łączne środki 55% z koparki VM + księgi rozliczeniowej minus zrealizowane wypłaty
  const payoutBalanceSummary = useMemo(() => {
    const grossMiner55 = Number(minerStats.operator55Pln) || 0;
    const grossLedger55 = Number(ledgerTotals.participant55) || 0;
    const grossEarned55Pln = +(grossMiner55 + grossLedger55).toFixed(2);

    const totalWithdrawnPln = +(
      payoutHistory.reduce((sum, item) => sum + (Number(item.deductedPln) || 0), 0)
    ).toFixed(2);

    const availablePln = Math.max(0, +(grossEarned55Pln - totalWithdrawnPln).toFixed(2));
    const rate = fxRatesFromPln[paypalCurrency] || 1;
    const availableInSelectedCurrency = +(availablePln * rate).toFixed(2);

    return {
      grossMiner55,
      grossLedger55,
      grossEarned55Pln,
      totalWithdrawnPln,
      availablePln,
      rate,
      availableInSelectedCurrency
    };
  }, [minerStats.operator55Pln, ledgerTotals.participant55, payoutHistory, paypalCurrency, fxRatesFromPln]);

  const parsedPayoutPln = useMemo(() => {
    const normalized = String(payoutAmountPlnInput || '').replace(',', '.').trim();
    const num = Number(normalized);
    return Number.isFinite(num) ? +num.toFixed(2) : NaN;
  }, [payoutAmountPlnInput]);

  const convertedPayoutAmount = useMemo(() => {
    if (!Number.isFinite(parsedPayoutPln) || parsedPayoutPln <= 0) return 0;
    return +(parsedPayoutPln * payoutBalanceSummary.rate).toFixed(2);
  }, [parsedPayoutPln, payoutBalanceSummary.rate]);

  const paypalEmailValid = useMemo(() => isValidPayPalEmail(paypalEmail), [paypalEmail]);
  const minPayoutPln = 10.0;

  const payoutValidationError = useMemo(() => {
    if (!String(paypalEmail || '').trim()) {
      return isPl
        ? 'Adres e-mail konta PayPal jest wymagany przed zleceniem wypłaty.'
        : 'PayPal account email is required before initiating a payout.';
    }
    if (!paypalEmailValid) {
      return isPl
        ? 'Podaj poprawny adres e-mail konta PayPal (np. nazwa@domena.pl).'
        : 'Please enter a valid PayPal email address (e.g., name@domain.com).';
    }
    if (!Number.isFinite(parsedPayoutPln) || parsedPayoutPln <= 0) {
      return isPl
        ? 'Wpisz poprawną dodatnią kwotę wypłaty w PLN.'
        : 'Enter a valid positive payout amount in PLN.';
    }
    if (parsedPayoutPln < minPayoutPln) {
      return isPl
        ? `Minimalna kwota wypłaty to ${minPayoutPln.toFixed(2)} PLN.`
        : `Minimum payout amount is ${minPayoutPln.toFixed(2)} PLN.`;
    }
    if (parsedPayoutPln > payoutBalanceSummary.availablePln) {
      return isPl
        ? `Kwota (${parsedPayoutPln.toFixed(2)} PLN) przekracza dostępne saldo (${payoutBalanceSummary.availablePln.toFixed(
            2
          )} PLN).`
        : `Amount (${parsedPayoutPln.toFixed(2)} PLN) exceeds available balance (${payoutBalanceSummary.availablePln.toFixed(
            2
          )} PLN).`;
    }
    return '';
  }, [paypalEmail, paypalEmailValid, parsedPayoutPln, payoutBalanceSummary.availablePln, isPl]);

  const handleSelectPayoutPercent = (pct) => {
    const calc = +(payoutBalanceSummary.availablePln * pct).toFixed(2);
    setPayoutAmountPlnInput(calc.toFixed(2));
    setPayoutStatusBanner(null);
  };

  const handleFillTestPayPalEmail = () => {
    const slug = String(passengerName || 'operator')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\.+|\.+$/g, '');
    setPaypalEmail(`${slug || 'operator'}.paypal@symbio-net.pl`);
    setPayoutStatusBanner(null);
  };

  const handleSubmitPayPalPayout = (e) => {
    e.preventDefault();
    if (payoutValidationError) {
      setPayoutStatusBanner({
        type: 'error',
        text: payoutValidationError
      });
      return;
    }

    const payoutId = `PP-MT-${Math.floor(1000 + Math.random() * 9000)}`;
    const zkpProof = `PP-ZKP-${Math.random().toString(16).substring(2, 10).toUpperCase()}`;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    const targetAmt = +(parsedPayoutPln * payoutBalanceSummary.rate).toFixed(2);

    const record = {
      payoutId,
      timestamp: now,
      operatorName: passengerName,
      participantId: activePassenger.id,
      paypalEmail: paypalEmail.trim(),
      currency: paypalCurrency,
      fxRateFromPln: payoutBalanceSummary.rate,
      amountInCurrency: targetAmt,
      deductedPln: parsedPayoutPln,
      status: 'COMPLETED (SIMULATED SANDBOX)',
      zkpProof,
      note: String(payoutNote || '').trim() || 'Wypłata środków MISSION TITAN & SYMBIO-NET'
    };

    setPayoutHistory((prev) => [record, ...prev]);
    const remainingAfter = Math.max(0, +(payoutBalanceSummary.availablePln - parsedPayoutPln).toFixed(2));
    setPayoutAmountPlnInput(remainingAfter >= minPayoutPln ? Math.min(remainingAfter, 100).toFixed(2) : '0.00');
    setPayoutStatusBanner({
      type: 'success',
      text: isPl
        ? `Zlecono wypłatę ${payoutId}: ${targetAmt.toFixed(2)} ${paypalCurrency} (potrącono ${parsedPayoutPln.toFixed(
            2
          )} PLN z salda) na konto PayPal ${paypalEmail.trim()}.`
        : `Payout ${payoutId} recorded: ${targetAmt.toFixed(2)} ${paypalCurrency} (${parsedPayoutPln.toFixed(
            2
          )} PLN deducted) to PayPal ${paypalEmail.trim()}.`
    });
  };

  const handleClearPayoutHistory = () => {
    setPayoutHistory([]);
    safeStorageSet('mission_titan_paypal_payouts_v1', JSON.stringify([]));
    setPayoutStatusBanner({
      type: 'info',
      text: isPl
        ? 'Wyczyszczono historię zleceń wypłat PayPal; dostępne saldo operatora zostało przywrócone.'
        : 'Cleared PayPal payout history; available operator balance restored.'
    });
  };

  // --------------------------------------------------------------------------
  // EKSPORTY PLIKÓW (JSON / CSV / PNG)
  // --------------------------------------------------------------------------
  const [exportStatus, setExportStatus] = useState('');

  const handleExportMinedPacketsJson = () => {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const blob = new Blob([JSON.stringify(filteredMinedPackets, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mission-Titan-ZeroPII-Packets-${passengerName.replace(/[^a-zA-Z0-9_-]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportStatus('Wyeksportowano pakiety ZERO-PII do pliku JSON.');
    setTimeout(() => setExportStatus(''), 3500);
  };

  const handleExportMinedPacketsCsv = () => {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const headers = [
      'packetId',
      'timestamp',
      'operatorName',
      'anomalyDomain',
      'totalValuePln',
      'split55OperatorPln',
      'split25ProPublicoPln',
      'zkpHash'
    ];
    const rows = filteredMinedPackets.map((p) =>
      headers.map((h) => `"${String(p[h] ?? '').replace(/"/g, '""')}"`).join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mission-Titan-ZeroPII-Packets-${passengerName.replace(/[^a-zA-Z0-9_-]+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportStatus('Wyeksportowano pakiety ZERO-PII do pliku CSV.');
    setTimeout(() => setExportStatus(''), 3500);
  };

  const handleExportPayoutsJson = () => {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const blob = new Blob([JSON.stringify(payoutHistory, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mission-Titan-PayPal-Payouts-${passengerName.replace(/[^a-zA-Z0-9_-]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportStatus('Wyeksportowano historię wypłat PayPal do pliku JSON.');
    setTimeout(() => setExportStatus(''), 3500);
  };

  const handleExportPayoutsCsv = () => {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const headers = [
      'payoutId',
      'timestamp',
      'operatorName',
      'paypalEmail',
      'currency',
      'amountInCurrency',
      'deductedPln',
      'status',
      'zkpProof'
    ];
    const rows = payoutHistory.map((item) =>
      headers.map((h) => `"${String(item[h] ?? '').replace(/"/g, '""')}"`).join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mission-Titan-PayPal-Payouts-${passengerName.replace(/[^a-zA-Z0-9_-]+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportStatus('Wyeksportowano historię wypłat PayPal do pliku CSV.');
    setTimeout(() => setExportStatus(''), 3500);
  };

  // --------------------------------------------------------------------------
  // 3. DANE ASTRO-NEURO-GRAWIMETRYCZNE, FALOWE I POSTKWANTOWE
  // --------------------------------------------------------------------------
  const orbitalTelemetry = useMemo(() => {
    const mBase = 15;
    const fFlow = 19 * populationBillions * titanOrbitalBoost;
    const pTotal = Math.pow(mBase + fFlow, 2) + (compressionZeroActive ? 0 : Math.pow(2, 16));
    const pExp = pTotal > 0 ? Math.floor(Math.log10(pTotal)) : 0;
    const pMantissa = pTotal > 0 ? +(pTotal / Math.pow(10, pExp)).toFixed(3) : 0;
    return {
      mBase,
      fFlow,
      pCompMantissa: pMantissa,
      pCompExponent: pExp,
      heightKm: 540,
      inclinationDeg: 53.2
    };
  }, [populationBillions, titanOrbitalBoost, compressionZeroActive]);

  const anomalyMatrix = useMemo(
    () => [
      { symbol: 'G_anom', namePl: 'Anomalia Grawimetryczna', nameEn: 'Gravimetric Anomaly', value: '+4.82', unit: 'mGal' },
      { symbol: 'M_15', namePl: 'Baza Grawitacyjna', nameEn: 'Gravity Base', value: '15.00', unit: 'j.s.' },
      { symbol: 'EM_5', namePl: 'Rezonans EM', nameEn: 'EM Resonance', value: '5.00', unit: 'dB' },
      { symbol: 'P_3', namePl: 'Próg Predykcji', nameEn: 'Prediction Tier', value: '3.00', unit: 'st.' },
      { symbol: 'E_err', namePl: 'Wykładnik Błędu', nameEn: 'Error Exponent', value: '2.00', unit: 'exp' },
      { symbol: '2^N', namePl: 'Szum Entropii', nameEn: 'Entropy Noise', value: compressionZeroActive ? '0' : '2^16', unit: 'bit' },
      { symbol: '7.83Hz', namePl: 'Rezonans Schumanna', nameEn: 'Schumann Sync', value: '7.83', unit: 'Hz' },
      { symbol: 'L_5', namePl: 'Krata Postkwantowa', nameEn: 'PQC Lattice', value: '64', unit: 'dim' },
      { symbol: 'Q_6', namePl: 'Rejestr Kubitowy', nameEn: 'Qubit Register', value: '65', unit: 'stany' }
    ],
    [compressionZeroActive]
  );

  const brainwaveChartData = useMemo(
    () => [
      { band: 'Delta (2Hz)', value: 42 },
      { band: 'Theta (5Hz)', value: 64 },
      { band: 'Schumann (7.83Hz)', value: 94 },
      { band: 'Alpha (10.5Hz)', value: 88 },
      { band: 'Beta (18Hz)', value: 73 },
      { band: 'Gamma (40Hz)', value: 85 }
    ],
    []
  );

  const [alfaKeyHex, setAlfaKeyHex] = useState('KYBER1024-ALFA-8F92A4C17E05D3B9');
  const [betaKeyHex, setBetaKeyHex] = useState('CHACHA20-BETA-3D19E7A26B84F0C5');

  const regenerateQuantumKeys = () => {
    const randHex = (len) =>
      Array.from({ length: len }, () => Math.floor(Math.random() * 16).toString(16).toUpperCase()).join('');
    setAlfaKeyHex(`KYBER1024-ALFA-${randHex(16)}`);
    setBetaKeyHex(`CHACHA20-BETA-${randHex(16)}`);
  };

  // --------------------------------------------------------------------------
  // 4. 12 LEGALNYCH HACKÓW & BRAMKI WOC / NASA + KONSOLA OPERACJI TAKTYCZNYCH
  // --------------------------------------------------------------------------
  const twelveLegalHacks = useMemo(
    () => [
      {
        id: 'HACK_01',
        num: '01',
        name: 'Entropy Zeroing (2^N = 0)',
        domains: 'AI + Człowiek',
        desc: 'Algorytmiczne odcinanie ruchu DDoS i szumu informacyjnego przed dotarciem do infrastruktury krytycznej.',
        tacticalEffectPl:
          'W Systemie Informacyjnym eliminuje szum wejściowy i pakiety powtórzeniowe; w Super-Inteligencji oczyszcza wektory predykcyjne; w Super-Procesach Algorytmicznych sprowadza wyraz entropii 2^N do 0, stabilizując P_comp = (M + F)^E_err.',
        tacticalEffectEn:
          'In the Information System it purges noisy/DDoS packets; in Super-Intelligence it sharpens prediction vectors; in Super-Algorithmic Processes it sets 2^N = 0, stabilizing P_comp = (M + F)^E_err.',
        operationsPl: [
          '1. Przechwycenie strumienia wejściowego na bramce brzegowej VM (0.4 ms).',
          '2. Obliczenie entropii Shannona H_in i odfiltrowanie pakietów o niskiej koherencji.',
          '3. Wymuszenie warunku kompresji 2^N -> 0 oraz aktualizacja wskaźnika czystości R_task.'
        ],
        operationsEn: [
          '1. Intercepts ingress stream at VM edge gateway (0.4 ms).',
          '2. Computes Shannon entropy H_in and drops low-coherence noise frames.',
          '3. Enforces 2^N -> 0 compression bound and updates R_task purity factor.'
        ],
        formulaImpact: '2^N -> 0 | H_out <= 0.01 | P_comp czystość +18%',
        vmCommand: 'titan-vm --hack=HACK_01 --zero-entropy --enforce-2n0 --target=ingress-mesh'
      },
      {
        id: 'HACK_02',
        num: '02',
        name: 'Lattice Shield Injection (2^5)',
        domains: 'AI (Krata PQC)',
        desc: 'Wdrażanie 5-poziomowego szyfrowania kratowego odpornego na ataki komputerów kwantowych.',
        tacticalEffectPl:
          'W Systemie Informacyjnym podnosi odporność kanałów danych; w Super-Inteligencji chroni wagi modeli i pamięć kontekstową; w Super-Procesach Algorytmicznych aktywuje 64-wymiarową kratę postkwantową (2^5).',
        tacticalEffectEn:
          'In the Information System it hardens data links; in Super-Intelligence it protects model weights and context memory; in Super-Algorithmic Processes it engages the 64-state post-quantum lattice (2^5).',
        operationsPl: [
          '1. Wygenerowanie losowego ziarna TRNG i rotacja kluczy kratowych L_5.',
          '2. Kapsułkowanie strumieni telemetrii WOC/NASA w ramkach odpornych na Shora/Grovera.',
          '3. Walidacja integralności kraty (64 stany bazowe) w czasie rzeczywistym.'
        ],
        operationsEn: [
          '1. Generates TRNG seed and rotates L_5 post-quantum lattice keys.',
          '2. Encapsulates WOC/NASA telemetry frames against quantum decryption.',
          '3. Verifies 64-state lattice integrity in real time.'
        ],
        formulaImpact: 'L_k = 5 (64 stany) | PQC Kyber/Lattice ACTIVE',
        vmCommand: 'titan-pqc --hack=HACK_02 --inject-lattice=2^5 --states=64 --mode=hardened'
      },
      {
        id: 'HACK_03',
        num: '03',
        name: 'Social-Engineering Inoculation',
        domains: 'Człowiek (EQ) + AI',
        desc: 'Wykrywanie i neutralizowanie zaawansowanego phishingu i manipulacji emocjonalnych analizą NLP/EQ.',
        tacticalEffectPl:
          'W Systemie Informacyjnym blokuje wektory socjotechniczne i podszywanie; w Super-Inteligencji wzmacnia empatyczny filtr kontekstowy (EQ); w Super-Procesach Algorytmicznych podnosi współczynnik domeny Człowieka (D1).',
        tacticalEffectEn:
          'In the Information System it blocks social-engineering and spoofing vectors; in Super-Intelligence it boosts the EQ context shield; in Super-Algorithmic Processes it raises Human domain score (D1).',
        operationsPl: [
          '1. Skanowanie intencji, anomalii tonu i presji czasowej w strumieniach komunikacji.',
          '2. Porównanie sygnatury z modelem empatii EQ i matrycą interakcji.',
          '3. Izolacja podejrzanych zapytań i wpisanie wzorca do tarczy prewencyjnej.'
        ],
        operationsEn: [
          '1. Scans intent, urgency anomalies, and emotional manipulation cues.',
          '2. Cross-checks against EQ empathy shield and interaction matrix.',
          '3. Quarantines suspicious prompts and updates defensive signatures.'
        ],
        formulaImpact: 'D1 (Człowiek) +0.06 | EQ Shield = 99% | Phishing Block',
        vmCommand: 'symbio-eq --hack=HACK_03 --inoculate-nlp --quarantine-spoof'
      },
      {
        id: 'HACK_04',
        num: '04',
        name: 'Biomimetic Key-Gen',
        domains: 'Biosfera + Zwierzęta',
        desc: 'Wykorzystanie nieliniowych wzorców bio-elektrycznych roślin i zwierząt do generowania kluczy jednorazowych.',
        tacticalEffectPl:
          'W Systemie Informacyjnym dywersyfikuje źródła losowości; w Super-Inteligencji łączy modele biologiczne z obliczeniami; w Super-Procesach Algorytmicznych wzmacnia domeny Zwierząt (D3) i Biosfery (D4) w mnożniku M_symb.',
        tacticalEffectEn:
          'In the Information System it diversifies entropy sources; in Super-Intelligence it fuses biological dynamics with compute; in Super-Algorithmic Processes it boosts Animal (D3) and Biosphere (D4) in M_symb.',
        operationsPl: [
          '1. Próbkowanie nieliniowych przebiegów bio-elektrycznych i magnetorecepcji.',
          '2. Ekstrakcja entropii biologicznej do rejestru kluczy jednorazowych (OTP/session).',
          '3. Synchronizacja z modelami tolinów i azotosomów z misji Tytan.'
        ],
        operationsEn: [
          '1. Samples non-linear bio-electric and magnetoreception patterns.',
          '2. Extracts biological entropy into ephemeral session key ring.',
          '3. Syncs with Titan tholin and azotosome chemical models.'
        ],
        formulaImpact: 'D3 + D4 Boost | M_symb Harmonia +0.18x | TRNG Bio-Seed',
        vmCommand: 'bio-keygen --hack=HACK_04 --domains=D3,D4 --seed=biomimetic-cryo'
      },
      {
        id: 'HACK_05',
        num: '05',
        name: 'Schumann Resonance Sync (7.83 Hz)',
        domains: 'Człowiek (SQ) + AI',
        desc: 'Synchronizacja węzłów sieci w paśmie 7,83 Hz wykrywająca ukryte opóźnienia i ataki Man-in-the-Middle.',
        tacticalEffectPl:
          'W Systemie Informacyjnym wykrywa mikro-opóźnienia i ingerencje MITM; w Super-Inteligencji synchronizuje rytm kworum węzłów; w Super-Procesach Algorytmicznych podnosi czynnik synchronizacji S_sync oraz M_magic.',
        tacticalEffectEn:
          'In the Information System it detects micro-jitter and MITM tampering; in Super-Intelligence it aligns node quorum cadence; in Super-Algorithmic Processes it boosts S_sync and M_magic.',
        operationsPl: [
          '1. Kalibracja zegara taktowania węzłów względem referencji 7.83 Hz.',
          '2. Pomiar przesunięć fazowych pakietów w kanałach Alfa/Beta/Gamma.',
          '3. Odcięcie węzłów wykazujących nienaturalny dryf czasowy MITM.'
        ],
        operationsEn: [
          '1. Aligns distributed node clocks to 7.83 Hz reference cadence.',
          '2. Measures phase drift across Alpha/Beta/Gamma telemetry channels.',
          '3. Severs nodes exhibiting anomalous MITM timing skew.'
        ],
        formulaImpact: 'S_sync -> 1.35 | Jitter < 1.2 ms | MITM Guard ON',
        vmCommand: 'schumann-sync --hack=HACK_05 --freq=7.83Hz --detect-mitm --align-quorum'
      },
      {
        id: 'HACK_06',
        num: '06',
        name: '6-Qubit Threat Prediction',
        domains: 'AI (65 stanów)',
        desc: 'Symulacja 65 stanów bazowych sieci pozwalająca przewidzieć wektor ataku przed naruszeniem danych.',
        tacticalEffectPl:
          'W Systemie Informacyjnym przełącza architekturę z reaktywnej na predykcyjną; w Super-Inteligencji ocenia równolegle 65 stanów bazowych; w Super-Procesach Algorytmicznych przyspiesza dobór kontrmiar przed wystąpieniem błędu E_err.',
        tacticalEffectEn:
          'In the Information System it shifts defense from reactive to predictive; in Super-Intelligence it evaluates 65 basis states in parallel; in Super-Algorithmic Processes it selects countermeasures before E_err escalates.',
        operationsPl: [
          '1. Rozwinięcie aktualnego stanu węzła w 6-kubitowym rejestrze (65 stanów).',
          '2. Symulacja ścieżek anomalii i wektorów eskalacji na 12 kroków naprzód.',
          '3. Prewencyjne zamknięcie podatnych portów i rotacja tokenów.'
        ],
        operationsEn: [
          '1. Maps current node state onto 6-qubit register (65 basis states).',
          '2. Simulates anomaly trajectories 12 steps ahead.',
          '3. Pre-emptively hardens exposed endpoints and rotates tokens.'
        ],
        formulaImpact: '6 Qubits (65 stanów) | Predykcja zagrożeń +94%',
        vmCommand: 'q-predictor --hack=HACK_06 --qubits=6 --basis-states=65 --horizon=12'
      },
      {
        id: 'HACK_07',
        num: '07',
        name: 'Zero-Knowledge Opt-In Audit',
        domains: 'Człowiek + AI',
        desc: 'Kryptograficzna weryfikacja zgody RODO i integralności bazy bez ujawniania wrażliwych danych osobowych.',
        tacticalEffectPl:
          'W Systemie Informacyjnym egzekwuje pełny reżim Zero-PII; w Super-Inteligencji gwarantuje audytowalność bez wycieku tożsamości; w Super-Procesach Algorytmicznych zatwierdza pakiety do bezpiecznej monetyzacji 55/25/15/5%.',
        tacticalEffectEn:
          'In the Information System it enforces strict Zero-PII compliance; in Super-Intelligence it ensures verifiable auditability without identity leakage; in Super-Algorithmic Processes it clears packets for 55/25/15/5% settlement.',
        operationsPl: [
          '1. Weryfikacja kryptograficznego dowodu ZKP oraz flagi RODO Opt-In.',
          '2. Potwierdzenie usunięcia pól PII przed zapisem pakietu.',
          '3. Wydanie poświadczenia audytowego dla Księgi Rozliczeniowej.'
        ],
        operationsEn: [
          '1. Verifies ZKP attestation and explicit GDPR Opt-In flag.',
          '2. Confirms PII fields are stripped prior to packet sealing.',
          '3. Issues audit receipt for the Immutable Settlement Ledger.'
        ],
        formulaImpact: 'Zero-PII = 100% | ZKP + RODO Verified | Ledger Ready',
        vmCommand: 'zkp-audit --hack=HACK_07 --verify-optin --strip-pii --ledger=55-25-15-5'
      },
      {
        id: 'HACK_08',
        num: '08',
        name: 'Semantic Honey-Token',
        domains: 'Człowiek (Werbalna)',
        desc: 'Tworzenie przynęt informacyjnych opartych na inteligencji językowej wabiących i identyfikujących intruzów.',
        tacticalEffectPl:
          'W Systemie Informacyjnym tworzy semantyczne pułapki wykrywające skanowanie i eksfiltrację; w Super-Inteligencji analizuje wzorce zapytań napastnika; w Super-Procesach Algorytmicznych oznacza próby zakłócenia modelu.',
        tacticalEffectEn:
          'In the Information System it plants semantic decoys to catch probing and exfiltration; in Super-Intelligence it profiles attacker query patterns; in Super-Algorithmic Processes it flags model-poisoning attempts.',
        operationsPl: [
          '1. Wygenerowanie syntetycznych tokenów i wpisów w grafie wiedzy.',
          '2. Nasłuch telemetrii dostępu do przynęt w czasie rzeczywistym.',
          '3. Natychmiastowe odizolowanie sesji, która dotknęła tokenu semantycznego.'
        ],
        operationsEn: [
          '1. Synthesizes semantic honey-tokens inside the knowledge graph.',
          '2. Monitors live access telemetry on decoy nodes.',
          '3. Immediately isolates any session touching a honey-token.'
        ],
        formulaImpact: 'Honey-Tokens ARMED | Wykrycie intruza < 15 ms',
        vmCommand: 'honey-token --hack=HACK_08 --deploy-semantic-decoys --tripwire=strict'
      },
      {
        id: 'HACK_09',
        num: '09',
        name: 'Orbital Telemetry Hardening',
        domains: 'AI + NASA Feed',
        desc: 'Testy penetracyjne łączności satelitarnej i stacji naziemnych przed przejęciem kanału telemetrii.',
        tacticalEffectPl:
          'W Systemie Informacyjnym zabezpiecza łącza orbitalne LEO i kanał Tytan/DSN; w Super-Inteligencji filtruje przekłamania pakietów dalekiego kosmosu; w Super-Procesach Algorytmicznych utrzymuje ciągłość danych nawigacyjnych EDL/LIDAR.',
        tacticalEffectEn:
          'In the Information System it hardens LEO orbital links and Titan/DSN channels; in Super-Intelligence it filters deep-space packet corruption; in Super-Algorithmic Processes it preserves EDL/LIDAR navigation integrity.',
        operationsPl: [
          '1. Weryfikacja sum kontrolnych i podpisów ramek telemetrii orbitalnej.',
          '2. Symulacja zakłóceń propagacji i opóźnień (4–82 min) w piaskownicy.',
          '3. Przełączenie na redundantną ścieżkę kodowania korekcyjnego.'
        ],
        operationsEn: [
          '1. Validates orbital telemetry frame signatures and parity.',
          '2. Simulates propagation noise and 4–82 min delay in sandbox.',
          '3. Engages redundant error-correcting telemetry path.'
        ],
        formulaImpact: 'Orbital Link SECURE | EDL/LIDAR Telemetry Verified',
        vmCommand: 'orbital-harden --hack=HACK_09 --channel=LEO-TITAN-DSN --sandbox-pentest'
      },
      {
        id: 'HACK_10',
        num: '10',
        name: 'Binary Synthesis Forensics',
        domains: 'AI + Człowiek',
        desc: 'Rekonstrukcja uszkodzonych baz danych poprzez syntezę sygnału (1) z tłem referencyjnym (0).',
        tacticalEffectPl:
          'W Systemie Informacyjnym odzyskuje uszkodzone lub niekompletne rekordy; w Super-Inteligencji odbudowuje brakujące gałęzie wnioskowania; w Super-Procesach Algorytmicznych stosuje zasadę (2^N=1)+(2^N=0)=1.',
        tacticalEffectEn:
          'In the Information System it reconstructs corrupted or partial records; in Super-Intelligence it restores broken inference branches; in Super-Algorithmic Processes it applies (2^N=1)+(2^N=0)=1.',
        operationsPl: [
          '1. Lokalizacja luk binarnych i uszkodzonych bloków danych.',
          '2. Odtworzenie sygnału binarnego (1) względem referencyjnego tła (0).',
          '3. Weryfikacja spójności zrekonstruowanego pakietu przed księgowaniem.'
        ],
        operationsEn: [
          '1. Locates binary gaps and corrupted data blocks.',
          '2. Reconstructs binary signal (1) against reference baseline (0).',
          '3. Validates packet consistency prior to ledger commit.'
        ],
        formulaImpact: '(2^N=1)+(2^N=0)=1 | Rekonstrukcja danych +99.4%',
        vmCommand: 'bin-forensics --hack=HACK_10 --synthesize-binary --repair-corrupt-blocks'
      },
      {
        id: 'HACK_11',
        num: '11',
        name: 'Swarm Anomaly Detection',
        domains: 'Zwierzęta + AI',
        desc: 'Algorytmy inteligencji stadnej lokalizujące złośliwe oprogramowanie w rozproszonych sieciach IoT.',
        tacticalEffectPl:
          'W Systemie Informacyjnym wykrywa rozproszone anomalie w sieciach czujników i węzłów brzegowych; w Super-Inteligencji agreguje lokalne sygnały roju w globalny konsensus; w Super-Procesach Algorytmicznych wzmacnia siatkę rozproszoną.',
        tacticalEffectEn:
          'In the Information System it spots distributed anomalies across sensor and edge nodes; in Super-Intelligence it aggregates swarm signals into global consensus; in Super-Algorithmic Processes it strengthens the distributed mesh.',
        operationsPl: [
          '1. Rozproszenie lekkich agentów detekcji po węzłach sieci.',
          '2. Korelacja odchyleń lokalnych metodą konsensusu stadnego (swarm).',
          '3. Odizolowanie zainfekowanego węzła brzegowego bez przerywania pracy sieci.'
        ],
        operationsEn: [
          '1. Deploys lightweight detection agents across mesh nodes.',
          '2. Correlates local deviations via swarm consensus.',
          '3. Isolates anomalous edge nodes without dropping mesh traffic.'
        ],
        formulaImpact: 'Swarm Consensus ACTIVE | Edge Isolation < 20 ms',
        vmCommand: 'swarm-detect --hack=HACK_11 --consensus=quorum-vote'
      },
      {
        id: 'HACK_12',
        num: '12',
        name: 'Pro Publico Bono Patching',
        domains: 'Wszystkie 4 Domeny',
        desc: 'Automatyczne wdrażanie łatek bezpieczeństwa dla NGO, organizacji wyznaniowych i edukacyjnych w Poznaniu.',
        tacticalEffectPl:
          'W Systemie Informacyjnym dystrybuuje zweryfikowane poprawki do węzłów dobra publicznego; w Super-Inteligencji priorytetyzuje ochronę instytucji non-profit; w Super-Procesach Algorytmicznych domyka cykl rozliczeniowy 25% Pro Publico Bono.',
        tacticalEffectEn:
          'In the Information System it pushes verified patches to public-good nodes; in Super-Intelligence it prioritizes non-profit protection; in Super-Algorithmic Processes it completes the 25% Pro Publico Bono settlement loop.',
        operationsPl: [
          '1. Pakietowanie przetestowanych łatek bezpieczeństwa i reguł filtrujących.',
          '2. Dystrybucja do węzłów NGO, edukacyjnych i społecznych (Poznań Hub).',
          '3. Raportowanie wpływu w puli 25% Pro Publico Bono.'
        ],
        operationsEn: [
          '1. Packages validated security patches and filtering rules.',
          '2. Distributes updates to NGO, educational, and public nodes (Poznań Hub).',
          '3. Logs impact under the 25% Pro Publico Bono pool.'
        ],
        formulaImpact: '25% Pro Publico Bono | Auto-Patch Poznań Hub ON',
        vmCommand: 'ppb-patch --hack=HACK_12 --hub=poznan --push-verified-patches'
      }
    ],
    []
  );

  const [executedHacks, setExecutedHacks] = useState(['HACK_01', 'HACK_02', 'HACK_06', 'HACK_09', 'HACK_12']);
  const [inspectedHackId, setInspectedHackId] = useState('HACK_01');
  const [connectorCopied, setConnectorCopied] = useState('');
  const [consoleFilterHackId, setConsoleFilterHackId] = useState('ALL');
  const [tacticalConsoleLogs, setTacticalConsoleLogs] = useState(() => [
    {
      id: 'init-log-01',
      timestamp: '22:40:01 UTC',
      hackId: 'HACK_01',
      hackNum: '01',
      hackName: 'Entropy Zeroing (2^N = 0)',
      actionType: 'ACTIVE_BASELINE',
      command: 'titan-vm --hack=HACK_01 --zero-entropy --enforce-2n0 --target=ingress-mesh',
      delta: '2^N -> 0 | H_out <= 0.01',
      summaryPl:
        'System Informacyjny: odcięto szum wejściowy | Super-Inteligencja: czysty wektor wejściowy | Super-Procesy: P_comp ustabilizowane.',
      summaryEn:
        'Info System: ingress noise purged | Super-Intelligence: clean input vector | Super-Processes: P_comp stabilized.'
    },
    {
      id: 'init-log-02',
      timestamp: '22:40:04 UTC',
      hackId: 'HACK_02',
      hackNum: '02',
      hackName: 'Lattice Shield Injection (2^5)',
      actionType: 'ACTIVE_BASELINE',
      command: 'titan-pqc --hack=HACK_02 --inject-lattice=2^5 --states=64 --mode=hardened',
      delta: 'L_k = 5 (64 stany) | PQC ON',
      summaryPl:
        'System Informacyjny: kanały w kratach 2^5 | Super-Inteligencja: ochrona wag i kontekstu | Super-Procesy: 64 stany bazowe.',
      summaryEn:
        'Info System: 2^5 lattice links | Super-Intelligence: weight & context shield | Super-Processes: 64 basis states.'
    }
  ]);

  const inspectedHack = useMemo(
    () => twelveLegalHacks.find((h) => h.id === inspectedHackId) || twelveLegalHacks[0],
    [twelveLegalHacks, inspectedHackId]
  );

  const appendTacticalConsoleLog = (hack, actionType, nextActiveState) => {
    const nowTime = new Date().toISOString().substring(11, 19) + ' UTC';
    const stateTag =
      actionType === 'TOGGLE'
        ? nextActiveState
          ? isPl
            ? 'AKTYWOWANO'
            : 'ACTIVATED'
          : isPl
          ? 'DEZAKTYWOWANO'
          : 'DEACTIVATED'
        : actionType === 'SCAN'
        ? isPl
          ? 'AUDYT TAKTYCZNY'
          : 'TACTICAL AUDIT'
        : isPl
        ? 'INSPEKCJA W KONSOLI'
        : 'CONSOLE INSPECT';

    const newEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: nowTime,
      hackId: hack.id,
      hackNum: hack.num,
      hackName: hack.name,
      actionType: stateTag,
      command: hack.vmCommand,
      delta: hack.formulaImpact,
      summaryPl: hack.tacticalEffectPl,
      summaryEn: hack.tacticalEffectEn
    };

    setTacticalConsoleLogs((prev) => [newEntry, ...prev.slice(0, 59)]);
  };

  const handleInspectHack = (hack) => {
    setInspectedHackId(hack.id);
    appendTacticalConsoleLog(hack, 'INSPECT', executedHacks.includes(hack.id));
  };

  const toggleHackExecution = (hackId) => {
    const hackObj = twelveLegalHacks.find((h) => h.id === hackId);
    const currentlyActive = executedHacks.includes(hackId);
    const nextActive = !currentlyActive;

    setInspectedHackId(hackId);
    setExecutedHacks((prev) => (currentlyActive ? prev.filter((id) => id !== hackId) : [...prev, hackId]));

    if (hackObj) {
      appendTacticalConsoleLog(hackObj, 'TOGGLE', nextActive);
    }
  };

  const handleRunAllActiveHacksScan = () => {
    const targets =
      executedHacks.length > 0
        ? twelveLegalHacks.filter((h) => executedHacks.includes(h.id))
        : [inspectedHack];
    const nowTime = new Date().toISOString().substring(11, 19) + ' UTC';

    const scanEntries = targets.map((hack, idx) => ({
      id: `scan-${Date.now()}-${idx}`,
      timestamp: nowTime,
      hackId: hack.id,
      hackNum: hack.num,
      hackName: hack.name,
      actionType: isPl ? 'SKAN PEŁNY' : 'FULL SCAN',
      command: hack.vmCommand,
      delta: hack.formulaImpact,
      summaryPl: hack.tacticalEffectPl,
      summaryEn: hack.tacticalEffectEn
    }));

    setTacticalConsoleLogs((prev) => [...scanEntries.reverse(), ...prev.slice(0, 59)]);
  };

  const tacticalReadiness = useMemo(() => {
    const activeCount = executedHacks.length;
    const readinessPct = Math.min(100, Math.round((activeCount / 12) * 100));
    const tacticalBonusMultiplier = +(1 + activeCount * 0.045).toFixed(2);
    const estimatedBoostedRTask = +(symbioValuation.rTaskTotal * tacticalBonusMultiplier).toFixed(2);
    return {
      activeCount,
      readinessPct,
      tacticalBonusMultiplier,
      estimatedBoostedRTask
    };
  }, [executedHacks.length, symbioValuation.rTaskTotal]);

  const visibleConsoleLogs = useMemo(() => {
    if (consoleFilterHackId === 'ALL') return tacticalConsoleLogs;
    return tacticalConsoleLogs.filter((entry) => entry.hackId === consoleFilterHackId);
  }, [tacticalConsoleLogs, consoleFilterHackId]);

  const wocPayloadJson = useMemo(() => {
    return JSON.stringify(
      {
        endpoint: 'POST /api/v1/connectors/woc/submit-defense',
        system: 'MISSION TITAN / SYMBIO-NET',
        mission_id: 'WOC-CTF-2034-TITAN-884',
        operator_node: `${activePassenger.id} (${activePassenger.name})`,
        quantum_register_state: {
          qubits_active: 6,
          basis_state_index: symbioValuation.qubitBasisStates,
          lattice_security_level: latticeLevelLk
        },
        astro_neuro_grav_core: {
          M_b_global: orbitalTelemetry.mBase,
          F_f_global_units_per_sec: Math.round(orbitalTelemetry.fFlow),
          P_comp_global_ops_per_sec: `${orbitalTelemetry.pCompMantissa}e+${orbitalTelemetry.pCompExponent}`,
          compression_2_pow_N: compressionZeroActive ? 0 : 1
        },
        magic_multiplier_engine: {
          M_magic: magicMultiplierEngine.mMagic,
          resonance_tier: magicMultiplierEngine.resonanceTier
        },
        executed_hacks: executedHacks,
        pro_publico_bono_patch_generated: true
      },
      null,
      2
    );
  }, [
    activePassenger,
    symbioValuation,
    latticeLevelLk,
    orbitalTelemetry,
    compressionZeroActive,
    magicMultiplierEngine,
    executedHacks
  ]);

  const nasaPayloadJson = useMemo(() => {
    return JSON.stringify(
      {
        endpoint: 'POST /api/v1/connectors/nasa/orbital-telemetry',
        system: 'MISSION TITAN / SYMBIO-NET',
        mission_id: 'NASA-DRAGONFLY-TITAN-2034',
        designated_commander: `${activePassenger.name} (${activePassenger.seat})`,
        satellite_feed_id: 'DRAGONFLY-SHANGRI-LA-HGA-01',
        lattice_cipher_tier: latticeLevelLk,
        symbiosis_matrix: {
          D1_human_biometrics_opt_in: d1Human,
          D2_ai_6qubit_predictor: d2Ai,
          D3_animal_magnetoreception_model: d3Animal,
          D4_plant_bioelectricity_response: d4Biosphere,
          full_symbiosis_multiplier: +symbioValuation.mSymb.toFixed(2),
          magic_multiplier: +symbioValuation.mMagic.toFixed(2)
        },
        monetization_settlement_pln: {
          total_value_R_task: +symbioValuation.rTaskTotal.toFixed(2),
          operator_share_55_pct: +symbioValuation.shareParticipant55.toFixed(2),
          pro_publico_bono_25_pct: +symbioValuation.shareProPublico25.toFixed(2)
        },
        executed_hacks: executedHacks
      },
      null,
      2
    );
  }, [activePassenger, latticeLevelLk, d1Human, d2Ai, d3Animal, d4Biosphere, symbioValuation, executedHacks]);

  const handleCopyPayload = (label, content) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(content);
      }
    } catch (e) {
      // Ignoruj ograniczenia schowka w środowiskach bez uprawnień
    }
    setConnectorCopied(label);
    setTimeout(() => setConnectorCopied(''), 3000);
  };

  // --------------------------------------------------------------------------
  // 5. KARTA POKŁADOWA 3D, ZAŁOGA, TRAJEKTORIA, KOKPIT, LAB, EDL, KOPILOT AI
  // --------------------------------------------------------------------------
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(activePassenger.name);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const cardRef = useRef(null);

  useEffect(() => {
    setTempName(activePassenger.name);
  }, [activePassenger.id, activePassenger.name]);

  const [missionProgress, setMissionProgress] = useState(24);
  const [isPlayingTrajectory, setIsPlayingTrajectory] = useState(false);

  const [rotorsActive, setRotorsActive] = useState(true);
  const [targetAltitude, setTargetAltitude] = useState(420);
  const [currentAltitude, setCurrentAltitude] = useState(420);
  const [selectedZone, setSelectedZone] = useState('shangri-la');
  const [mmrtgPower, setMmrtgPower] = useState(94);
  const [discoveredSamples, setDiscoveredSamples] = useState([
    {
      id: 'init-1',
      zone: 'Shangri-La Dune Field',
      compound: 'Tholins (Organic Heteropolymers)',
      formula: 'CₓHᵧN₂',
      significance: 'Bogate w azot aerozole organiczne syntetyzowane w górnej atmosferze Tytana.'
    }
  ]);

  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioCtxRef = useRef(null);

  const titanZones = useMemo(
    () => ({
      'shangri-la': {
        name: 'Shangri-La Dune Field',
        coords: '10.2° S, 165.4° W',
        temp: '-179.2 °C',
        pressure: '1.46 atm',
        terrainDesc: 'Rozległe równikowe pola wydmowe złożone z ciemnych ziaren węglowodorów i tolinów.',
        sample: {
          compound: 'Benzen i wielopierścieniowe węglowodory aromatyczne (WWA)',
          formula: 'C₆H₆ / C₁₀H₈',
          significance: 'Pierścienie aromatyczne kluczowe dla złożonej chemii prebiotycznej.'
        }
      },
      'selk-crater': {
        name: 'Selk Impact Crater',
        coords: '7.0° N, 199.0° W',
        temp: '-179.5 °C',
        pressure: '1.45 atm',
        terrainDesc: 'Krater uderzeniowy o średnicy ~90 km, gdzie ciekła woda mieszała się ze związkami organicznymi.',
        sample: {
          compound: 'Aminokwasy (Glicyna i Alanina)',
          formula: 'NH₂CH₂COOH',
          significance: 'Podstawowe prekursory peptydów i białek w badaniach astrobiologicznych.'
        }
      },
      'kraken-shore': {
        name: 'Kraken Mare Shoreline',
        coords: '68.0° N, 310.0° W',
        temp: '-180.1 °C',
        pressure: '1.47 atm',
        terrainDesc: 'Strefa brzegowa największego morza ciekłego metanu i etanu na Tytanie (>300 m głębokości).',
        sample: {
          compound: 'Akrylonitryl (Prekursor Azotosomów)',
          formula: 'C₃H₃N',
          significance: 'Związek zdolny do tworzenia błon komórkowych w kriogenicznym ciekłym metanie.'
        }
      }
    }),
    []
  );

  // Kopilot AI TITAN-CORE
  const [aiMessages, setAiMessages] = useState(() => [
    {
      id: 'welcome-ai',
      sender: 'ai',
      timestamp: '2026-12-02 21:25:00 UTC',
      text: `MISSION TITAN • TITAN-CORE & SYMBIO-NET Super-AI online. Witaj, ${activePassenger.role}: ${activePassenger.name} (${activePassenger.seat}). Moc obliczeniowa P = ${orbitalTelemetry.pCompMantissa} × 10^${orbitalTelemetry.pCompExponent} op/s przy kompresji 2^N = 0.`
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = officialLang;
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setIsListeningSpeech(false);
        if (transcript) handleSendAiCommand(transcript);
      };
      recognition.onerror = () => setIsListeningSpeech(false);
      recognition.onend = () => setIsListeningSpeech(false);
      recognitionRef.current = recognition;
    } catch (e) {
      // Ignoruj brak wsparcia Web Speech API
    }
  });

  const handleSendAiCommand = (customText) => {
    const textToSend = (customText ?? aiInput).trim();
    if (!textToSend) return;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    const q = textToSend.toLowerCase();
    const isPayPalQuery = q.includes('paypal') || q.includes('wypłat') || q.includes('wyplat') || q.includes('saldo');
    const isMinerQuery =
      q.includes('kopark') ||
      q.includes('maszyn') ||
      q.includes('vm') ||
      q.includes('miner') ||
      q.includes('pakiet') ||
      q.includes('urobek') ||
      q.includes('przychód') ||
      q.includes('przychod') ||
      q.includes('zanonimiz') ||
      q.includes('anomali');

    const reply = isPayPalQuery
      ? isPl
        ? `Panel Wypłat PayPal dla ${passengerName}: dostępne saldo wynosi ${payoutBalanceSummary.availablePln.toFixed(
            2
          )} PLN (${payoutBalanceSummary.availableInSelectedCurrency.toFixed(
            2
          )} ${paypalCurrency}), zrealizowano ${payoutHistory.length} wypłat (${payoutBalanceSummary.totalWithdrawnPln.toFixed(
            2
          )} PLN).`
        : `PayPal Payout Panel for ${passengerName}: available balance is ${payoutBalanceSummary.availablePln.toFixed(
            2
          )} PLN (${payoutBalanceSummary.availableInSelectedCurrency.toFixed(2)} ${paypalCurrency}).`
      : isMinerQuery
      ? isPl
        ? `Status Maszyny Wirtualnej & Koparki Anomalii Człowieka dla ${passengerName}: ${
            minerActive ? 'AKTYWNA' : 'WSTRZYMANA'
          } (${minerMode.toUpperCase()}, M_magic = ${magicMultiplierEngine.mMagic.toFixed(2)}x). Wygenerowano ${
            minerStats.count
          } pakietów ZERO-PII o wartości ${minerStats.totalPln.toFixed(
            2
          )} PLN (55% operator: ${minerStats.operator55Pln.toFixed(2)} PLN, 25% Pro Publico Bono: ${minerStats.proPublico25Pln.toFixed(
            2
          )} PLN).`
        : `Mission Titan VM & Human Anomaly Miner Status for ${passengerName}: ${
            minerActive ? 'ACTIVE' : 'PAUSED'
          } (${minerMode.toUpperCase()}, M_magic = ${magicMultiplierEngine.mMagic.toFixed(2)}x). Mined ${
            minerStats.count
          } ZERO-PII packets worth ${minerStats.totalPln.toFixed(2)} PLN.`
      : isPl
      ? `Raport TITAN-CORE & MISSION TITAN dla ${passengerName}: R_task = ${symbioValuation.rTaskTotal.toFixed(
          2
        )} PLN, M_symb = ${symbioValuation.mSymb.toFixed(2)}x, M_magic = ${magicMultiplierEngine.mMagic.toFixed(
          2
        )}x, moc obliczeniowa P = ${orbitalTelemetry.pCompMantissa} × 10^${
          orbitalTelemetry.pCompExponent
        } op/s, wysokość nad ${titanZones[selectedZone].name}: ${currentAltitude} m.`
      : `TITAN-CORE Report for ${passengerName}: R_task = ${symbioValuation.rTaskTotal.toFixed(
          2
        )} PLN, M_symb = ${symbioValuation.mSymb.toFixed(2)}x, M_magic = ${magicMultiplierEngine.mMagic.toFixed(
          2
        )}x, altitude over ${titanZones[selectedZone].name}: ${currentAltitude} m.`;

    setAiMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', timestamp: now, text: textToSend },
      { id: `a-${Date.now() + 1}`, sender: 'ai', timestamp: now, text: reply }
    ]);
    if (!customText) setAiInput('');

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(reply);
        utt.lang = officialLang;
        window.speechSynthesis.speak(utt);
      } catch (e) {
        // Ignoruj ograniczenia syntezy mowy
      }
    }
  };

  // Zarządzanie załogą
  const [crewSearch, setCrewSearch] = useState('');
  const [editingCrewId, setEditingCrewId] = useState(null);
  const [newCrewName, setNewCrewName] = useState('');
  const [newCrewRole, setNewCrewRole] = useState('Quantum Avionics Engineer');
  const [newCrewSeat, setNewCrewSeat] = useState('');
  const [newCrewWeight, setNewCrewWeight] = useState(80);
  const [newCrewNote, setNewCrewNote] = useState('');
  const [crewFeedback, setCrewFeedback] = useState('');

  const handleAddOrUpdatePassenger = (e) => {
    e.preventDefault();
    if (!newCrewName.trim()) return;
    if (editingCrewId) {
      setPassengers((prev) =>
        prev.map((p) =>
          p.id === editingCrewId
            ? {
                ...p,
                name: newCrewName.trim(),
                role: newCrewRole.trim() || 'Authorized Mission Passenger',
                seat: newCrewSeat.trim() || p.seat,
                weightKg: Math.max(30, Math.min(180, Number(newCrewWeight) || 80)),
                note: newCrewNote.trim() || 'Zweryfikowany wpis telemetrii MISSION TITAN & SYMBIO-NET.'
              }
            : p
        )
      );
      setEditingCrewId(null);
      setCrewFeedback(`Zaktualizowano wpis załoganta: ${newCrewName.trim()}`);
    } else {
      const nextNum = String(passengers.length + 1).padStart(3, '0');
      const newId = `MT-2028-${nextNum}`;
      const assignedSeat = newCrewSeat.trim() || `POD-0${passengers.length + 1} / SEAT A${passengers.length + 1}`;
      const created = {
        id: newId,
        name: newCrewName.trim(),
        callsign: newCrewName.trim().toUpperCase(),
        role: newCrewRole.trim() || 'Authorized Mission Passenger',
        seat: assignedSeat,
        weightKg: Math.max(30, Math.min(180, Number(newCrewWeight) || 80)),
        note: newCrewNote.trim() || `Uczestnik misji MISSION TITAN & NASA Dragonfly (${assignedSeat}).`,
        theme: 'classic',
        status: 'BOARDED / ZKP VERIFIED',
        isPrimary: false
      };
      setPassengers((prev) => [...prev, created]);
      setActivePassengerId(newId);
      setCrewFeedback(`Dodano uczestnika misji: ${created.name} (${assignedSeat})`);
    }
    setNewCrewName('');
    setNewCrewSeat('');
    setNewCrewNote('');
    setTimeout(() => setCrewFeedback(''), 4000);
  };

  // Krio-Lab DraMS 3D
  const [selectedBioSample, setSelectedBioSample] = useState('azotosomes');
  const [laserFiring, setLaserFiring] = useState(false);
  const [laserEnergy] = useState(75);
  const [spectrumRevealed, setSpectrumRevealed] = useState(true);

  const bioSamplesCatalog = useMemo(
    () => ({
      azotosomes: {
        name: 'Azotosomy (C₃H₃N)',
        formula: 'C₃H₃N',
        molarMass: '53.06 g/mol',
        insight: 'Akrylonitryl tworzy elastyczne błony dwuwarstwowe stabilne w ciekłym metanie (-179.5 °C).',
        peaks: [
          { mz: 26, intensity: 68, label: 'CN⁺' },
          { mz: 27, intensity: 84, label: 'HCN⁺' },
          { mz: 53, intensity: 98, label: 'C₃H₃N⁺' },
          { mz: 79, intensity: 45, label: 'Klaster' }
        ]
      },
      glycine: {
        name: 'Glicyna / Krater Selk',
        formula: 'C₂H₅NO₂',
        molarMass: '75.07 g/mol',
        insight: 'Najprostszy aminokwas – fundament chemii prebiotycznej w kraterze Selk.',
        peaks: [
          { mz: 30, intensity: 95, label: 'CH₂NH₂⁺' },
          { mz: 44, intensity: 62, label: 'COO⁺' },
          { mz: 75, intensity: 88, label: 'Gly⁺' },
          { mz: 102, intensity: 40, label: 'Dimery' }
        ]
      },
      tholins: {
        name: 'Toliny Atmosferyczne',
        formula: 'CₓHᵧN₂',
        molarMass: '180–650+ Da',
        insight: 'Złożone heteropolimery organiczne powstające w stratosferze Tytana.',
        peaks: [
          { mz: 39, intensity: 72, label: 'C₃H₃⁺' },
          { mz: 65, intensity: 66, label: 'C₅H₅⁺' },
          { mz: 91, intensity: 92, label: 'C₇H₇⁺' },
          { mz: 115, intensity: 79, label: 'C₉H₇⁺' }
        ]
      }
    }),
    []
  );

  // Symulator EDL i LIDAR 3D
  const [edlRunning, setEdlRunning] = useState(false);
  const [edlStage, setEdlStage] = useState('ENTRY');
  const [edlAltitude, setEdlAltitude] = useState(120000);
  const [edlVelocity, setEdlVelocity] = useState(7200);
  const [edlTerrainOffset, setEdlTerrainOffset] = useState(0);
  const [edlLog, setEdlLog] = useState('Gotowość do wejścia w atmosferę Tytana (120 km) z aktywnym LIDAR 3D.');

  useEffect(() => {
    if (!edlRunning) return;
    const timer = setInterval(() => {
      setEdlAltitude((prev) => {
        if (prev <= 0) {
          setEdlRunning(false);
          setEdlVelocity(0);
          setEdlStage(Math.abs(edlTerrainOffset) <= 22 ? 'LANDED' : 'ABORTED');
          setEdlLog(
            Math.abs(edlTerrainOffset) <= 22
              ? `LĄDOWANIE POTWIERDZONE w Dolinie Shangri-La. Dowódca ${passengerName} bezpieczny na powierzchni Tytana.`
              : 'OSTRZEŻENIE LIDAR: Zbyt duże nachylenie wydmy. Skoryguj przesunięcie boczne bliżej 0m.'
          );
          return 0;
        }
        const next = Math.max(0, prev - 5000);
        if (next > 60000) {
          setEdlStage('ENTRY');
          setEdlVelocity(Math.max(1200, Math.round((next / 120000) * 7200)));
        } else if (next > 15000) {
          setEdlStage('DROGUE');
          setEdlVelocity(340);
        } else {
          setEdlStage('POWERED_DESCENT');
          setEdlVelocity(12);
        }
        return next;
      });
    }, 180);
    return () => clearInterval(timer);
  }, [edlRunning, edlTerrainOffset, passengerName]);

  // Trajektoria 2028-2034
  useEffect(() => {
    if (!isPlayingTrajectory) return;
    const interval = setInterval(() => {
      setMissionProgress((prev) => {
        if (prev >= 100) {
          setIsPlayingTrajectory(false);
          return 100;
        }
        return +(prev + 0.5).toFixed(1);
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isPlayingTrajectory]);

  // Kokpit Oktokoptera
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAltitude((prev) => {
        if (!rotorsActive) return prev > 0 ? Math.max(0, prev - 25) : 0;
        const diff = targetAltitude - prev;
        return Math.abs(diff) < 3 ? targetAltitude : Math.round(prev + diff * 0.25);
      });
      setMmrtgPower((prev) =>
        rotorsActive && currentAltitude > 0
          ? Math.max(20, +(prev - 0.05).toFixed(1))
          : Math.min(100, +(prev + 0.1).toFixed(1))
      );
    }, 180);
    return () => clearInterval(timer);
  }, [rotorsActive, targetAltitude, currentAltitude]);

  // Atestacja SHA-256
  const [cryptoHash, setCryptoHash] = useState('');

  useEffect(() => {
    const computeSha256 = async () => {
      const rawData = `MISSION-TITAN|SYMBIO-NET|${activePassenger.id}|${passengerName}|${activePassenger.seat}|M_SYMB:${symbioValuation.mSymb.toFixed(
        2
      )}|M_MAGIC:${magicMultiplierEngine.mMagic.toFixed(2)}|P_COMP:${orbitalTelemetry.pCompMantissa}e${
        orbitalTelemetry.pCompExponent
      }`;
      try {
        if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
          const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(rawData));
          setCryptoHash(
            Array.from(new Uint8Array(buf))
              .map((b) => b.toString(16).padStart(2, '0'))
              .join('')
          );
        }
      } catch (e) {
        // Ignoruj brak Web Crypto
      }
    };
    computeSha256();
  }, [
    passengerName,
    activePassenger,
    symbioValuation.mSymb,
    magicMultiplierEngine.mMagic,
    orbitalTelemetry.pCompMantissa,
    orbitalTelemetry.pCompExponent
  ]);

  const splitPassengerLines = (fullName) => {
    const cleaned = String(fullName || 'Krzysztof Marszalek').trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length <= 1) return [cleaned, ''];
    if (parts.length === 2) return [parts[0], parts[1]];
    const mid = Math.ceil(parts.length / 2);
    return [parts.slice(0, mid).join(' '), parts.slice(mid).join(' ')];
  };

  const drawDragonflyCanvasGraphic = (ctx, cx, cy, scale = 1) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const rotors = [
      { x: -64, y: -14, rx: 34, ry: 9 },
      { x: -16, y: -32, rx: 32, ry: 8.5 },
      { x: 46, y: -34, rx: 32, ry: 8.5 },
      { x: 78, y: -10, rx: 34, ry: 9 },
      { x: -48, y: 16, rx: 34, ry: 9 },
      { x: 18, y: 20, rx: 36, ry: 9.5 }
    ];

    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 4;
    rotors.forEach((r) => {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();
    });

    const bodyGrad = ctx.createLinearGradient(-55, -24, 65, 26);
    bodyGrad.addColorStop(0, '#CBD5E1');
    bodyGrad.addColorStop(0.5, '#F8FAFC');
    bodyGrad.addColorStop(1, '#64748B');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-48, -16, 86, 30, 10);
    ctx.fill();
    ctx.stroke();

    const noseGrad = ctx.createLinearGradient(28, -22, 68, 22);
    noseGrad.addColorStop(0, '#E2E8F0');
    noseGrad.addColorStop(0.6, '#94A3B8');
    noseGrad.addColorStop(1, '#475569');
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.roundRect(26, -20, 40, 38, [8, 16, 14, 8]);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.moveTo(-46, -12);
    ctx.lineTo(-68, -28);
    ctx.lineTo(-56, -6);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-24, 14);
    ctx.lineTo(-32, 28);
    ctx.lineTo(28, 30);
    ctx.lineTo(36, 18);
    ctx.stroke();

    rotors.forEach((r) => {
      const rGrad = ctx.createRadialGradient(r.x, r.y, 2, r.x, r.y, r.rx);
      rGrad.addColorStop(0, 'rgba(255,255,255,0.12)');
      rGrad.addColorStop(0.75, 'rgba(226,232,240,0.35)');
      rGrad.addColorStop(1, 'rgba(245,158,11,0.05)');
      ctx.fillStyle = rGrad;
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.rx, r.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  };

  const handleDownloadBoardingPassPng = (targetPassenger = activePassenger) => {
    if (typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 620;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stubWidth = 445;
    const mainX = stubWidth;
    const mainWidth = canvas.width - stubWidth;

    const leftSky = ctx.createLinearGradient(0, 0, 0, 440);
    leftSky.addColorStop(0, '#5a260b');
    leftSky.addColorStop(0.42, '#c86419');
    leftSky.addColorStop(0.78, '#f09d38');
    leftSky.addColorStop(1, '#8c3b10');
    ctx.fillStyle = leftSky;
    ctx.fillRect(0, 0, stubWidth, canvas.height);

    ctx.fillStyle = '#2d1407';
    ctx.beginPath();
    ctx.moveTo(0, 390);
    ctx.quadraticCurveTo(150, 355, 310, 382);
    ctx.quadraticCurveTo(390, 392, stubWidth, 370);
    ctx.lineTo(stubWidth, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#1b0c04';
    ctx.beginPath();
    ctx.moveTo(0, 435);
    ctx.quadraticCurveTo(210, 410, stubWidth, 455);
    ctx.lineTo(stubWidth, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 232, 190, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(26, 175);
    ctx.lineTo(18, 175);
    ctx.lineTo(18, 445);
    ctx.lineTo(26, 445);
    ctx.stroke();

    ctx.translate(42, 435);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#f8e6cc';
    ctx.font = '600 15px sans-serif';
    ctx.fillText('DRAGONFLY BOARDING PASS', 0, 0);
    ctx.restore();

    const logoCenterX = 242;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(logoCenterX - 10, 96);
    ctx.lineTo(logoCenterX - 66, 84);
    ctx.lineTo(logoCenterX - 48, 102);
    ctx.lineTo(logoCenterX - 12, 104);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(logoCenterX + 10, 96);
    ctx.lineTo(logoCenterX + 66, 84);
    ctx.lineTo(logoCenterX + 48, 102);
    ctx.lineTo(logoCenterX + 12, 104);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(logoCenterX, 74);
    ctx.lineTo(logoCenterX + 8, 96);
    ctx.lineTo(logoCenterX, 134);
    ctx.lineTo(logoCenterX - 8, 96);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = '#fff7ed';
    ctx.font = '800 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DRAGONFLY', logoCenterX, 168);

    const qrBoxSize = 186;
    const qrBoxX = logoCenterX - qrBoxSize / 2;
    const qrBoxY = 202;
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);

    const cells = 17;
    const pad = 12;
    const cellSize = (qrBoxSize - pad * 2) / cells;
    let seed = 0;
    const seedStr = `${targetPassenger.name}-${targetPassenger.id}`;
    for (let i = 0; i < seedStr.length; i++) {
      seed = (seed * 31 + seedStr.charCodeAt(i)) % 100000;
    }

    ctx.fillStyle = '#1c1917';
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const inFinderTL = r < 5 && c < 5;
        const inFinderTR = r < 5 && c >= cells - 5;
        const inFinderBL = r >= cells - 5 && c < 5;
        let dark = false;
        if (inFinderTL || inFinderTR || inFinderBL) {
          const lr = inFinderBL ? r - (cells - 5) : r;
          const lc = inFinderTR ? c - (cells - 5) : c;
          const border = lr === 0 || lr === 4 || lc === 0 || lc === 4;
          const center = lr >= 1 && lr <= 3 && lc >= 1 && lc <= 3;
          dark = border || center;
        } else {
          const val = Math.abs(Math.sin(seed + r * 23 + c * 41));
          dark = val > 0.47;
        }
        if (dark) {
          ctx.fillRect(
            qrBoxX + pad + c * cellSize,
            qrBoxY + pad + r * cellSize,
            Math.ceil(cellSize - 0.6),
            Math.ceil(cellSize - 0.6)
          );
        }
      }
    }

    ctx.fillStyle = '#fff7ed';
    ctx.font = '700 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('nasa.gov', logoCenterX, 434);
    ctx.font = '500 17px sans-serif';
    ctx.fillText('nasa.gov/dragonfly', logoCenterX, 460);

    const rightGrad = ctx.createLinearGradient(mainX, 0, canvas.width, canvas.height);
    rightGrad.addColorStop(0, '#edd0b6');
    rightGrad.addColorStop(0.55, '#dfb28c');
    rightGrad.addColorStop(1, '#c58d60');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(mainX, 0, mainWidth, canvas.height);

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#8a4b1e';
    ctx.beginPath();
    ctx.moveTo(mainX, 340);
    ctx.quadraticCurveTo(mainX + 260, 290, mainX + 520, 345);
    ctx.quadraticCurveTo(mainX + 740, 385, canvas.width, 320);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(mainX, canvas.height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const contentX = mainX + 44;
    const meatballX = contentX + 34;
    const meatballY = 66;
    ctx.fillStyle = '#0B3D91';
    ctx.beginPath();
    ctx.arc(meatballX, meatballY, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FC3D21';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(meatballX - 28, meatballY + 8);
    ctx.quadraticCurveTo(meatballX, meatballY - 22, meatballX + 29, meatballY - 6);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 17px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NASA', meatballX, meatballY + 6);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#18181b';
    ctx.font = '500 22px sans-serif';
    ctx.fillText('National Aeronautics and Space Administration', contentX + 82, meatballY + 7);

    const [line1, line2] = splitPassengerLines(targetPassenger.name);
    ctx.fillStyle = '#09090b';
    ctx.font = '800 54px sans-serif';
    ctx.fillText(line1, contentX, 178);
    if (line2) {
      ctx.fillText(line2, contentX, 238);
    }

    drawDragonflyCanvasGraphic(ctx, canvas.width - 210, 175, 1.45);

    const specTopY = 306;
    ctx.fillStyle = '#18181b';
    ctx.font = '800 16px sans-serif';
    ctx.fillText('TYPE:', contentX, specTopY);
    ctx.font = '500 16px sans-serif';
    ctx.fillText('ROTORCRAFT', contentX + 54, specTopY);

    ctx.font = '800 16px sans-serif';
    ctx.fillText('LAUNCH VEHICLE:', contentX, specTopY + 26);
    ctx.font = '500 16px sans-serif';
    ctx.fillText('SPACEX  FALCON HEAVY', contentX + 158, specTopY + 26);

    ctx.font = '800 16px sans-serif';
    ctx.fillText('MISSION:', contentX, specTopY + 52);
    ctx.font = '500 16px sans-serif';
    ctx.fillText("TO EXPLORE TITAN'S UNIQUE", contentX + 84, specTopY + 52);
    ctx.fillText('ENVIRONMENT AND CHEMISTRY', contentX + 84, specTopY + 74);

    const dividerX = mainX + 522;
    ctx.strokeStyle = 'rgba(24, 24, 27, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(dividerX, specTopY - 12);
    ctx.lineTo(dividerX, specTopY + 84);
    ctx.stroke();

    const dimX = dividerX + 20;
    ctx.font = '800 16px sans-serif';
    ctx.fillText('DIMENSIONS:', dimX, specTopY);
    ctx.font = '500 16px sans-serif';
    ctx.fillText('12.5 FT (3.85 M) LONG', dimX, specTopY + 26);
    ctx.fillText('12.5 FT (3.85 M) WIDE', dimX, specTopY + 50);
    ctx.fillText('5.5 FT (1.75 M) TALL', dimX, specTopY + 74);

    const routeY = 442;
    ctx.fillStyle = '#18181b';
    ctx.font = '800 14px sans-serif';
    ctx.fillText('EARTH', contentX, routeY + 5);

    const earthX = contentX + 74;
    const earthGrad = ctx.createRadialGradient(earthX - 4, routeY - 4, 2, earthX, routeY, 18);
    earthGrad.addColorStop(0, '#60a5fa');
    earthGrad.addColorStop(0.6, '#1d4ed8');
    earthGrad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = earthGrad;
    ctx.beginPath();
    ctx.arc(earthX, routeY, 18, 0, Math.PI * 2);
    ctx.fill();

    const lineStartX = earthX + 28;
    const lineEndX = canvas.width - 148;
    ctx.save();
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = 'rgba(24, 24, 27, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lineStartX, routeY);
    ctx.lineTo(lineEndX, routeY);
    ctx.stroke();
    ctx.restore();

    ctx.font = '800 14px sans-serif';
    ctx.fillText('TITAN', lineEndX + 14, routeY + 5);

    const saturnX = canvas.width - 78;
    ctx.fillStyle = '#d6b48c';
    ctx.beginPath();
    ctx.arc(saturnX + 8, routeY - 2, 16, 0, Math.PI * 2);
    ctx.fill();

    const bottomY = 514;
    ctx.fillStyle = '#3f2e21';
    ctx.font = '700 12px sans-serif';
    ctx.fillText('SCHEDULED', contentX, bottomY);
    ctx.fillText('DEPARTURE', contentX, bottomY + 15);

    ctx.fillStyle = '#18181b';
    ctx.font = '600 28px sans-serif';
    ctx.fillText('JULY', contentX + 94, bottomY + 4);
    ctx.font = '800 28px sans-serif';
    ctx.fillText('2028', contentX + 94, bottomY + 32);

    const midStatX = mainX + 255;
    ctx.fillStyle = '#3f2e21';
    ctx.font = '700 12px sans-serif';
    ctx.fillText('APPROX.', midStatX, bottomY);
    ctx.fillText('MILES', midStatX, bottomY + 15);
    ctx.fillText('TRAVELED', midStatX, bottomY + 30);

    ctx.fillStyle = '#18181b';
    ctx.font = '800 32px sans-serif';
    ctx.fillText('2,200,000,000', midStatX + 82, bottomY + 22);

    const arrStatX = mainX + 615;
    ctx.fillStyle = '#3f2e21';
    ctx.font = '700 12px sans-serif';
    ctx.fillText('ESTIMATED', arrStatX, bottomY);
    ctx.fillText('ARRIVAL', arrStatX, bottomY + 15);

    ctx.fillStyle = '#18181b';
    ctx.font = '800 28px sans-serif';
    ctx.fillText('DEC', arrStatX + 86, bottomY + 4);
    ctx.font = '600 28px sans-serif';
    ctx.fillText('2034', arrStatX + 86, bottomY + 32);

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `boarding-pass-${targetPassenger.name.replace(/[^a-zA-Z0-9_-]+/g, '-')}.png`;
    link.click();
    setExportStatus(`Wyeksportowano bilet urzędowy PNG (1400×620 px) dla ${targetPassenger.name}.`);
    setTimeout(() => setExportStatus(''), 4000);
  };

  const handleDownloadFullJson = () => {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const payload = {
      platform: 'MISSION TITAN — PUBLIC SUPER INFORMATION SYSTEM, SUPER-INTELLIGENCE & ANONYMIZED ANOMALY VM',
      mission: 'NASA Dragonfly (Titan 2028-2034) × SYMBIO-NET',
      activeCommander: activePassenger,
      crewManifest: passengers,
      magicMultiplierEngine,
      astroNeuroGravimetricEngine: {
        M_b_global: orbitalTelemetry.mBase,
        F_f_global: orbitalTelemetry.fFlow,
        P_comp_global: `${orbitalTelemetry.pCompMantissa}e+${orbitalTelemetry.pCompExponent}`,
        compression_2_pow_N: compressionZeroActive ? 0 : 1
      },
      payoutBalanceSummary,
      paypalPayoutHistory: payoutHistory,
      symbioNetLedgerTotals: ledgerTotals,
      recentTransactions: ledgerEntries.slice(0, 10),
      sha256Signature: cryptoHash
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mission-Titan-Full-Report-${activePassenger.name.replace(/[^a-zA-Z0-9_-]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportStatus('Wyeksportowano kompletny raport JSON systemu Mission Titan & SYMBIO-NET.');
    setTimeout(() => setExportStatus(''), 4000);
  };

  const toggleTitanAudio = () => {
    if (!audioEnabled) {
      try {
        if (typeof window === 'undefined') return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = 48;
        const gain = ctx.createGain();
        gain.gain.value = 0.05;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        setAudioEnabled(true);
      } catch (e) {
        // Ignoruj brak dostępu do Web Audio
      }
    } else {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (e) {
          // Ignoruj błąd zamknięcia AudioContext
        }
      }
      setAudioEnabled(false);
    }
  };

  const handleCardMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTilt({
      rotateX: ((y - rect.height / 2) / (rect.height / 2)) * -8,
      rotateY: ((x - rect.width / 2) / (rect.width / 2)) * 8,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100
    });
  };

  const splitChartData = useMemo(
    () => [
      { name: '55% Operator', value: Number(symbioValuation.shareParticipant55) || 0, color: '#F59E0B' },
      { name: '25% Pro Publico', value: Number(symbioValuation.shareProPublico25) || 0, color: '#10B981' },
      { name: '15% AI & API', value: Number(symbioValuation.shareInfraAi15) || 0, color: '#22D3EE' },
      { name: '5% Rezerwa', value: Number(symbioValuation.shareSecurity5) || 0, color: '#A855F7' }
    ],
    [symbioValuation]
  );

  return (
    <MissionErrorBoundary>
      <div className="min-h-screen bg-[#06080d] text-amber-50 font-sans selection:bg-amber-500 selection:text-stone-950 relative overflow-x-hidden">
        <style>{`
          @keyframes spinRotor {
            from { transform: scaleX(1); opacity: 0.85; }
            50% { transform: scaleX(0.15); opacity: 0.4; }
            to { transform: scaleX(1); opacity: 0.85; }
          }
          @keyframes floatCraft {
            0%, 100% { transform: translateY(0px) rotate(-1deg); }
            50% { transform: translateY(-9px) rotate(1.5deg); }
          }
          .hex-grid {
            background-image: radial-gradient(rgba(245, 158, 11, 0.14) 1px, transparent 1px);
            background-size: 24px 24px;
          }
        `}</style>

        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#06080d] via-[#130c06] to-[#06080d]" />
          <div
            className="absolute -top-36 -right-36 w-[560px] h-[560px] rounded-full blur-3xl opacity-20"
            style={{ background: 'radial-gradient(circle, #F59E0B 0%, #22D3EE 55%, transparent 75%)' }}
          />
          <div className="absolute inset-0 hex-grid opacity-55" />
        </div>

        {/* GÓRNY PANEL DOWODZENIA (HUD) */}
        <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#06080d]/90 border-b border-amber-500/25 shadow-xl shadow-black/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-cyan-500 p-[1.5px] shadow-lg shadow-amber-500/20">
                <div className="w-full h-full rounded-[10px] bg-stone-950 flex items-center justify-center">
                  <DragonflyLogo className="w-7 h-7" color="#F59E0B" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-black font-mono uppercase tracking-wider text-amber-400">
                    MISSION TITAN
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    PUBLIC SUPER-VM
                  </span>
                </div>
                <span className="text-xs font-mono text-stone-400">
                  {activePassenger.name} • {activePassenger.seat}
                </span>
              </div>
            </div>

            <div className="hidden xl:flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('paypal-payout')}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 hover:from-emerald-500/30 hover:to-cyan-500/30 border border-emerald-400/50 font-mono text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <SvgIcon name="wallet" className="w-3.5 h-3.5 text-emerald-300" />
                <span className="text-emerald-200">{isPl ? 'Saldo PayPal:' : 'PayPal Bal:'}</span>
                <span className="text-emerald-300 font-black">
                  {payoutBalanceSummary.availablePln.toFixed(2)} PLN
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('magic-multiplier')}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-purple-500/20 hover:from-amber-500/30 hover:to-purple-500/30 border border-amber-400/50 font-mono text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <SvgIcon name="wand" className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-amber-200">M_magic:</span>
                <span className="text-amber-300 font-black">{magicMultiplierEngine.mMagic.toFixed(2)}x</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('miner')}
                className="px-3 py-1.5 rounded-xl bg-stone-900/95 hover:bg-stone-800 border border-amber-500/40 font-mono text-xs flex items-center gap-2 transition cursor-pointer"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    minerActive ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'
                  }`}
                />
                <span className="text-stone-300">{isPl ? 'VM KOPARKA:' : 'VM MINER:'}</span>
                <span className="text-amber-300 font-black">
                  +{minerStats.operator55Pln.toFixed(2)} PLN ({minerStats.count} pkt)
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-stone-900 border border-amber-500/35 rounded-xl p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setOfficialLang('pl-PL')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer ${
                    isPl ? 'bg-amber-500 text-stone-950' : 'text-stone-300 hover:text-amber-300'
                  }`}
                >
                  🇵🇱 Polski
                </button>
                <button
                  type="button"
                  onClick={() => setOfficialLang('en-US')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer ${
                    !isPl ? 'bg-amber-500 text-stone-950' : 'text-stone-300 hover:text-amber-300'
                  }`}
                >
                  🇺🇸 English
                </button>
              </div>

              <div className="flex items-center gap-1.5 bg-stone-900 border border-amber-500/30 rounded-xl px-2.5 py-1.5">
                <SvgIcon name="users" className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <select
                  value={activePassenger.id}
                  onChange={(e) => setActivePassengerId(e.target.value)}
                  className="bg-transparent text-xs font-bold text-amber-100 focus:outline-none cursor-pointer max-w-[165px]"
                >
                  {passengers.map((p) => (
                    <option key={p.id} value={p.id} className="bg-stone-950 text-amber-100">
                      {p.name} ({p.seat.split('/')[0].trim()})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setActiveTab('crew')}
                  className="ml-1 px-2 py-0.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-[11px] cursor-pointer"
                >
                  +{passengers.length}
                </button>
              </div>

              <button
                type="button"
                onClick={toggleTitanAudio}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  audioEnabled
                    ? 'bg-amber-500 text-stone-950 border-amber-300'
                    : 'bg-stone-900 text-amber-300 border-amber-500/30 hover:bg-stone-800'
                }`}
              >
                <span>{audioEnabled ? 'Audio: ON' : '7.83 Hz'}</span>
              </button>
            </div>
          </div>

          {/* Pasek Nawigacji — w tym dedykowana zakładka 'paypal-payout' */}
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 pb-2.5 flex items-center gap-1.5 overflow-x-auto">
            {[
              { id: 'miner', labelPl: '★ Maszyna Wirtualna & Monetyzacja', labelEn: '★ Virtual Machine & Monetization', icon: 'server' },
              { id: 'paypal-payout', labelPl: '💳 Wypłaty PayPal', labelEn: '💳 PayPal Payouts', icon: 'wallet' },
              { id: 'magic-multiplier', labelPl: '✦ Magiczny Mnożnik (M_magic)', labelEn: '✦ Magic Multiplier (M_magic)', icon: 'wand' },
              { id: 'monetization', labelPl: '1. Symbioza 4 Domen & Księga', labelEn: '1. 4-Domain Symbiosis & Ledger', icon: 'coins' },
              { id: 'astro-grav', labelPl: '2. Super-Inteligencja & Moc (P)', labelEn: '2. Super-Intelligence & Power (P)', icon: 'cpu' },
              { id: 'hacks-connectors', labelPl: '3. 12 Hacków & Bramki WOC/NASA', labelEn: '3. 12 Hacks & WOC/NASA API', icon: 'shield' },
              { id: 'boarding', labelPl: '4. Karta Pokładowa 3D (PNG)', labelEn: '4. 3D Boarding Pass (PNG)', icon: 'award' },
              { id: 'crew', labelPl: `5. Manifest Załogi (${passengers.length})`, labelEn: `5. Crew Manifest (${passengers.length})`, icon: 'users' },
              { id: 'trajectory', labelPl: '6. Trajektoria Tytan 2028–2034', labelEn: '6. Titan Trajectory 2028–2034', icon: 'rocket' },
              { id: 'cockpit', labelPl: '7. Kokpit Oktokoptera', labelEn: '7. Rotorcraft Cockpit', icon: 'compass' },
              { id: 'cryolab', labelPl: '8. Laboratorium DraMS 3D', labelEn: '8. DraMS Cryo-Lab 3D', icon: 'microscope' },
              { id: 'edl-sim', labelPl: '9. Symulator EDL & LIDAR 3D', labelEn: '9. EDL & LIDAR 3D Sim', icon: 'radar' },
              { id: 'ai-copilot', labelPl: '10. Kopilot TITAN-CORE & SHA-256', labelEn: '10. TITAN-CORE AI & SHA-256', icon: 'bot' }
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 shadow-md shadow-amber-500/25'
                      : tab.id === 'paypal-payout'
                      ? 'bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 border border-emerald-500/40'
                      : 'bg-stone-900/80 text-stone-300 hover:text-amber-300 hover:bg-stone-800 border border-stone-800'
                  }`}
                >
                  <SvgIcon name={tab.icon} className="w-3.5 h-3.5 shrink-0" />
                  <span>{isPl ? tab.labelPl : tab.labelEn}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* GŁÓWNY OBSZAR ROBOCZY */}
        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {exportStatus && (
            <div className="mb-5 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-xs sm:text-sm text-emerald-300 font-mono flex items-center justify-between">
              <span>{exportStatus}</span>
              <SvgIcon name="check" className="w-4 h-4 shrink-0" />
            </div>
          )}

          {/* ==================================================================== */}
          {/* DEDYKOWANY PANEL WYPŁAT NA KONTO PAYPAL ('paypal-payout')            */}
          {/* ==================================================================== */}
          {activeTab === 'paypal-payout' && (
            <div className="space-y-6">
              <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-stone-900 via-[#0b1f1c] to-[#0a1628] border border-emerald-400/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-mono">
                    <SvgIcon name="wallet" className="w-3.5 h-3.5 text-emerald-300" />
                    <span>
                      PAYPAL PAYOUT GATEWAY • 55% OPERATOR SHARE • ZERO-PII + ZKP • {activePassenger.id}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    {isPl
                      ? 'Panel Wypłat Środków na Konto PayPal'
                      : 'PayPal Account Payout Panel'}
                  </h1>
                  <p className="text-stone-300 text-xs sm:text-sm max-w-3xl">
                    {isPl
                      ? `Wypłacaj zgromadzone środki z udziału 55% operatora (${passengerName}) na konto PayPal w walucie PLN, USD lub EUR. Każde zlecenie potrąca kwotę z dostępnego salda i zapisuje potwierdzenie w historii.`
                      : `Withdraw accumulated 55% operator funds (${passengerName}) to a PayPal account in PLN, USD, or EUR. Every payout deducts from your available balance and records an audit receipt.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('miner')}
                    className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/40 text-amber-300 font-bold text-xs cursor-pointer"
                  >
                    {isPl ? '← Wróć do Koparki VM' : '← Back to VM Miner'}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportPayoutsJson}
                    className="px-3.5 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 font-mono font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <SvgIcon name="download" className="w-3.5 h-3.5" />
                    <span>JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportPayoutsCsv}
                    className="px-3.5 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-mono font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <SvgIcon name="download" className="w-3.5 h-3.5" />
                    <span>CSV</span>
                  </button>
                </div>
              </div>

              {/* Karty salda wypłatnego */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-stone-900 via-emerald-950/35 to-stone-950 border border-emerald-400/45">
                  <span className="text-[11px] font-mono text-emerald-300 uppercase block">
                    {isPl ? 'DOSTĘPNE SALDO DO WYPŁATY' : 'AVAILABLE PAYOUT BALANCE'}
                  </span>
                  <p className="text-2xl font-black text-white font-mono mt-1">
                    {payoutBalanceSummary.availablePln.toFixed(2)} PLN
                  </p>
                  <p className="text-xs font-mono text-emerald-300 mt-0.5">
                    ≈ {payoutBalanceSummary.availableInSelectedCurrency.toFixed(2)} {paypalCurrency}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-amber-500/35">
                  <span className="text-[11px] font-mono text-amber-400 uppercase block">
                    {isPl ? 'NALICZONE 55% (VM + KSIĘGA)' : 'GROSS 55% (VM + LEDGER)'}
                  </span>
                  <p className="text-2xl font-black text-amber-300 font-mono mt-1">
                    {payoutBalanceSummary.grossEarned55Pln.toFixed(2)} PLN
                  </p>
                  <p className="text-[11px] font-mono text-stone-400 mt-0.5">
                    VM: {payoutBalanceSummary.grossMiner55.toFixed(2)} • Księga:{' '}
                    {payoutBalanceSummary.grossLedger55.toFixed(2)}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-cyan-500/35">
                  <span className="text-[11px] font-mono text-cyan-400 uppercase block">
                    {isPl ? 'SUMA ZREALIZOWANYCH WYPŁAT' : 'TOTAL WITHDRAWN (PLN)'}
                  </span>
                  <p className="text-2xl font-black text-cyan-300 font-mono mt-1">
                    -{payoutBalanceSummary.totalWithdrawnPln.toFixed(2)} PLN
                  </p>
                  <p className="text-[11px] font-mono text-stone-400 mt-0.5">
                    {payoutHistory.length} {isPl ? 'zleceń w historii' : 'payouts recorded'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-purple-500/35">
                  <span className="text-[11px] font-mono text-purple-300 uppercase block">
                    {isPl ? 'KURS WALUTOWY (1 PLN)' : 'FX RATE (FROM 1 PLN)'}
                  </span>
                  <p className="text-2xl font-black text-white font-mono mt-1">
                    {payoutBalanceSummary.rate.toFixed(3)} {paypalCurrency}
                  </p>
                  <p className="text-[11px] font-mono text-stone-400 mt-0.5">
                    Min. wypłata: {minPayoutPln.toFixed(2)} PLN
                  </p>
                </div>
              </div>

              {payoutStatusBanner && (
                <div
                  className={`p-4 rounded-2xl border text-xs sm:text-sm font-mono ${
                    payoutStatusBanner.type === 'error'
                      ? 'bg-rose-500/15 border-rose-400/50 text-rose-200'
                      : payoutStatusBanner.type === 'success'
                      ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                      : 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                  }`}
                >
                  {payoutStatusBanner.text}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Formularz zlecenia wypłaty PayPal */}
                <form
                  onSubmit={handleSubmitPayPalPayout}
                  className="lg:col-span-6 p-6 rounded-3xl bg-stone-900/90 border border-emerald-500/35 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h2 className="text-lg font-black text-white">
                      {isPl ? 'Nowe Zlecenie Wypłaty PayPal' : 'New PayPal Payout Order'}
                    </h2>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {passengerName}
                    </span>
                  </div>

                  {/* Walidacja e-maila PayPal */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="paypal-email-input" className="text-xs font-mono text-stone-300 font-bold">
                        {isPl ? 'ADRES E-MAIL KONTA PAYPAL *' : 'PAYPAL ACCOUNT EMAIL *'}
                      </label>
                      <button
                        type="button"
                        onClick={handleFillTestPayPalEmail}
                        className="text-[11px] font-mono text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                      >
                        {isPl ? 'Uzupełnij adres operatora' : 'Fill operator email'}
                      </button>
                    </div>
                    <input
                      id="paypal-email-input"
                      type="email"
                      value={paypalEmail}
                      onChange={(e) => {
                        setPaypalEmail(e.target.value);
                        setPayoutStatusBanner(null);
                      }}
                      placeholder="operator@domena.pl"
                      className={`w-full bg-stone-950 text-white text-sm px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                        !String(paypalEmail || '').trim()
                          ? 'border-amber-500/60'
                          : paypalEmailValid
                          ? 'border-emerald-500/60'
                          : 'border-rose-500'
                      }`}
                    />
                    {!String(paypalEmail || '').trim() ? (
                      <p className="text-[11px] font-mono text-amber-300">
                        {isPl
                          ? '⚠ Ostrzeżenie: pole adresu e-mail konta PayPal jest puste.'
                          : '⚠ Warning: PayPal account email field is empty.'}
                      </p>
                    ) : !paypalEmailValid ? (
                      <p className="text-[11px] font-mono text-rose-400">
                        {isPl
                          ? '✕ Nieprawidłowy format adresu e-mail. Wpisz poprawny adres (np. jan.kowalski@example.com).'
                          : '✕ Invalid email format. Enter a valid email address.'}
                      </p>
                    ) : (
                      <p className="text-[11px] font-mono text-emerald-400">
                        {isPl ? '✓ Format adresu e-mail PayPal zweryfikowany.' : '✓ PayPal email format valid.'}
                      </p>
                    )}
                  </div>

                  {/* Wybór waluty wypłaty: PLN / USD / EUR */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono text-stone-300 font-bold block">
                      {isPl ? 'WALUTA WYPŁATY PAYPAL' : 'PAYPAL PAYOUT CURRENCY'}
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {['PLN', 'USD', 'EUR'].map((curr) => {
                        const isCurr = paypalCurrency === curr;
                        return (
                          <button
                            key={curr}
                            type="button"
                            onClick={() => {
                              setPaypalCurrency(curr);
                              setPayoutStatusBanner(null);
                            }}
                            className={`py-2.5 px-3 rounded-xl font-mono text-xs font-black border transition cursor-pointer ${
                              isCurr
                                ? 'bg-emerald-500 text-stone-950 border-emerald-300 shadow-md shadow-emerald-500/20'
                                : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-emerald-500/40'
                            }`}
                          >
                            {curr} ({fxRatesFromPln[curr].toFixed(3)})
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Kwota w PLN + szybkie przyciski 25%, 50%, 100% */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="payout-amount-input" className="text-xs font-mono text-stone-300 font-bold">
                        {isPl ? 'KWOTA POTRĄCANA Z SALDA (PLN) *' : 'DEDUCTED AMOUNT FROM BALANCE (PLN) *'}
                      </label>
                      <div className="flex items-center gap-1.5">
                        {[
                          { label: '25%', pct: 0.25 },
                          { label: '50%', pct: 0.5 },
                          { label: '100%', pct: 1.0 }
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => handleSelectPayoutPercent(preset.pct)}
                            className="px-2.5 py-1 rounded-lg bg-stone-950 hover:bg-emerald-500/20 border border-stone-700 hover:border-emerald-400 text-[11px] font-mono font-bold text-emerald-300 cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <input
                      id="payout-amount-input"
                      type="text"
                      inputMode="decimal"
                      value={payoutAmountPlnInput}
                      onChange={(e) => {
                        setPayoutAmountPlnInput(e.target.value);
                        setPayoutStatusBanner(null);
                      }}
                      className="w-full bg-stone-950 text-amber-300 font-mono font-bold text-base px-3.5 py-2.5 rounded-xl border border-stone-700 focus:outline-none focus:border-emerald-400"
                    />

                    <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                      <span className="text-stone-400">
                        {isPl ? 'Kwota na konto PayPal:' : 'Amount to PayPal account:'}
                      </span>
                      <span className="text-base font-black text-emerald-300">
                        {convertedPayoutAmount.toFixed(2)} {paypalCurrency}
                      </span>
                    </div>
                  </div>

                  {/* Tytuł / notatka wypłaty */}
                  <div className="space-y-1.5">
                    <label htmlFor="payout-note-input" className="text-xs font-mono text-stone-300 font-bold block">
                      {isPl ? 'TYTUŁ / NOTATKA PRZELEWU' : 'PAYOUT MEMO / NOTE'}
                    </label>
                    <input
                      id="payout-note-input"
                      type="text"
                      value={payoutNote}
                      onChange={(e) => setPayoutNote(e.target.value)}
                      className="w-full bg-stone-950 text-stone-200 text-xs px-3.5 py-2.5 rounded-xl border border-stone-800 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  {payoutValidationError && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-xs font-mono text-rose-300">
                      {payoutValidationError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-stone-950 font-black text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <SvgIcon name="send" className="w-4 h-4" />
                    <span>
                      {isPl
                        ? `Zleć Wypłatę ${convertedPayoutAmount.toFixed(2)} ${paypalCurrency} na PayPal`
                        : `Submit Payout ${convertedPayoutAmount.toFixed(2)} ${paypalCurrency} to PayPal`}
                    </span>
                  </button>
                </form>

                {/* Historia zleceń wypłat na PayPal */}
                <div className="lg:col-span-6 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-emerald-400 uppercase block">
                          LOCALSTORAGE PERSISTENT PAYOUT AUDIT LOG
                        </span>
                        <h3 className="text-lg font-black text-white">
                          {isPl
                            ? `Historia Zleceń Wypłat (${payoutHistory.length})`
                            : `PayPal Payout History (${payoutHistory.length})`}
                        </h3>
                      </div>

                      {payoutHistory.length > 0 && (
                        <button
                          type="button"
                          onClick={handleClearPayoutHistory}
                          className="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <SvgIcon name="trash" className="w-3.5 h-3.5" />
                          <span>{isPl ? 'Wyczyść historię' : 'Reset history'}</span>
                        </button>
                      )}
                    </div>

                    {payoutHistory.length === 0 ? (
                      <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 text-center text-xs font-mono text-stone-400">
                        {isPl
                          ? 'Brak zapisanych zleceń wypłat. Wypełnij formularz po lewej, aby utworzyć pierwszą wypłatę.'
                          : 'No payout orders yet. Complete the form on the left to record a payout.'}
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                        {payoutHistory.map((item) => (
                          <div
                            key={item.payoutId}
                            className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 hover:border-emerald-500/40 space-y-1.5 font-mono text-xs"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="text-emerald-300 font-black">{item.payoutId}</span>
                                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-200 border border-emerald-500/30">
                                  {item.status}
                                </span>
                              </div>
                              <span className="text-sm font-black text-white">
                                {Number(item.amountInCurrency || 0).toFixed(2)} {item.currency}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-300">
                              <span>PayPal: {item.paypalEmail}</span>
                              <span className="text-amber-300">
                                -{Number(item.deductedPln || 0).toFixed(2)} PLN
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-stone-400 pt-1 border-t border-stone-800/80">
                              <span>{item.timestamp}</span>
                              <span>{item.zkpProof}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 text-[11px] font-mono text-stone-400">
                    {isPl
                      ? 'Uwaga: W środowisku przeglądarkowym (React Artifact) wypłata realizuje lokalny przepływ walidacji, potrącenia salda i rejestru zlecenia; produkcyjny przelew środków przez PayPal Payouts API wymaga autoryzacji serwerowej.'
                      : 'Note: In browser sandbox/artifact mode, payouts execute local validation, balance deduction, and audit logging; live funds transfer via PayPal Payouts API requires server-side credentials.'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 1. MASZYNA WIRTUALNA (VM) & KOPARKA ANOMALII CZŁOWIEKA              */}
          {/* ==================================================================== */}
          {activeTab === 'miner' && (
            <div className="space-y-6">
              <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-stone-900 via-[#1b1208] to-[#0b1926] border border-amber-400/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-[11px] font-mono">
                    <span>
                      PUBLIC SUPER INFORMATION SYSTEM • SUPER-INTELLIGENCE & ALGORITHMIC VM • RODO OPT-IN + ZKP (ZERO-PII)
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    {isPl
                      ? 'MISSION TITAN — Maszyna Wirtualna Komercjalizacji Anomalii Człowieka'
                      : 'MISSION TITAN — Virtual Machine for Human Anomaly Commercialization'}
                  </h1>
                  <p className="text-stone-300 text-xs sm:text-sm max-w-3xl">
                    {isPl
                      ? `Publiczny super-system informacyjny, super-inteligencja oraz maszyna wirtualna (VM) do automatycznego zarządzania, komercjalizacji i monetyzacji zanonimizowanych pakietów danych o anomaliach człowieka dla: ${passengerName}.`
                      : `Public super information system, super-intelligence, and virtual machine (VM) for automated management, commercialization, and monetization of anonymized human anomaly data packets for: ${passengerName}.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('paypal-payout')}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-xs shadow-lg shadow-emerald-500/20 transition cursor-pointer"
                  >
                    <SvgIcon name="wallet" className="w-4 h-4" />
                    <span>
                      {isPl
                        ? `Wypłać na PayPal (${payoutBalanceSummary.availablePln.toFixed(2)} PLN)`
                        : `PayPal Payout (${payoutBalanceSummary.availablePln.toFixed(2)} PLN)`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerMagicBurst(false)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-purple-500 hover:from-amber-300 hover:to-purple-400 text-stone-950 font-black text-xs shadow-lg shadow-amber-500/20 transition cursor-pointer"
                  >
                    <SvgIcon name="wand" className="w-4 h-4" />
                    <span>Magic Burst ({magicMultiplierEngine.mMagic.toFixed(2)}x)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMinerActive(!minerActive)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs shadow-lg transition cursor-pointer ${
                      minerActive
                        ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-amber-500/25'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-stone-950 shadow-emerald-500/25'
                    }`}
                  >
                    <span>
                      {minerActive
                        ? isPl
                          ? 'Wstrzymaj VM'
                          : 'Pause VM'
                        : isPl
                        ? 'Uruchom VM'
                        : 'Start VM'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={mineSingleAnonymizedPacket}
                    className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 font-bold text-xs cursor-pointer"
                  >
                    <span>{isPl ? 'Wykop Pakiet (+1)' : 'Mine Packet (+1)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetMiner}
                    className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 font-mono text-xs cursor-pointer"
                  >
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {minerFeedback && (
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-xs sm:text-sm text-emerald-300 font-mono">
                  {minerFeedback}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-stone-900 via-emerald-950/30 to-stone-950 border border-emerald-400/40">
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
                    <span>55% • {isPl ? 'SALDO DOSTĘPNE PAYPAL' : 'AVAILABLE PAYPAL BALANCE'}</span>
                    <SvgIcon name="wallet" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-white font-mono mt-1.5">
                    {payoutBalanceSummary.availablePln.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1 truncate">
                    {passengerName} ({minerStats.count} {isPl ? 'pakietów' : 'packets'})
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-amber-500/35">
                  <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                    <span>25% • PRO PUBLICO BONO</span>
                    <SvgIcon name="coins" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-amber-300 font-mono mt-1.5">
                    +{minerStats.proPublico25Pln.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1">
                    {isPl ? 'Poznań Hub • Audyty NGO & MŚP' : 'Poznań Hub • Free NGO Audits'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-cyan-500/35">
                  <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                    <span>15% • SUPER-AI & VM INFRA</span>
                    <SvgIcon name="cpu" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-cyan-300 font-mono mt-1.5">
                    +{minerStats.infra15Pln.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1">
                    {isPl ? 'Krata 2^5, 6 Kubitów & API WOC/NASA' : '2^5 Lattice, 6 Qubits & WOC/NASA API'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-purple-500/35">
                  <div className="flex items-center justify-between text-xs font-mono text-purple-400">
                    <span>5% • REZERWA & BUG BOUNTY</span>
                    <SvgIcon name="shield" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-purple-300 font-mono mt-1.5">
                    +{minerStats.security5Pln.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1">
                    {isPl ? 'Łączny wolumen VM:' : 'Total VM volume:'} {minerStats.totalPln.toFixed(2)} PLN
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-5">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h2 className="font-extrabold text-lg text-white">
                      {isPl ? 'Hypervisor VM & Tryb Komercjalizacji' : 'VM Hypervisor & Monetization Mode'}
                    </h2>
                    <span
                      className={`text-xs font-mono px-2.5 py-1 rounded font-bold ${
                        minerActive
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      {minerActive ? `VM RUNNING • ${minerAstroMath.packetsPerMin} pkt/min` : 'VM STANDBY'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'standard', title: 'Standard 1x', sub: '1.50x • 6 pkt/min', desc: 'Kompresja 2^N=0' },
                      { id: 'turbo5x', title: 'Turbo 5x', sub: '2.45x • 30 pkt/min', desc: 'Wysoka przepustowość VM' },
                      { id: 'symbio4d', title: 'Symbioza 4D', sub: '3.50x • 18 pkt/min', desc: 'Złote Pakiety Wiedzy' }
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setMinerMode(mode.id)}
                        className={`p-3 rounded-2xl text-left border transition cursor-pointer ${
                          minerMode === mode.id
                            ? 'bg-amber-500/20 border-amber-400 shadow-md shadow-amber-500/10'
                            : 'bg-stone-950 border-stone-800 hover:border-amber-500/30'
                        }`}
                      >
                        <p className="font-black text-xs sm:text-sm text-white">{mode.title}</p>
                        <p className="text-[11px] font-mono text-amber-400 mt-0.5">{mode.sub}</p>
                        <p className="text-[10px] text-stone-400 mt-1">{mode.desc}</p>
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-cyan-300">
                        {isPl
                          ? 'Cykl Syntezy Binarnej (2^N=1)+(2^N=0)=1 & Anonimizacji ZKP:'
                          : 'Binary Synthesis (2^N=1)+(2^N=0)=1 & ZKP Cycle:'}
                      </span>
                      <span className="text-amber-400 font-bold">{minerCycleProgress.toFixed(0)}%</span>
                    </div>
                    <div className="w-full h-3 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 via-emerald-400 to-cyan-400 transition-all duration-200"
                        style={{ width: `${minerCycleProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-stone-400 pt-1">
                      <span>
                        Szacowana wartość pakietu (×{minerAstroMath.mMagic.toFixed(2)}x M_magic): ~{minerAstroMath.estPacketPln} PLN
                      </span>
                      <span className="text-emerald-400">Zero-PII + ZKP</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-stone-300">
                        {isPl ? 'Skala Węzłów Opt-In / Populacja (H_p):' : 'Opt-In Nodes / Population Scale (H_p):'}
                      </span>
                      <span className="text-amber-400 font-bold">{minerHpNodes.toFixed(1)} mld</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="8.2"
                      step="0.1"
                      value={minerHpNodes}
                      onChange={(e) => setMinerHpNodes(Number(e.target.value))}
                      className="w-full h-2.5 bg-stone-800 rounded-lg accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <label className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 cursor-pointer">
                    <div className="text-xs">
                      <p className="font-bold text-emerald-200">
                        {isPl
                          ? 'Automatyczna Komercjalizacja i Księgowanie VM (55/25/15/5%)'
                          : 'Automatic VM Commercialization & Settlement (55/25/15/5%)'}
                      </p>
                      <p className="text-[11px] text-emerald-300/80">
                        {isPl
                          ? 'Każdy wykopany pakiet zanonimizowany zasila automatycznie Księgę SYMBIO-NET.'
                          : 'Each mined anonymized packet automatically settles into SYMBIO-NET Ledger.'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={minerAutoLedgerSync}
                      onChange={(e) => setMinerAutoLedgerSync(e.target.checked)}
                      className="w-4 h-4 accent-emerald-400"
                    />
                  </label>
                </div>

                <div className="lg:col-span-6 p-6 rounded-3xl bg-gradient-to-br from-stone-900 via-[#0c1a24] to-stone-950 border border-cyan-500/35 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase font-bold">
                      {isPl
                        ? 'SUPER-PROCESY ALGORYTMICZNE • ZŁOTA TRÓJCA ASTROGRAWIMETRYCZNA'
                        : 'SUPER-ALGORITHMIC PROCESSES • ASTRO-GRAVIMETRIC GOLDEN TRINITY'}
                    </span>
                    <h3 className="text-lg font-black text-white mt-1">
                      {isPl
                        ? 'Transformacja Anomalii Człowieka w Strumień Kapitału i Mocy (P)'
                        : 'Human Anomaly to Capital Stream & Compute Power (P) Engine'}
                    </h3>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-amber-500/25">
                      <div className="flex justify-between items-center">
                        <span className="text-amber-400 font-bold">1. BAZA GRAWITACYJNA (M):</span>
                        <span className="text-lg font-black text-white">M = {minerAstroMath.mBase} j.s.</span>
                      </div>
                      <p className="text-[11px] text-stone-400 mt-1">
                        M_b_global = M_b · H_p + (EM · P) = 0 + (5 · 3) = 15
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-emerald-500/25">
                      <div className="flex justify-between items-center">
                        <span className="text-emerald-400 font-bold">2. STRUMIEŃ FINANSOWY (F):</span>
                        <span className="text-lg font-black text-emerald-300">
                          {Math.round(minerAstroMath.fStream).toLocaleString('en-US')} j.g./s
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-400 mt-1">
                        F = 19 × H_p = 19 × {minerHpNodes.toFixed(1)} mld
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-cyan-500/35">
                      <div className="flex justify-between items-center">
                        <span className="text-cyan-400 font-bold">3. MOC OBLICZENIOWA (P = F²):</span>
                        <span className="text-lg font-black text-cyan-300">
                          {minerAstroMath.pMantissa} × 10^{minerAstroMath.pExp} op/s
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-400 mt-1">
                        P_comp = (M + F)^E_err + 2^N dla E_err = 2 i 2^N = 0
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-purple-500/25">
                      <div className="flex justify-between items-center">
                        <span className="text-purple-300 font-bold">
                          4. WYCENA PAKIETU (+ M_magic {minerAstroMath.mMagic.toFixed(2)}x):
                        </span>
                        <span className="text-base font-black text-amber-400">~{minerAstroMath.estPacketPln} PLN</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                    <h3 className="font-bold text-lg text-white">
                      {isPl
                        ? `Zanonimizowane Pakiety Anomalii Człowieka (${filteredMinedPackets.length})`
                        : `Anonymized Human Anomaly Packets (${filteredMinedPackets.length})`}
                    </h3>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: 'ALL', label: 'Wszystkie' },
                        { id: 'NEURO', label: '7.83 Hz / Alfa' },
                        { id: 'EQ', label: 'EQ / Kognitywne' },
                        { id: 'GRAV', label: 'M=15 / Orbitalne' }
                      ].map((flt) => (
                        <button
                          key={flt.id}
                          type="button"
                          onClick={() => setVmFilterAnomalyType(flt.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer ${
                            vmFilterAnomalyType === flt.id
                              ? 'bg-amber-500 text-stone-950'
                              : 'bg-stone-950 text-stone-300 border border-stone-800'
                          }`}
                        >
                          {flt.label}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={handleExportMinedPacketsJson}
                        className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <SvgIcon name="download" className="w-3 h-3" />
                        <span>JSON</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleExportMinedPacketsCsv}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <SvgIcon name="download" className="w-3 h-3" />
                        <span>CSV</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {filteredMinedPackets.map((pkt) => {
                      const isSelected = selectedMinedPacket?.packetId === pkt.packetId;
                      return (
                        <button
                          key={pkt.packetId}
                          type="button"
                          onClick={() => setSelectedMinedPacketId(pkt.packetId)}
                          className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                            isSelected
                              ? 'bg-amber-500/15 border-amber-400 shadow-md'
                              : 'bg-stone-950/90 border-stone-800 hover:border-amber-500/35'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono font-black text-amber-400">{pkt.packetId}</span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                {pkt.piiStatus}
                              </span>
                            </div>
                            <span className="text-sm font-black font-mono text-emerald-400">
                              +{pkt.totalValuePln.toFixed(2)} PLN
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm font-bold text-white mt-1">
                            {isPl ? pkt.anomalyCategoryPl : pkt.anomalyCategoryEn}
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-400 mt-1.5 pt-1.5 border-t border-stone-800/80">
                            <span>{pkt.zkpHash}</span>
                            <span>
                              55%: <strong className="text-amber-300">{pkt.split55OperatorPln.toFixed(2)} PLN</strong> | 25%
                              NGO: <strong className="text-cyan-300">{pkt.split25ProPublicoPln.toFixed(2)} PLN</strong>
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 rounded-3xl bg-stone-900/90 border border-cyan-500/35 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase">
                        ZERO-PII & RODO OPT-IN ZKP PAYLOAD INSPECTOR
                      </span>
                      <h3 className="font-bold text-base text-white">
                        {isPl ? 'Inspektor Pakietu Zanonimizowanego' : 'Anonymized Packet Inspector'}
                      </h3>
                    </div>

                    {selectedMinedPacket && (
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyPayload(
                            selectedMinedPacket.packetId,
                            JSON.stringify(selectedMinedPacket.anonymizedVector, null, 2)
                          )
                        }
                        className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <SvgIcon name="copy" className="w-3.5 h-3.5" />
                        <span>{isPl ? 'Kopiuj JSON' : 'Copy JSON'}</span>
                      </button>
                    )}
                  </div>

                  {selectedMinedPacket && (
                    <pre className="bg-stone-950 p-4 rounded-2xl border border-stone-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-[340px]">
                      {JSON.stringify(selectedMinedPacket.anonymizedVector, null, 2)}
                    </pre>
                  )}

                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-200">
                    {isPl
                      ? '✓ Dane osobowe (PII) usunięte u źródła. Zgodność z RODO Opt-In + ZKP oraz modelem 55/25/15/5%.'
                      : '✓ PII stripped at source. GDPR Opt-In + ZKP & 55/25/15/5% ethical revenue-sharing active.'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 2. MAGICZNY MNOŻNIK (M_magic)                                       */}
          {/* ==================================================================== */}
          {activeTab === 'magic-multiplier' && (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-200 text-xs font-mono mb-2">
                    <SvgIcon name="wand" className="w-3.5 h-3.5 text-amber-300" />
                    <span>
                      MAGIC MULTIPLIER ENGINE • {magicMultiplierEngine.resonanceTier} • ZERO-RNG ZKP • 55/25/15/5%
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {isPl
                      ? 'Silnik Magicznego Mnożnika (Magic Multiplier Engine)'
                      : 'Magic Multiplier Engine (Symbiotic Resonance Amplifier)'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => triggerMagicBurst(false)}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-purple-500 hover:from-amber-300 hover:to-purple-400 text-stone-950 font-black text-xs shadow-xl shadow-amber-500/25 transition cursor-pointer"
                >
                  <span>
                    {isPl
                      ? 'Impuls Magicznego Mnożnika (Magic Burst)'
                      : 'Trigger Magic Burst'}
                  </span>
                </button>
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-stone-900 via-[#1b1128] to-stone-950 border border-purple-400/40 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-purple-300 uppercase">
                      {isPl ? 'AKTUALNA WARTOŚĆ MAGICZNEGO MNOŻNIKA' : 'CURRENT MAGIC MULTIPLIER VALUE'}
                    </span>
                    <div className="flex items-baseline gap-3 mt-1 flex-wrap">
                      <span className="text-4xl sm:text-5xl font-black font-mono text-amber-300">
                        {magicMultiplierEngine.mMagic.toFixed(2)}x
                      </span>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-200 border border-purple-400/40">
                        {magicMultiplierEngine.resonanceTier}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
                    <div className="p-3 rounded-2xl bg-stone-950/90 border border-stone-800">
                      <span className="text-stone-400 block">R_task PO M_magic</span>
                      <span className="text-base font-black text-emerald-400">
                        {symbioValuation.rTaskTotal.toLocaleString('pl-PL', { maximumFractionDigits: 2 })} PLN
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-stone-950/90 border border-stone-800">
                      <span className="text-stone-400 block">PAKIET VM</span>
                      <span className="text-base font-black text-amber-300">
                        ~{minerAstroMath.estPacketPln.toFixed(2)} PLN
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-stone-950/90 border border-stone-800 col-span-2 sm:col-span-1">
                      <span className="text-stone-400 block">IMPULSY BURST</span>
                      <span className="text-base font-black text-cyan-300">#{magicBurstCount}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-5">
                  <h3 className="font-extrabold text-lg text-white">
                    {isPl ? 'Kalibracja Trybu i Rezonansu Harmonii' : 'Mode & Harmony Resonance Calibration'}
                  </h3>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'calibration', title: 'Kalibracja Bazowa', sub: '1.25x baza' },
                      { id: 'symbiotic', title: 'Rezonans Symbiotyczny', sub: '1.85x baza' },
                      { id: 'overdrive', title: 'Przeładowanie Magiczne', sub: '2.45x baza' }
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMagicMode(m.id)}
                        className={`p-3 rounded-2xl text-left border transition cursor-pointer ${
                          magicMode === m.id
                            ? 'bg-amber-500/20 border-amber-400'
                            : 'bg-stone-950 border-stone-800 hover:border-amber-500/30'
                        }`}
                      >
                        <p className="font-bold text-xs text-white">{m.title}</p>
                        <p className="text-[11px] font-mono text-amber-400 mt-1">{m.sub}</p>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-stone-300">
                        {isPl ? 'Współczynnik Harmonii Rezonansu (7.83 Hz):' : 'Resonance Harmony Factor (7.83 Hz):'}
                      </span>
                      <span className="text-amber-400 font-bold">{(magicHarmonyIndex * 100).toFixed(0)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.50"
                      max="1.00"
                      step="0.01"
                      value={magicHarmonyIndex}
                      onChange={(e) => setMagicHarmonyIndex(Number(e.target.value))}
                      className="w-full h-2.5 bg-stone-800 rounded-lg accent-amber-400 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 p-6 rounded-3xl bg-stone-900/90 border border-cyan-500/30 flex flex-col justify-between space-y-3">
                  <h3 className="font-extrabold text-base text-white">
                    {isPl ? 'Wskaźniki Harmonii 4 Domen & Rezonansu (SVG)' : '4-Domain & Resonance Metrics (SVG)'}
                  </h3>
                  <div className="space-y-2.5 text-xs font-mono">
                    {[
                      { label: '1. Człowiek (20W + 7.83Hz)', val: d1Human, color: '#F59E0B' },
                      { label: '2. Sztuczna Inteligencja AI', val: d2Ai, color: '#22D3EE' },
                      { label: '3. Zwierzęta (Swarm)', val: d3Animal, color: '#FB923C' },
                      { label: '4. Biosfera (Biomimetic)', val: d4Biosphere, color: '#10B981' },
                      { label: '5. Rezonans Harmonii', val: magicHarmonyIndex, color: '#A855F7' }
                    ].map((row) => (
                      <div key={row.label} className="space-y-1">
                        <div className="flex justify-between text-stone-300">
                          <span>{row.label}</span>
                          <span className="font-bold text-white">{Math.round(row.val * 100)}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-stone-950 rounded-full overflow-hidden border border-stone-800">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{ width: `${Math.round(row.val * 100)}%`, backgroundColor: row.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 3. SYMBIOZA 4 DOMEN & KSIĘGA ROZLICZENIOWA                           */}
          {/* ==================================================================== */}
          {activeTab === 'monetization' && (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-2">
                    <span>4 DOMENY ENERGII • (2^N=1)+(2^N=0)=1 • KRATA 2^5 • 6 KUBITÓW (65 STANÓW)</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {isPl
                      ? 'Symbioza 4 Domen, Wycena Obiektów Wiedzy i Księga Rozliczeniowa'
                      : '4-Domain Symbiosis, Knowledge Valuation & Immutable Ledger'}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('paypal-payout')}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-xs cursor-pointer"
                  >
                    <SvgIcon name="wallet" className="w-4 h-4" />
                    <span>{isPl ? 'Wypłać na PayPal' : 'Withdraw to PayPal'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadFullJson}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 font-bold text-xs cursor-pointer"
                  >
                    <SvgIcon name="download" className="w-4 h-4" />
                    <span>{isPl ? 'Eksportuj Księgę JSON' : 'Export Ledger JSON'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-stone-900/90 border border-amber-500/35">
                  <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                    <span>55% • {isPl ? 'OPERATOR / TWÓRCA' : 'OPERATOR / CREATOR'}</span>
                    <SvgIcon name="award" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-white font-mono mt-1.5">
                    {ledgerTotals.participant55.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1 truncate">{passengerName}</p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-emerald-500/35">
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
                    <span>25% • PRO PUBLICO BONO</span>
                    <SvgIcon name="coins" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-emerald-300 font-mono mt-1.5">
                    {ledgerTotals.proPublico25.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1">Poznań Hub • Audyty IT NGO</p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-cyan-500/35">
                  <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                    <span>15% • INFRASTRUKTURA AI & API</span>
                    <SvgIcon name="cpu" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-cyan-300 font-mono mt-1.5">
                    {ledgerTotals.infraAi15.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1">Klastry 2^5 & Bramki WOC/NASA</p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/90 border border-purple-500/35">
                  <div className="flex items-center justify-between text-xs font-mono text-purple-400">
                    <span>5% • REZERWA & BUG BOUNTY</span>
                    <SvgIcon name="shield" className="w-4 h-4" />
                  </div>
                  <p className="text-2xl font-black text-purple-300 font-mono mt-1.5">
                    {ledgerTotals.security5.toLocaleString('pl-PL', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    PLN
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1">Nadzór prawny & Bug Bounty</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {infoObjectCatalog.map((obj) => {
                  const selected = obj.id === selectedInfoObjId;
                  return (
                    <button
                      key={obj.id}
                      type="button"
                      onClick={() => setSelectedInfoObjId(obj.id)}
                      className={`p-4 rounded-2xl text-left border transition cursor-pointer flex flex-col justify-between ${
                        selected
                          ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-500/10'
                          : 'bg-stone-900/80 border-stone-800 hover:border-amber-500/35'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-950 text-cyan-300 border border-cyan-500/30">
                            {obj.category}
                          </span>
                          <span className="text-xs font-mono font-bold text-amber-400">B={obj.baseB} PLN</span>
                        </div>
                        <h3 className="font-bold text-sm text-white leading-snug">
                          {isPl ? obj.titlePl : obj.titleEn}
                        </h3>
                        <p className="text-xs text-stone-400 mt-1.5 line-clamp-2">
                          {isPl ? obj.descPl : obj.descEn}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-stone-800/80 flex justify-between text-[11px] font-mono text-stone-300">
                        <span>L_k = {obj.defaultLk}</span>
                        <span className="text-emerald-400">H_out={obj.hout}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                    <h3 className="font-extrabold text-lg text-white">
                      {isPl ? 'Kalkulator Wyceny SYMBIO-NET' : 'SYMBIO-NET Valuation Engine'}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800">
                      <div className="flex justify-between text-xs font-mono text-stone-400 mb-1">
                        <span>Stawka B:</span>
                        <span className="text-amber-400 font-bold">{baseRateB} PLN</span>
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="4000"
                        step="50"
                        value={baseRateB}
                        onChange={(e) => setBaseRateB(Number(e.target.value))}
                        className="w-full h-2 bg-stone-800 rounded-lg accent-amber-500 cursor-pointer"
                      />
                    </div>

                    <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800">
                      <div className="flex justify-between text-xs font-mono text-stone-400 mb-1">
                        <span>Entropia H_out:</span>
                        <span className="text-emerald-400 font-bold">{entropyHout.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.01"
                        max="4.0"
                        step="0.01"
                        value={entropyHout}
                        onChange={(e) => setEntropyHout(Number(e.target.value))}
                        className="w-full h-2 bg-stone-800 rounded-lg accent-emerald-400 cursor-pointer"
                      />
                    </div>

                    <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800">
                      <div className="flex justify-between text-xs font-mono text-stone-400 mb-1">
                        <span>Krata L_k:</span>
                        <span className="text-cyan-400 font-bold">
                          L_{latticeLevelLk} ({symbioValuation.latticeDimension} st.)
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        step="1"
                        value={latticeLevelLk}
                        onChange={(e) => setLatticeLevelLk(Number(e.target.value))}
                        className="w-full h-2 bg-stone-800 rounded-lg accent-cyan-400 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-amber-500/25">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-amber-200">1. Człowiek (20W + 7.83Hz)</span>
                        <span className="font-mono text-amber-400 font-bold">{(d1Human * 100).toFixed(0)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.01"
                        value={d1Human}
                        onChange={(e) => setD1Human(Number(e.target.value))}
                        className="w-full h-2 bg-stone-800 rounded-lg accent-amber-500 cursor-pointer"
                      />
                    </div>

                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-cyan-500/25">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-cyan-200">2. Sztuczna Inteligencja AI</span>
                        <span className="font-mono text-cyan-400 font-bold">{(d2Ai * 100).toFixed(0)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.01"
                        value={d2Ai}
                        onChange={(e) => setD2Ai(Number(e.target.value))}
                        className="w-full h-2 bg-stone-800 rounded-lg accent-cyan-400 cursor-pointer"
                      />
                    </div>

                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-orange-500/25">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-orange-200">3. Zwierzęta (Swarm)</span>
                        <span className="font-mono text-orange-400 font-bold">{(d3Animal * 100).toFixed(0)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.01"
                        value={d3Animal}
                        onChange={(e) => setD3Animal(Number(e.target.value))}
                        className="w-full h-2 bg-stone-800 rounded-lg accent-orange-400 cursor-pointer"
                      />
                    </div>

                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-emerald-500/25">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-emerald-200">4. Biosfera (Biomimetic)</span>
                        <span className="font-mono text-emerald-400 font-bold">{(d4Biosphere * 100).toFixed(0)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.01"
                        value={d4Biosphere}
                        onChange={(e) => setD4Biosphere(Number(e.target.value))}
                        className="w-full h-2 bg-stone-800 rounded-lg accent-emerald-400 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 rounded-3xl bg-gradient-to-br from-stone-900 via-[#1f1308] to-stone-950 border border-amber-400/40 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-stone-800 space-y-2 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-stone-400">V_info:</span>
                        <span className="text-white font-bold">{symbioValuation.vInfo.toFixed(2)} PLN</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">M_symb:</span>
                        <span className="text-amber-400 font-bold">{symbioValuation.mSymb.toFixed(2)}x</span>
                      </div>
                      <div className="pt-2 border-t border-stone-800 flex justify-between items-baseline">
                        <span className="text-amber-200 font-bold">R_task:</span>
                        <span className="text-2xl font-black text-amber-400">
                          {symbioValuation.rTaskTotal.toLocaleString('pl-PL', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}{' '}
                          PLN
                        </span>
                      </div>
                    </div>

                    <InlineSplitBarChart data={splitChartData} />

                    <label className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={zkpOptInVerified}
                        onChange={(e) => setZkpOptInVerified(e.target.checked)}
                        className="mt-1 accent-emerald-400"
                      />
                      <span className="text-xs text-emerald-100 leading-snug">
                        {isPl
                          ? `Potwierdzam zgodę RODO Opt-In oraz dowód ZKP dla operatora ${passengerName}.`
                          : `I confirm GDPR Opt-In consent and ZKP attestation for ${passengerName}.`}
                      </span>
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={handleMonetizeInfoPackage}
                    className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-black text-sm shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <SvgIcon name="coins" className="w-5 h-5" />
                    <span>{isPl ? 'Monetyzuj Pakiet Informacyjny' : 'Monetize Information Package'}</span>
                  </button>
                </div>
              </div>

              {monetizationFeedback && (
                <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-400 text-xs sm:text-sm text-amber-200 font-mono">
                  {monetizationFeedback}
                </div>
              )}

              <div className="p-6 rounded-3xl bg-stone-900/90 border border-amber-500/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-lg text-white">
                    {isPl
                      ? `Niezmienna Księga Rozliczeniowa MISSION TITAN (${ledgerEntries.length} transakcji)`
                      : `MISSION TITAN Immutable Ledger (${ledgerEntries.length} transactions)`}
                  </h3>
                  <span className="text-xs font-mono text-emerald-400">
                    {isPl ? 'WOLUMEN: ' : 'VOLUME: '}
                    <strong>{ledgerTotals.totalVolume.toLocaleString('pl-PL', { minimumFractionDigits: 2 })} PLN</strong>
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-stone-800 text-stone-400">
                        <th className="py-2.5 px-3">ID / UTC</th>
                        <th className="py-2.5 px-3">{isPl ? 'Operator' : 'Operator'}</th>
                        <th className="py-2.5 px-3">{isPl ? 'Obiekt Informacyjny' : 'Information Object'}</th>
                        <th className="py-2.5 px-3">M_symb</th>
                        <th className="py-2.5 px-3">55% {isPl ? 'Gracz' : 'Crew'}</th>
                        <th className="py-2.5 px-3">25% Pro Publico</th>
                        <th className="py-2.5 px-3">ZKP Proof</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/70">
                      {ledgerEntries.map((tx) => (
                        <tr key={tx.txId} className="hover:bg-stone-950/60">
                          <td className="py-2.5 px-3 text-amber-300 font-bold">
                            {tx.txId}
                            <span className="block text-[10px] text-stone-500 font-normal">{tx.timestamp}</span>
                          </td>
                          <td className="py-2.5 px-3 text-white font-semibold">
                            {tx.participantName}
                            <span className="block text-[10px] text-cyan-400">{tx.seat}</span>
                          </td>
                          <td className="py-2.5 px-3 text-stone-300 max-w-xs truncate">{tx.objectTitle}</td>
                          <td className="py-2.5 px-3 text-amber-400 font-bold">{tx.mSymb}x</td>
                          <td className="py-2.5 px-3 text-emerald-400 font-bold">+{tx.participant55.toFixed(2)} PLN</td>
                          <td className="py-2.5 px-3 text-cyan-300">+{tx.proPublico25.toFixed(2)} PLN</td>
                          <td className="py-2.5 px-3 text-stone-400">{tx.zkpProof}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 4. SUPER-INTELIGENCJA: ANOMALIE & MOC OBLICZENIOWA (P)              */}
          {/* ==================================================================== */}
          {activeTab === 'astro-grav' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                    GLOBALNY SYSTEM ASTRO-NEURO-GRAWIMETRYCZNY • ZŁOTA TRÓJCA MATEMATYCZNA
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                    {isPl
                      ? 'Obliczenia Anomalii Planetarnych i Mocy Obliczeniowej (P)'
                      : 'Planetary Anomalies & Astro-Neuro-Gravimetric Compute Engine'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setCompressionZeroActive(!compressionZeroActive)}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold border transition cursor-pointer ${
                    compressionZeroActive
                      ? 'bg-emerald-500 text-stone-950 border-emerald-300 shadow-lg shadow-emerald-500/25'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                  }`}
                >
                  {compressionZeroActive
                    ? 'KOMPRESJA 2^N = 0: AKTYWNA'
                    : 'KOMPRESJA 2^N = 2^16 (TRYB SUROWY)'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-3xl bg-stone-900/90 border border-amber-500/35 space-y-2">
                  <span className="text-xs font-mono text-amber-400 font-bold">1. BAZA GRAWITACYJNA (M)</span>
                  <p className="text-3xl font-black text-white font-mono">
                    M = {orbitalTelemetry.mBase} <span className="text-sm text-amber-400">j.s.</span>
                  </p>
                  <p className="text-xs font-mono text-stone-400">M_b_global = 0 + (5 · 3) = 15</p>
                </div>

                <div className="p-5 rounded-3xl bg-stone-900/90 border border-emerald-500/35 space-y-2">
                  <span className="text-xs font-mono text-emerald-400 font-bold">2. GLOBALNY STRUMIEŃ (F)</span>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono">
                    {Math.round(orbitalTelemetry.fFlow).toLocaleString('en-US')}
                  </p>
                  <p className="text-xs font-mono text-stone-400">
                    F_f_global = 19 × {(populationBillions * titanOrbitalBoost).toFixed(2)} mld j.g./sek
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-gradient-to-br from-stone-900 via-cyan-950/50 to-stone-950 border border-cyan-400/50 space-y-2">
                  <span className="text-xs font-mono text-cyan-300 font-bold">3. MOC OBLICZENIOWA (P = F²)</span>
                  <p className="text-2xl sm:text-3xl font-black text-cyan-300 font-mono">
                    {orbitalTelemetry.pCompMantissa} × 10^{orbitalTelemetry.pCompExponent}{' '}
                    <span className="text-xs">op/s</span>
                  </p>
                  <p className="text-xs font-mono text-stone-300">P_comp = (M + F)^E_err + 2^N</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-3xl bg-stone-900/85 border border-amber-500/25">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-stone-300">Populacja Skanowana LEO (H_p):</span>
                    <span className="text-amber-400 font-bold">{populationBillions.toFixed(1)} mld ludzi</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="10.0"
                    step="0.1"
                    value={populationBillions}
                    onChange={(e) => setPopulationBillions(Number(e.target.value))}
                    className="w-full h-2.5 bg-stone-800 rounded-lg accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-stone-300">Wskaźnik Rezonansu Orbitalnego Tytana:</span>
                    <span className="text-cyan-400 font-bold">{titanOrbitalBoost.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="2.5"
                    step="0.05"
                    value={titanOrbitalBoost}
                    onChange={(e) => setTitanOrbitalBoost(Number(e.target.value))}
                    className="w-full h-2.5 bg-stone-800 rounded-lg accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/25 space-y-4">
                  <h3 className="font-bold text-lg text-white">
                    {isPl ? 'Macierz 9 Anomalii Planetarnych' : '9-Item Planetary Anomaly Matrix'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {anomalyMatrix.map((item) => (
                      <div key={item.symbol} className="p-3 rounded-2xl bg-stone-950 border border-stone-800">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-black text-amber-400">{item.symbol}</span>
                          <span className="text-[10px] font-mono text-stone-500">{item.unit}</span>
                        </div>
                        <p className="text-xl font-black text-white font-mono mt-1">{item.value}</p>
                        <p className="text-[11px] text-stone-400 mt-0.5 line-clamp-1">
                          {isPl ? item.namePl : item.nameEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 p-6 rounded-3xl bg-stone-900/90 border border-cyan-500/30 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="font-bold text-lg text-white">Konstelacja LEO & Pasma Fal Mózgowych</h3>
                    <span className="text-xs font-mono text-cyan-300">
                      h(t) = {orbitalTelemetry.heightKm} km | i(t) = {orbitalTelemetry.inclinationDeg}°
                    </span>
                  </div>

                  <InlineBrainwaveChart data={brainwaveChartData} />

                  <div className="p-4 rounded-2xl bg-stone-950 border border-amber-500/25 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-400 font-bold">
                        KLUCZE POSTKWANTOWE (KYBER-1024 / CHACHA20)
                      </span>
                      <button
                        type="button"
                        onClick={regenerateQuantumKeys}
                        className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[11px] font-mono font-bold cursor-pointer"
                      >
                        Rotuj Klucze TRNG
                      </button>
                    </div>
                    <div className="text-[11px] font-mono space-y-1">
                      <p className="text-emerald-300 truncate">
                        <strong>Kanał Alfa:</strong> {alfaKeyHex}
                      </p>
                      <p className="text-cyan-300 truncate">
                        <strong>Kanał Beta:</strong> {betaKeyHex}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 5. 12 LEGALNYCH HACKÓW, KONSOLA TAKTYCZNA & BRAMKI WOC / NASA        */}
          {/* ==================================================================== */}
          {activeTab === 'hacks-connectors' && (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                    ETHICAL PENTESTING & LIVE TACTICAL CONSOLE • VIRTUAL CONNECTORS API (WOC & NASA)
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                    {isPl
                      ? '12 Legalnych Hacków Etycznych, Konsola Taktyczna & Bramki WOC / NASA'
                      : '12 Ethical Defensive Mechanics, Tactical Console & WOC / NASA Connectors'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleRunAllActiveHacksScan}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-xs shadow-lg shadow-emerald-500/20 transition cursor-pointer"
                >
                  <span>
                    {isPl
                      ? `Audyt Aktywnych Hacków (${tacticalReadiness.activeCount}/12)`
                      : `Audit Active Hacks (${tacticalReadiness.activeCount}/12)`}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {twelveLegalHacks.map((hack) => {
                  const isActive = executedHacks.includes(hack.id);
                  const isInspected = inspectedHack?.id === hack.id;
                  return (
                    <div
                      key={hack.id}
                      onClick={() => handleInspectHack(hack)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleInspectHack(hack);
                        }
                      }}
                      className={`p-4 rounded-2xl text-left border transition cursor-pointer flex flex-col justify-between ${
                        isInspected
                          ? 'bg-amber-500/15 border-amber-400 ring-2 ring-amber-400/40'
                          : isActive
                          ? 'bg-emerald-500/12 border-emerald-500/50 hover:border-emerald-400'
                          : 'bg-stone-900/85 border-stone-800 hover:border-amber-500/35'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-mono font-black text-amber-400">#{hack.num}</span>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                              isActive ? 'bg-emerald-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                            }`}
                          >
                            {isActive ? 'ACTIVE' : 'STANDBY'}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-white">{hack.name}</h3>
                        <p className="text-[11px] font-mono text-cyan-300 mt-0.5">{hack.domains}</p>
                        <p className="text-xs text-stone-400 mt-1.5 line-clamp-2">{hack.desc}</p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-stone-800/80 flex items-center justify-between gap-2 text-[10px] font-mono">
                        <span className="text-emerald-300 truncate">{hack.formulaImpact}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleHackExecution(hack.id);
                          }}
                          className={`px-2 py-0.5 rounded font-bold shrink-0 cursor-pointer ${
                            isActive
                              ? 'bg-emerald-500/25 text-emerald-200 hover:bg-rose-500/30 hover:text-rose-200'
                              : 'bg-amber-500/20 text-amber-200 hover:bg-emerald-500/30 hover:text-emerald-200'
                          }`}
                        >
                          {isPl ? (isActive ? 'Wyłącz' : 'Włącz') : isActive ? 'Off' : 'On'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-stone-950 via-[#0a1622] to-stone-950 border border-cyan-500/40 space-y-5 shadow-2xl">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-[10px] font-mono mb-1.5">
                      <span>
                        TACTICAL HACK CONSOLE • #{inspectedHack.num} {inspectedHack.name.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white">
                      {isPl
                        ? `Konsola Operacji Taktycznych: #${inspectedHack.num} ${inspectedHack.name}`
                        : `Tactical Operations Console: #${inspectedHack.num} ${inspectedHack.name}`}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => appendTacticalConsoleLog(inspectedHack, 'SCAN', executedHacks.includes(inspectedHack.id))}
                      className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 font-mono font-bold text-xs cursor-pointer"
                    >
                      {isPl ? 'Wykonaj Skan Taktyczny' : 'Run Tactical Scan'}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleHackExecution(inspectedHack.id)}
                      className={`px-4 py-2 rounded-xl font-mono font-black text-xs cursor-pointer transition ${
                        executedHacks.includes(inspectedHack.id)
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950'
                          : 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                      }`}
                    >
                      {executedHacks.includes(inspectedHack.id)
                        ? isPl
                          ? 'Dezaktywuj Hack w VM'
                          : 'Deactivate Hack in VM'
                        : isPl
                        ? 'Aktywuj Hack w VM'
                        : 'Activate Hack in VM'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="p-4 rounded-2xl bg-stone-900/90 border border-amber-500/30 space-y-2">
                      <span className="text-[11px] font-mono text-amber-400 font-bold uppercase block">
                        {isPl
                          ? 'WPŁYW NA SYSTEM INFORMACYJNY, SUPER-INTELIGENCJĘ I SUPER-PROCESY'
                          : 'IMPACT ON INFO SYSTEM, SUPER-INTELLIGENCE & SUPER-PROCESSES'}
                      </span>
                      <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                        {isPl ? inspectedHack.tacticalEffectPl : inspectedHack.tacticalEffectEn}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-stone-900/90 border border-emerald-500/30 space-y-2">
                      <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase block">
                        {isPl ? 'SEKWENCJA OPERACJI WYKONYWANYCH W VM' : 'EXECUTION SEQUENCE IN VM'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-stone-300 font-mono">
                        {(isPl ? inspectedHack.operationsPl : inspectedHack.operationsEn).map((op, idx) => (
                          <li key={idx} className="p-2 rounded-xl bg-stone-950/90 border border-stone-800/80">
                            {op}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-cyan-300 font-bold uppercase">
                        {isPl ? 'DZIENNIK ZDARZEŃ TAKTYCZNYCH KONSOLI' : 'TACTICAL CONSOLE EVENT STREAM'}
                      </span>
                      <select
                        value={consoleFilterHackId}
                        onChange={(e) => setConsoleFilterHackId(e.target.value)}
                        className="bg-stone-900 text-xs font-mono text-amber-300 px-2.5 py-1 rounded-lg border border-stone-700 focus:outline-none cursor-pointer"
                      >
                        <option value="ALL">
                          {isPl ? 'Wszystkie hacki (Log zbiorczy)' : 'All hacks (Unified log)'}
                        </option>
                        {twelveLegalHacks.map((h) => (
                          <option key={h.id} value={h.id}>
                            #{h.num} {h.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-black/85 border border-stone-800 max-h-72 overflow-y-auto space-y-2.5 font-mono text-xs">
                      {visibleConsoleLogs.map((entry) => (
                        <div key={entry.id} className="p-3 rounded-xl bg-stone-950 border border-stone-800/90 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="text-cyan-400 font-bold">
                              [{entry.timestamp}] #{entry.hackNum} {entry.hackName}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
                              {entry.actionType}
                            </span>
                          </div>
                          <p className="text-[11px] text-amber-300 break-all">$ {entry.command}</p>
                          <p className="text-[11px] text-stone-300 leading-snug">
                            {isPl ? entry.summaryPl : entry.summaryEn}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {connectorCopied && (
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-mono text-emerald-300">
                  Skopiowano ładunek JSON: <strong>{connectorCopied}</strong>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-stone-900/90 border border-emerald-500/35 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-emerald-400 font-bold">
                        WOC DEFENSIVE API CONNECTOR
                      </span>
                      <h3 className="text-lg font-black text-white">Poligon WOC (Cyber-Obrona)</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyPayload('WOC Cyber Defense JSON', wocPayloadJson)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <SvgIcon name="copy" className="w-3.5 h-3.5" />
                      <span>Kopiuj JSON</span>
                    </button>
                  </div>
                  <pre className="bg-stone-950 p-4 rounded-2xl border border-stone-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-64">
                    {wocPayloadJson}
                  </pre>
                </div>

                <div className="p-6 rounded-3xl bg-stone-900/90 border border-cyan-500/35 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-cyan-400 font-bold">
                        NASA DRAGONFLY TELEMETRY CONNECTOR
                      </span>
                      <h3 className="text-lg font-black text-white">NASA Dragonfly (Tytan 2028–2034)</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyPayload('NASA Dragonfly Telemetry JSON', nasaPayloadJson)}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <SvgIcon name="copy" className="w-3.5 h-3.5" />
                      <span>Kopiuj JSON</span>
                    </button>
                  </div>
                  <pre className="bg-stone-950 p-4 rounded-2xl border border-stone-800 text-[11px] font-mono text-cyan-300 overflow-x-auto max-h-64">
                    {nasaPayloadJson}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 6. KARTA POKŁADOWA 3D (PNG 1400x620)                                 */}
          {/* ==================================================================== */}
          {activeTab === 'boarding' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                    DRAGONFLY BOARDING PASS • TITAN 2028–2034
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                    {isPl
                      ? 'Interaktywna Karta Pokładowa 3D & Eksport PNG (1400×620)'
                      : 'Interactive 3D Boarding Pass & Official PNG Export (1400×620)'}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!isEditingName ? (
                    <button
                      type="button"
                      onClick={() => {
                        setTempName(passengerName);
                        setIsEditingName(true);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/40 text-amber-300 text-xs font-bold cursor-pointer"
                    >
                      {isPl ? 'Edytuj Pasażera' : 'Edit Passenger'}
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-stone-900 p-1 rounded-xl border border-amber-400">
                      <input
                        type="text"
                        value={tempName}
                        onChange={(e) => setTempName(e.target.value)}
                        className="bg-stone-950 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg focus:outline-none w-44"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (tempName.trim()) setPassengerName(tempName.trim());
                          setIsEditingName(false);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-500 text-stone-950 text-xs font-black cursor-pointer"
                      >
                        Zapisz
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsCardFlipped(!isCardFlipped)}
                    className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 text-xs font-bold cursor-pointer"
                  >
                    {isCardFlipped ? 'Awans (Przód)' : 'Rewers (Tył)'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadBoardingPassPng(activePassenger)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-xs shadow-lg shadow-amber-500/25 cursor-pointer"
                  >
                    <SvgIcon name="download" className="w-4 h-4" />
                    <span>Pobierz PNG (1400×620)</span>
                  </button>
                </div>
              </div>

              <div
                ref={cardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 })}
                className="w-full max-w-5xl mx-auto"
                style={{ perspective: '1400px' }}
              >
                <div
                  className="relative w-full rounded-3xl transition-transform duration-200 ease-out shadow-2xl"
                  style={{
                    transform: `rotateX(${tilt.rotateX}deg) rotateY(${
                      isCardFlipped ? tilt.rotateY + 180 : tilt.rotateY
                    }deg)`,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {!isCardFlipped ? (
                    <div className="grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border-2 border-amber-400/50 shadow-2xl">
                      <div className="md:col-span-4 bg-gradient-to-b from-[#6b2d0c] via-[#c86419] to-[#2b1206] p-6 flex flex-col items-center justify-between text-center border-b md:border-b-0 md:border-r border-amber-300/30">
                        <span className="text-[11px] font-mono tracking-[0.22em] text-amber-200/90 uppercase">
                          DRAGONFLY BOARDING PASS
                        </span>
                        <div className="my-2 flex flex-col items-center">
                          <DragonflyLogo className="w-16 h-14" color="#F59E0B" />
                          <span className="text-2xl font-black tracking-wider text-white mt-1">DRAGONFLY</span>
                        </div>
                        <StylizedQRCode passengerName={passengerName} />
                        <div className="text-xs font-mono text-amber-100 space-y-0.5 mt-2">
                          <p className="font-bold">nasa.gov</p>
                          <p className="text-amber-200/80">nasa.gov/dragonfly</p>
                        </div>
                      </div>

                      <div className="md:col-span-8 bg-gradient-to-br from-[#edd0b6] via-[#dfb28c] to-[#c58d60] text-stone-900 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                        <div className="flex items-center justify-between gap-4 flex-wrap">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-[#0B3D91] text-white font-black text-xs flex items-center justify-center border-2 border-white shadow">
                              NASA
                            </div>
                            <span className="text-sm sm:text-base font-semibold text-stone-900">
                              National Aeronautics and Space Administration
                            </span>
                          </div>
                          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-stone-900/10 text-stone-900">
                            {activePassenger.id} • {activePassenger.seat}
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <p className="text-[11px] font-mono uppercase tracking-widest text-stone-700">
                              {activePassenger.role}
                            </p>
                            <h3 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-950 leading-none mt-1">
                              {passengerName}
                            </h3>
                          </div>
                          <DragonflyCraftIllustration rotorsSpinning={true} thrustLevel={75} className="w-44 h-28 shrink-0" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border-y border-stone-900/20 py-3.5">
                          <div className="space-y-1">
                            <p>
                              <strong>TYPE:</strong> ROTORCRAFT
                            </p>
                            <p>
                              <strong>LAUNCH VEHICLE:</strong> SPACEX FALCON HEAVY
                            </p>
                            <p>
                              <strong>MISSION:</strong> TO EXPLORE TITAN&apos;S UNIQUE ENVIRONMENT AND CHEMISTRY
                            </p>
                          </div>
                          <div className="space-y-1 sm:border-l sm:border-stone-900/20 sm:pl-4">
                            <p>
                              <strong>DIMENSIONS:</strong> 12.5 FT (3.85 M) LONG
                            </p>
                            <p>12.5 FT (3.85 M) WIDE</p>
                            <p>5.5 FT (1.75 M) TALL</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 font-mono text-xs font-black text-stone-900">
                          <span>EARTH</span>
                          <div className="flex-1 border-b-2 border-dotted border-stone-800/60 mx-2 relative" />
                          <span>TITAN</span>
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-1 text-stone-900">
                          <div>
                            <span className="text-[10px] font-mono uppercase text-stone-700 block">
                              SCHEDULED DEPARTURE
                            </span>
                            <p className="text-lg sm:text-2xl font-black">JULY 2028</p>
                          </div>
                          <div className="text-center">
                            <span className="text-[10px] font-mono uppercase text-stone-700 block">
                              APPROX. MILES TRAVELED
                            </span>
                            <p className="text-base sm:text-2xl font-black font-mono">2,200,000,000</p>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-mono uppercase text-stone-700 block">
                              ESTIMATED ARRIVAL
                            </span>
                            <p className="text-lg sm:text-2xl font-black">DEC 2034</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-3xl bg-gradient-to-br from-stone-900 via-[#1b1208] to-stone-950 border-2 border-amber-400/50 p-6 sm:p-8 text-amber-50 space-y-4">
                      <div className="flex items-center justify-between border-b border-amber-500/25 pb-3">
                        <span className="font-mono text-xs text-amber-400 font-bold">
                          SYMBIO-NET / MISSION TITAN TELEMETRY REVERSE
                        </span>
                        <span className="font-mono text-xs text-emerald-400">{activePassenger.status}</span>
                      </div>
                      <p className="text-sm text-stone-300">{activePassenger.note}</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                          <span className="text-stone-400 block">M_SYMB</span>
                          <span className="text-amber-400 font-bold">{symbioValuation.mSymb.toFixed(2)}x</span>
                        </div>
                        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                          <span className="text-stone-400 block">M_MAGIC</span>
                          <span className="text-purple-300 font-bold">{magicMultiplierEngine.mMagic.toFixed(2)}x</span>
                        </div>
                        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                          <span className="text-stone-400 block">MOC (P)</span>
                          <span className="text-cyan-300 font-bold">
                            {orbitalTelemetry.pCompMantissa}e{orbitalTelemetry.pCompExponent}
                          </span>
                        </div>
                        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                          <span className="text-stone-400 block">MASA</span>
                          <span className="text-emerald-300 font-bold">{activePassenger.weightKg} kg</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 7. MANIFEST ZAŁOGI                                                   */}
          {/* ==================================================================== */}
          {activeTab === 'crew' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                    MULTI-PASSENGER & CREW MANIFEST • LOCALSTORAGE PERSISTENT
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                    {isPl
                      ? `Manifest Załogi i Uczestników Misji (${passengers.length})`
                      : `Mission Crew & Passenger Manifest (${passengers.length})`}
                  </h2>
                </div>

                <input
                  type="text"
                  value={crewSearch}
                  onChange={(e) => setCrewSearch(e.target.value)}
                  placeholder="Szukaj uczestnika lub fotela..."
                  className="bg-stone-900 border border-amber-500/30 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400 w-full md:w-64"
                />
              </div>

              {crewFeedback && (
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-mono text-emerald-300">
                  {crewFeedback}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleAddOrUpdatePassenger}
                  className="lg:col-span-5 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-4"
                >
                  <h3 className="font-bold text-lg text-white border-b border-stone-800 pb-2.5">
                    {editingCrewId ? 'Edytuj Uczestnika Misji' : 'Dodaj Nowego Uczestnika Misji'}
                  </h3>

                  <div>
                    <label className="text-xs font-mono text-stone-400 block mb-1">Imię i nazwisko *</label>
                    <input
                      type="text"
                      required
                      value={newCrewName}
                      onChange={(e) => setNewCrewName(e.target.value)}
                      placeholder="np. Dr. Anna Nowak"
                      className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-mono text-stone-400 block mb-1">Rola w misji</label>
                      <input
                        type="text"
                        value={newCrewRole}
                        onChange={(e) => setNewCrewRole(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-mono text-stone-400 block mb-1">Masa (kg)</label>
                      <input
                        type="number"
                        min="30"
                        max="180"
                        value={newCrewWeight}
                        onChange={(e) => setNewCrewWeight(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-stone-400 block mb-1">Kapsuła / Fotel</label>
                    <input
                      type="text"
                      value={newCrewSeat}
                      onChange={(e) => setNewCrewSeat(e.target.value)}
                      placeholder="np. POD-02 / SEAT B2"
                      className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-stone-400 block mb-1">Notatka telemetrii</label>
                    <textarea
                      rows="2"
                      value={newCrewNote}
                      onChange={(e) => setNewCrewNote(e.target.value)}
                      placeholder="Specjalizacja, eksperyment lub uwaga..."
                      className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="submit"
                      className="flex-1 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs cursor-pointer"
                    >
                      {editingCrewId ? 'Zapisz zmiany' : 'Dodaj do manifestu'}
                    </button>
                    {editingCrewId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCrewId(null);
                          setNewCrewName('');
                          setNewCrewSeat('');
                          setNewCrewNote('');
                        }}
                        className="py-3 px-3 rounded-xl bg-stone-800 text-stone-300 text-xs font-bold cursor-pointer"
                      >
                        Anuluj
                      </button>
                    )}
                  </div>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {passengers
                    .filter((p) => {
                      const q = crewSearch.toLowerCase();
                      return (
                        !q ||
                        p.name.toLowerCase().includes(q) ||
                        p.role.toLowerCase().includes(q) ||
                        p.seat.toLowerCase().includes(q)
                      );
                    })
                    .map((p) => {
                      const isCurrent = p.id === activePassenger.id;
                      return (
                        <div
                          key={p.id}
                          className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isCurrent
                              ? 'bg-amber-500/15 border-amber-400'
                              : 'bg-stone-900/85 border-stone-800 hover:border-amber-500/30'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-mono text-amber-400 font-bold">{p.id}</span>
                              <span className="text-xs font-mono px-2 py-0.5 rounded bg-stone-950 text-cyan-300 border border-cyan-500/30">
                                {p.seat}
                              </span>
                              {isCurrent && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500 text-stone-950 font-black">
                                  AKTYWNY
                                </span>
                              )}
                            </div>
                            <h4 className="font-bold text-base text-white">{p.name}</h4>
                            <p className="text-xs text-stone-300">{p.role}</p>
                            <p className="text-[11px] text-stone-400">{p.note}</p>
                          </div>

                          <div className="flex sm:flex-col items-end gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setActivePassengerId(p.id)}
                              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs cursor-pointer"
                            >
                              Aktywuj
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCrewId(p.id);
                                setNewCrewName(p.name);
                                setNewCrewRole(p.role);
                                setNewCrewSeat(p.seat);
                                setNewCrewWeight(p.weightKg);
                                setNewCrewNote(p.note);
                              }}
                              className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs cursor-pointer"
                            >
                              Edytuj
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownloadBoardingPassPng(p)}
                              className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-bold text-xs cursor-pointer"
                            >
                              PNG
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 8. TRAJEKTORIA LOTU 2028–2034                                       */}
          {/* ==================================================================== */}
          {activeTab === 'trajectory' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                    DEEP SPACE TRAJECTORY • JULY 2028 – DEC 2034
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                    {isPl
                      ? 'Trajektoria Lotu Ziemia – Tytan (2.2 Mld Mil)'
                      : 'Earth – Titan Deep Space Trajectory (2.2B Miles)'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlayingTrajectory(!isPlayingTrajectory)}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs cursor-pointer"
                >
                  {isPlayingTrajectory ? 'Pauza Symulacji' : 'Uruchom Trajektorię'}
                </button>
              </div>

              <div className="p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-amber-300 font-bold">Postęp misji: {missionProgress.toFixed(1)}%</span>
                  <span className="text-cyan-300">
                    Przebyty dystans: ~{Math.round((missionProgress / 100) * 2200).toLocaleString('pl-PL')} mln mil
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.5"
                  value={missionProgress}
                  onChange={(e) => setMissionProgress(Number(e.target.value))}
                  className="w-full h-3 bg-stone-800 rounded-lg accent-amber-500 cursor-pointer"
                />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
                  {[
                    { phase: '2028 • Start Falcon Heavy', detail: 'Wyjście z orbity okołoziemskiej i manewr TLI.' },
                    { phase: '2029–2031 • Asysty Grawitacyjne', detail: 'VEEGA / asysty planetarne w Układzie Słonecznym.' },
                    { phase: '2032–2033 • Podejście do Saturna', detail: 'Korekcja kursu w kierunku układu pierścieni Saturna.' },
                    { phase: '2034 • Wejście w Tytana', detail: 'Aerohamowanie, EDL oraz loty Dragonfly nad Shangri-La.' }
                  ].map((step) => (
                    <div key={step.phase} className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800">
                      <p className="font-bold text-amber-400">{step.phase}</p>
                      <p className="text-stone-400 mt-1">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 9. KOKPIT OKTOKOPTERA TITAN DRAGONFLY                                */}
          {/* ==================================================================== */}
          {activeTab === 'cockpit' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                    TITAN ROTORCRAFT FLIGHT DECK • MMRTG POWERED
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                    {isPl
                      ? 'Kokpit Oktokoptera na Tytanie (-179.5 °C)'
                      : 'Titan Octocopter Flight Deck (-179.5 °C)'}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setRotorsActive(!rotorsActive)}
                    className={`px-4 py-2 rounded-xl font-black text-xs cursor-pointer ${
                      rotorsActive ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-200'
                    }`}
                  >
                    {rotorsActive ? 'Wirniki: AKTYWNE' : 'Wirniki: WSTRZYMANE'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const z = titanZones[selectedZone];
                      setDiscoveredSamples((prev) => [
                        {
                          id: `s-${Date.now()}`,
                          zone: z.name,
                          compound: z.sample.compound,
                          formula: z.sample.formula,
                          significance: z.sample.significance
                        },
                        ...prev
                      ]);
                    }}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-stone-950 font-black text-xs cursor-pointer"
                  >
                    Pobierz Próbkę Powierzchni
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-6 rounded-3xl bg-gradient-to-b from-[#2b1407] via-[#6b3210] to-stone-950 border border-amber-500/35 flex flex-col items-center justify-between min-h-[320px]">
                  <div className="w-full flex justify-between text-xs font-mono text-amber-200">
                    <span>STREFA: {titanZones[selectedZone].name}</span>
                    <span>WYSOKOŚĆ: {currentAltitude} m</span>
                  </div>

                  <div style={{ animation: rotorsActive ? 'floatCraft 4s ease-in-out infinite' : 'none' }}>
                    <DragonflyCraftIllustration
                      rotorsSpinning={rotorsActive}
                      thrustLevel={Math.min(100, Math.round((targetAltitude / 800) * 100))}
                      className="w-72 h-48"
                    />
                  </div>

                  <div className="w-full space-y-2">
                    <div className="flex justify-between text-xs font-mono text-amber-200">
                      <span>Docelowa wysokość lotu:</span>
                      <span className="font-bold text-amber-300">{targetAltitude} m</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="800"
                      step="10"
                      value={targetAltitude}
                      onChange={(e) => setTargetAltitude(Number(e.target.value))}
                      className="w-full h-2.5 bg-stone-900 rounded-lg accent-amber-400 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/25 space-y-4">
                  <h3 className="font-bold text-base text-white">Wybór Strefy Lądowania & Próbki</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {Object.entries(titanZones).map(([key, z]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedZone(key)}
                        className={`p-3 rounded-2xl text-left border transition cursor-pointer ${
                          selectedZone === key
                            ? 'bg-amber-500/20 border-amber-400'
                            : 'bg-stone-950 border-stone-800 hover:border-amber-500/30'
                        }`}
                      >
                        <div className="flex justify-between text-xs font-bold text-white">
                          <span>{z.name}</span>
                          <span className="font-mono text-amber-400">{z.temp}</span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-1">{z.terrainDesc}</p>
                      </button>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 font-mono text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-stone-400">Zasilanie MMRTG:</span>
                      <span className="text-emerald-400 font-bold">{mmrtgPower.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Zebrane próbki:</span>
                      <span className="text-amber-300 font-bold">{discoveredSamples.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 10. LABORATORIUM DRAMS 3D                                            */}
          {/* ==================================================================== */}
          {activeTab === 'cryolab' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                  DRAGONS MASS SPECTROMETER • CRYO-ASTROBIOLOGY LAB
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                  {isPl
                    ? 'Spektrometria Masowa DraMS & Analiza Związków Prebiotycznych'
                    : 'DraMS Mass Spectrometry & Prebiotic Chemistry Lab'}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-4">
                  <h3 className="font-bold text-base text-white">Wybierz Próbkę Kriogeniczną</h3>
                  <div className="space-y-2">
                    {Object.entries(bioSamplesCatalog).map(([key, sample]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setSelectedBioSample(key);
                          setSpectrumRevealed(true);
                        }}
                        className={`w-full p-3.5 rounded-2xl text-left border transition cursor-pointer ${
                          selectedBioSample === key
                            ? 'bg-cyan-500/20 border-cyan-400'
                            : 'bg-stone-950 border-stone-800 hover:border-cyan-500/30'
                        }`}
                      >
                        <div className="flex justify-between text-xs font-bold text-white">
                          <span>{sample.name}</span>
                          <span className="font-mono text-cyan-300">{sample.formula}</span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-1">{sample.insight}</p>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setLaserFiring(true);
                      setTimeout(() => {
                        setLaserFiring(false);
                        setSpectrumRevealed(true);
                      }, 600);
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-amber-500 text-stone-950 font-black text-xs cursor-pointer"
                  >
                    {laserFiring ? 'Desorpcja Laserowa (UV/IR)...' : `Wystrzel Impuls Laserowy (${laserEnergy} mJ)`}
                  </button>
                </div>

                <div className="lg:col-span-7 p-6 rounded-3xl bg-stone-900/90 border border-cyan-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-white">
                      Widmo Masowe m/z — {bioSamplesCatalog[selectedBioSample].name}
                    </h3>
                    <span className="text-xs font-mono text-cyan-300">
                      Masa: {bioSamplesCatalog[selectedBioSample].molarMass}
                    </span>
                  </div>

                  {spectrumRevealed && (
                    <div className="space-y-3 pt-2">
                      {bioSamplesCatalog[selectedBioSample].peaks.map((pk) => (
                        <div key={pk.mz} className="space-y-1 font-mono text-xs">
                          <div className="flex justify-between text-stone-300">
                            <span>
                              m/z {pk.mz} ({pk.label})
                            </span>
                            <span className="text-cyan-300 font-bold">{pk.intensity}%</span>
                          </div>
                          <div className="w-full h-3 bg-stone-950 rounded-full overflow-hidden border border-stone-800">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-400 to-amber-400 rounded-full"
                              style={{ width: `${pk.intensity}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 11. SYMULATOR WEJŚCIA W ATMOSFERĘ (EDL) I LIDAR 3D                   */}
          {/* ==================================================================== */}
          {activeTab === 'edl-sim' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                    ENTRY, DESCENT & LANDING • 3D LIDAR TERRAIN SCANNER
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                    {isPl
                      ? 'Symulator Wejścia w Atmosferę Tytana (EDL) i LIDAR 3D'
                      : 'Titan Entry, Descent & Landing (EDL) + 3D LIDAR Simulator'}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (edlAltitude <= 0) {
                        setEdlAltitude(120000);
                        setEdlVelocity(7200);
                        setEdlStage('ENTRY');
                      }
                      setEdlRunning(!edlRunning);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs cursor-pointer"
                  >
                    {edlRunning ? 'Wstrzymaj EDL' : 'Start Sekwencji EDL'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEdlRunning(false);
                      setEdlAltitude(120000);
                      setEdlVelocity(7200);
                      setEdlTerrainOffset(0);
                      setEdlStage('ENTRY');
                      setEdlLog('Zresetowano symulację EDL (120 km).');
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-stone-800 text-stone-200 font-bold text-xs cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                  <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">FAZA LOTU</span>
                    <span className="text-base font-black text-amber-400">{edlStage}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">WYSOKOŚĆ</span>
                    <span className="text-base font-black text-cyan-300">{edlAltitude.toLocaleString('pl-PL')} m</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">PRĘDKOŚĆ</span>
                    <span className="text-base font-black text-emerald-300">{edlVelocity} m/s</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">KOREKTA LIDAR</span>
                    <span className="text-base font-black text-white">{edlTerrainOffset} m</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-stone-300">Korekta boczna względem bezpiecznej wydmy (cel: 0 m):</span>
                    <span className="text-amber-400 font-bold">{edlTerrainOffset} m</span>
                  </div>
                  <input
                    type="range"
                    min="-60"
                    max="60"
                    step="2"
                    value={edlTerrainOffset}
                    onChange={(e) => setEdlTerrainOffset(Number(e.target.value))}
                    className="w-full h-2.5 bg-stone-800 rounded-lg accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-stone-950 border border-cyan-500/30 text-xs font-mono text-cyan-200">
                  {edlLog}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* 12. KOPILOT AI TITAN-CORE & ATESTACJA SHA-256                       */}
          {/* ==================================================================== */}
          {activeTab === 'ai-copilot' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                  TITAN-CORE & SYMBIO-NET SUPER-AI • CRYPTOGRAPHIC SHA-256 ATTESTATION
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                  {isPl
                    ? 'Kopilot AI TITAN-CORE i Kryptograficzna Atestacja SHA-256'
                    : 'TITAN-CORE AI Copilot & SHA-256 Cryptographic Attestation'}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-6 rounded-3xl bg-stone-900/90 border border-cyan-500/35 space-y-4">
                  <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                    {aiMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-3.5 rounded-2xl text-xs sm:text-sm ${
                          msg.sender === 'ai'
                            ? 'bg-stone-950 border border-cyan-500/30 text-cyan-100'
                            : 'bg-amber-500/15 border border-amber-400/40 text-amber-100 ml-6'
                        }`}
                      >
                        <div className="flex justify-between text-[10px] font-mono text-stone-400 mb-1">
                          <span>{msg.sender === 'ai' ? 'TITAN-CORE AI' : passengerName}</span>
                          <span>{msg.timestamp}</span>
                        </div>
                        <p className="leading-relaxed">{msg.text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      'Jaki mam stan konta i wypłat PayPal?',
                      'Raport koparki VM i anomalii',
                      'Pokaż moc obliczeniową P i M_magic'
                    ].map((quick) => (
                      <button
                        key={quick}
                        type="button"
                        onClick={() => handleSendAiCommand(quick)}
                        className="px-3 py-1.5 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-700 text-[11px] font-mono text-amber-300 cursor-pointer"
                      >
                        {quick}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendAiCommand();
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      placeholder="Zadaj pytanie kopilotowi TITAN-CORE..."
                      className="flex-1 bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!recognitionRef.current) return;
                        if (isListeningSpeech) {
                          recognitionRef.current.stop();
                          setIsListeningSpeech(false);
                        } else {
                          setIsListeningSpeech(true);
                          recognitionRef.current.start();
                        }
                      }}
                      className={`px-3 py-2.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                        isListeningSpeech
                          ? 'bg-rose-500 text-white border-rose-300'
                          : 'bg-stone-950 text-cyan-300 border-stone-700'
                      }`}
                    >
                      {isListeningSpeech ? 'STOP' : 'MIC'}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-stone-950 font-black text-xs cursor-pointer"
                    >
                      Wyślij
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-5 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 space-y-4">
                  <h3 className="font-bold text-base text-white">Atestacja Kryptograficzna SHA-256</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    Skrót SHA-256 wiąże tożsamość operatora ({passengerName}), fotel ({activePassenger.seat}),
                    mnożniki M_symb oraz M_magic i globalną moc obliczeniową P.
                  </p>
                  <div className="p-4 rounded-2xl bg-stone-950 border border-amber-500/25 font-mono text-[11px] text-amber-300 break-all">
                    {cryptoHash || 'Obliczanie skrótu SHA-256...'}
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadFullJson}
                    className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs cursor-pointer"
                  >
                    Pobierz Pełny Raport JSON
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </MissionErrorBoundary>
  );
}

export default MissionTitanApp;