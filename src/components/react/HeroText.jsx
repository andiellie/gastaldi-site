import { useEffect, useRef, useState } from 'react';
import TechText from './TechText.jsx';

/* ---------- color helpers ---------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const hsvToRgb = (h, s, v) => {
  const f = n => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5), f(3), f(1)].map(x => Math.round(x * 255));
};

const rgbToHsv = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, max ? d / max : 0, max];
};

const toHex = rgb => rgb.map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
const fromHex = hex => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/* Figma-ish dark UI tokens */
const UI = {
  panel: '#2c2c2c',
  border: '#3d3d3d',
  field: '#383838',
  text: '#ffffff',
  muted: '#9a9a9a',
  blue: '#0d99ff'
};

/* A draggable surface that reports a 0-1 position. */
const useDrag = onMove => {
  const ref = useRef(null);
  const handle = e => {
    const rect = ref.current.getBoundingClientRect();
    onMove(clamp((e.clientX - rect.left) / rect.width), clamp((e.clientY - rect.top) / rect.height));
  };
  return {
    ref,
    onPointerDown: e => {
      e.currentTarget.setPointerCapture(e.pointerId);
      handle(e);
    },
    onPointerMove: e => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) handle(e);
    }
  };
};

const thumb = (left, top, color) => ({
  position: 'absolute',
  left: `${left * 100}%`,
  top: `${top * 100}%`,
  width: 12,
  height: 12,
  marginLeft: -6,
  marginTop: -6,
  borderRadius: '50%',
  background: color,
  border: '2px solid #fff',
  boxShadow: '0 0 0 1px rgba(0,0,0,.35), 0 1px 4px rgba(0,0,0,.4)',
  pointerEvents: 'none'
});

const Slider = ({ value, onChange, background, thumbColor, label }) => {
  const drag = useDrag(x => onChange(x));
  return (
    <div
      {...drag}
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      style={{ position: 'relative', height: 12, borderRadius: 6, background, cursor: 'ew-resize', touchAction: 'none', flex: 1 }}
    >
      <div style={thumb(value, 0.5, thumbColor)} />
    </div>
  );
};

const checker =
  'conic-gradient(#fff 25%, #c9c9c9 0 50%, #fff 0 75%, #c9c9c9 0) 0 0 / 8px 8px';

/**
 * The hero wordmark plus a Figma-style "Fill" panel: pick a colour and the text changes with it.
 */
export default function HeroText(props) {
  const [hsv, setHsv] = useState(() => rgbToHsv(...fromHex('#F5F5F4')));
  const [alpha, setAlpha] = useState(1);
  const [open, setOpen] = useState(false);
  const [hexDraft, setHexDraft] = useState(null);
  const panelRef = useRef(null);

  const [h, s, v] = hsv;
  const rgb = hsvToRgb(h, s, v);
  const hex = toHex(rgb);
  const css = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  const hasPicker = typeof window !== 'undefined' && 'EyeDropper' in window;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    const onDown = e => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const setRgb = next => setHsv(prev => {
    const [nh, ns, nv] = rgbToHsv(...next);
    // keep the hue when the colour is grey, so the picker doesn't jump
    return [ns === 0 || nv === 0 ? prev[0] : nh, ns, nv];
  });

  const square = useDrag((x, y) => setHsv([h, x, 1 - y]));

  const pickFromScreen = async () => {
    try {
      const { sRGBHex } = await new window.EyeDropper().open();
      setRgb(fromHex(sRGBHex));
      setAlpha(1);
    } catch {
      /* cancelled */
    }
  };

  const commitHex = value => {
    const parsed = fromHex(value);
    if (parsed) setRgb(parsed);
    setHexDraft(null);
  };

  const field = {
    height: 24,
    borderRadius: 5,
    background: UI.field,
    color: UI.text,
    border: '1px solid transparent',
    padding: '0 8px',
    font: '500 11px/1 Inter, system-ui, sans-serif',
    outline: 'none'
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <TechText {...props} color={css} />

      <div
        ref={panelRef}
        style={{ position: 'absolute', left: 24, bottom: 24, zIndex: 5, font: '500 11px/1 Inter, system-ui, sans-serif' }}
      >
        {open && (
          <div
            role="dialog"
            aria-label="Fill"
            style={{
              position: 'absolute',
              left: 0,
              bottom: 44,
              width: 240,
              padding: 12,
              borderRadius: 13,
              background: UI.panel,
              border: `1px solid ${UI.border}`,
              boxShadow: '0 10px 40px rgba(0,0,0,.55), 0 2px 8px rgba(0,0,0,.4)',
              color: UI.text
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontWeight: 600, fontSize: 11 }}>Fill</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                style={{ background: 'none', border: 0, color: UI.muted, fontSize: 16, lineHeight: 1, cursor: 'pointer' }}
              >
                ×
              </button>
            </div>

            {/* saturation / brightness */}
            <div
              {...square}
              role="application"
              aria-label="Saturation and brightness"
              style={{
                position: 'relative',
                width: '100%',
                height: 150,
                borderRadius: 6,
                cursor: 'crosshair',
                touchAction: 'none',
                background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${h} 100% 50%))`
              }}
            >
              <div style={thumb(s, 1 - v, `#${hex}`)} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
              <button
                type="button"
                onClick={pickFromScreen}
                disabled={!hasPicker}
                aria-label="Pick color from screen"
                title={hasPicker ? 'Eyedropper' : 'Eyedropper not supported in this browser'}
                style={{ background: 'none', border: 0, color: hasPicker ? UI.text : UI.muted, cursor: hasPicker ? 'pointer' : 'default', padding: 0, display: 'grid' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m2 22 1-1h3l9-9M3 21v-3l9-9" />
                  <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3z" />
                </svg>
              </button>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                <Slider
                  label="Hue"
                  value={h / 360}
                  onChange={x => setHsv([x * 360, s, v])}
                  thumbColor={`hsl(${h} 100% 50%)`}
                  background="linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
                />
                <Slider
                  label="Opacity"
                  value={alpha}
                  onChange={setAlpha}
                  thumbColor={css}
                  background={`linear-gradient(to right, transparent, #${hex}), ${checker}`}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              <div style={{ ...field, width: 56, display: 'flex', alignItems: 'center', color: UI.muted }}>Hex</div>
              <input
                aria-label="Hex"
                value={hexDraft ?? hex}
                onFocus={e => e.target.select()}
                onChange={e => {
                  setHexDraft(e.target.value.replace('#', '').slice(0, 6));
                  if (fromHex(e.target.value)) setRgb(fromHex(e.target.value));
                }}
                onBlur={e => commitHex(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()}
                spellCheck={false}
                style={{ ...field, flex: 1, minWidth: 0, textTransform: 'uppercase' }}
              />
              <div style={{ ...field, width: 52, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                {Math.round(alpha * 100)}%
              </div>
            </div>

          </div>
        )}

        {/* the collapsed "Fill" row, like the Figma properties panel */}
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-label="Fill color"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            height: 32,
            padding: '0 12px 0 6px',
            borderRadius: 8,
            background: UI.panel,
            border: `1px solid ${open ? UI.blue : UI.border}`,
            color: UI.text,
            cursor: 'pointer',
            font: 'inherit'
          }}
        >
          <span style={{ position: 'relative', width: 20, height: 20, borderRadius: 4, overflow: 'hidden', background: checker, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.2)' }}>
            <span style={{ position: 'absolute', inset: 0, background: css }} />
          </span>
          <span style={{ letterSpacing: '.02em' }}>{hex}</span>
          <span style={{ color: UI.muted }}>{Math.round(alpha * 100)}%</span>
        </button>
      </div>
    </div>
  );
}
