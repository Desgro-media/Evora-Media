/**
 * Line art of the camera's back. The coordinates match the render in camera-back.webp
 * (1200 x 780), which is why the crossfade between them lines up exactly.
 */
const r = (x: number, y: number, w: number, h: number, rx: number) => ({ x, y, width: w, height: h, rx });
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function CameraBack({ portrait }: { portrait: boolean }) {
  return (
    <svg viewBox={portrait ? "0 0 780 1200" : "0 0 1200 780"} className="absolute inset-0 size-full" aria-hidden>
      <g transform={portrait ? "translate(780 0) rotate(90)" : undefined} fill="#F8F7F6" stroke="#000" strokeWidth="2.5" strokeLinejoin="round">
        <rect {...r(12, 196, 40, 70, 12)} /><rect {...r(1148, 196, 40, 70, 12)} />
        <path d="M400 160 446 56 462 44H678L694 56 740 160Z" />
        <rect {...r(120, 100, 150, 60, 10)} />
        {range(14).map((i) => <path key={i} d={`M${129.5 + i * 10} 108V144`} strokeWidth="1.5" />)}
        <rect {...r(945, 130, 130, 30, 8)} />
        <rect {...r(962, 106, 96, 34, 12)} fill="#FF0033" />
        <rect {...r(40, 150, 1120, 600, 56)} />
        <rect {...r(884, 206, 262, 520, 34)} strokeWidth="1.5" /><rect {...r(54, 206, 66, 520, 30)} strokeWidth="1.5" />
        <rect {...r(470, 66, 200, 98, 22)} /><rect {...r(495, 86, 150, 58, 12)} strokeWidth="1.5" />
        <rect {...r(130, 212, 740, 496, 22)} /><rect {...r(152, 232, 696, 456, 8)} strokeWidth="1.5" />
        <rect {...r(1000, 166, 120, 28, 10)} />
        {range(13).map((i) => <path key={i} d={`M${1009 + i * 8.3} 170V190`} strokeWidth="1.5" />)}
        <circle cx="1015" cy="450" r="92" /><circle cx="1015" cy="450" r="78" strokeWidth="1.5" /><circle cx="1015" cy="450" r="38" />
        {[[935, 265], [1085, 265], [935, 640], [1085, 640]].map(([x, y]) => (
          <g key={`${x}${y}`}><circle cx={x} cy={y} r="28" strokeWidth="1.5" /><circle cx={x} cy={y} r="22" /></g>
        ))}
      </g>
    </svg>
  );
}
