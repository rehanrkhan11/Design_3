import React, { useState, type ReactNode } from 'react'

// ─── Typography ───────────────────────────────────────────────────────────────
const serif = "'Playfair Display', Georgia, serif"
const sans = "'DM Sans', system-ui, sans-serif"

// ─── Design dimensions ────────────────────────────────────────────────────────
const PW = 360   // post width  (1:1)
const PH = 360   // post height
const SW = 202   // story width (9:16 ≈ 202/360)
const SH = 360   // story height

// Grid: render at 220px height
const GS = 220 / 360
const POST_DW = Math.round(PW * GS)    // 220
const STORY_DW = Math.round(SW * GS)   // 123

// Modal: render at 480px height
const MS = 480 / 360
const MODAL_POST_W = Math.round(PW * MS)   // 480
const MODAL_STORY_W = Math.round(SW * MS)  // 269

// ─── Phase config ─────────────────────────────────────────────────────────────
const PHASES = {
  teaser:    { label: 'Teaser Phase',      chip: '#EDE6FF', chipText: '#4A2D8F', dot: '#7C3AED' },
  spotlight: { label: 'Product Spotlight', chip: '#FDEBD0', chipText: '#8B3A00', dot: '#C44F1F' },
  social:    { label: 'Social Proof',      chip: '#DCFCE7', chipText: '#145A32', dot: '#16A34A' },
  promo:     { label: 'Promotions',        chip: '#FEF9C3', chipText: '#713F12', dot: '#D97706' },
  launch:    { label: 'Launch Day',        chip: '#FFE4E6', chipText: '#881337', dot: '#E11D48' },
} as const

type PhaseKey = keyof typeof PHASES

const FRAMES = [
  { id: 1,  phase: 'teaser'    as PhaseKey, type: 'post'  as const, label: 'Coming Soon',      sub: 'Bold typography reveal card'    },
  { id: 2,  phase: 'teaser'    as PhaseKey, type: 'story' as const, label: 'Countdown Timer',  sub: 'Launch countdown mockup'        },
  { id: 3,  phase: 'teaser'    as PhaseKey, type: 'post'  as const, label: 'Mystery Product',  sub: 'Silhouette teaser layout'       },
  { id: 4,  phase: 'spotlight' as PhaseKey, type: 'post'  as const, label: 'Product Gallery',  sub: 'Photo grid with feature tags'   },
  { id: 5,  phase: 'spotlight' as PhaseKey, type: 'story' as const, label: 'Feature Callout',  sub: 'Hero with ingredient tags'      },
  { id: 6,  phase: 'spotlight' as PhaseKey, type: 'post'  as const, label: 'Price Highlight',  sub: 'Price badge showcase'           },
  { id: 7,  phase: 'spotlight' as PhaseKey, type: 'story' as const, label: 'Swipe to Explore', sub: 'Full collection story'          },
  { id: 8,  phase: 'social'    as PhaseKey, type: 'post'  as const, label: 'Review Card',      sub: 'Star rating quote card'         },
  { id: 9,  phase: 'social'    as PhaseKey, type: 'story' as const, label: 'User Testimonial', sub: 'Avatar + verified review'       },
  { id: 10, phase: 'social'    as PhaseKey, type: 'post'  as const, label: 'Brand Quote',      sub: 'Branded accent testimonial'     },
  { id: 11, phase: 'promo'     as PhaseKey, type: 'post'  as const, label: 'Early Bird',       sub: '20% discount banner'            },
  { id: 12, phase: 'promo'     as PhaseKey, type: 'story' as const, label: 'Promo Code',       sub: 'Coupon card story'              },
  { id: 13, phase: 'promo'     as PhaseKey, type: 'post'  as const, label: 'Limited Time',     sub: 'Urgency countdown offer'        },
  { id: 14, phase: 'launch'    as PhaseKey, type: 'story' as const, label: 'Now Available',    sub: 'High-energy launch hero'        },
  { id: 15, phase: 'launch'    as PhaseKey, type: 'post'  as const, label: 'Shop Now',         sub: 'Primary CTA launch card'        },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
function Stars({ n = 5, color = '#F59E0B', size = 16 }: { n?: number; color?: string; size?: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} style={{ color, fontSize: size, lineHeight: 1 }}>★</span>
      ))}
    </div>
  )
}

function ScaleFrame({ dw: designW, dh: designH, scale, children }: { dw: number; dh: number; scale: number; children: ReactNode }) {
  return (
    <div style={{ width: designW * scale, height: designH * scale, overflow: 'hidden', flexShrink: 0 }}>
      <div style={{ width: designW, height: designH, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </div>
  )
}

// ─── Frame components ─────────────────────────────────────────────────────────

function Frame1() {
  return (
    <div style={{ width: PW, height: PH, background: '#0F0D1E', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, #2D1B6E 0%, #0F0D1E 65%)' }} />
      <div style={{ position: 'absolute', width: 310, height: 310, borderRadius: '50%', border: '1px solid rgba(196,168,78,0.12)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div style={{ position: 'absolute', width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(196,168,78,0.07)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div style={{ position: 'absolute', top: 30, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 11, letterSpacing: '0.55em', color: '#C4A84E', textTransform: 'uppercase', zIndex: 1 }}>LUMIÈRE</div>
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 36px' }}>
        <div style={{ fontFamily: serif, fontSize: 72, fontWeight: 900, color: '#FFF', lineHeight: 0.88, letterSpacing: '-0.025em' }}>COMING</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'center', margin: '20px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, #C4A84E)' }} />
          <div style={{ color: '#C4A84E', fontSize: 22 }}>✦</div>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, #C4A84E)' }} />
        </div>
        <div style={{ fontFamily: serif, fontSize: 72, fontWeight: 900, color: '#C4A84E', lineHeight: 0.88, letterSpacing: '-0.025em', fontStyle: 'italic' }}>SOON</div>
      </div>
      <div style={{ position: 'absolute', bottom: 30, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 11, letterSpacing: '0.4em', color: 'rgba(255,255,255,0.35)', zIndex: 1 }}>AUGUST 1, 2026</div>
    </div>
  )
}

function Frame2() {
  const blocks = [{ val: '14', label: 'HRS' }, { val: '23', label: 'MIN' }, { val: '42', label: 'SEC' }]
  return (
    <div style={{ width: SW, height: SH, background: '#EAE4FF', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', width: 190, height: 190, borderRadius: '50%', border: '1px solid rgba(74,45,143,0.15)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div style={{ position: 'absolute', width: 140, height: 140, borderRadius: '50%', border: '1px solid rgba(74,45,143,0.09)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div style={{ position: 'absolute', top: 22, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 10, letterSpacing: '0.48em', color: '#4A2D8F', textTransform: 'uppercase' }}>LUMIÈRE</div>
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 12, color: '#6B5B9E', fontStyle: 'italic', marginBottom: 16, lineHeight: 1.5 }}>
          something beautiful<br />is coming
        </div>
        <div style={{ fontFamily: serif, fontSize: 84, fontWeight: 900, color: '#2D1B6E', lineHeight: 0.85, letterSpacing: '-0.03em' }}>07</div>
        <div style={{ fontFamily: sans, fontSize: 11, letterSpacing: '0.5em', color: '#4A2D8F', textTransform: 'uppercase', marginBottom: 22 }}>DAYS</div>
        <div style={{ display: 'flex', gap: 5, justifyContent: 'center', alignItems: 'flex-start' }}>
          {blocks.map((b, i) => (
            <div key={b.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 5 }}>
              {i > 0 && <div style={{ fontFamily: sans, fontSize: 22, color: '#4A2D8F', paddingTop: 10, fontWeight: 300, lineHeight: 1 }}>:</div>}
              <div style={{ textAlign: 'center' }}>
                <div style={{ background: '#2D1B6E', color: '#EAE4FF', fontFamily: sans, fontSize: 22, fontWeight: 700, width: 46, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8 }}>{b.val}</div>
                <div style={{ fontFamily: sans, fontSize: 7, letterSpacing: '0.12em', color: '#6B5B9E', textTransform: 'uppercase', marginTop: 4 }}>{b.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 22, fontFamily: sans, fontSize: 9, letterSpacing: '0.25em', color: 'rgba(45,27,110,0.4)' }}>AUGUST 1, 2026</div>
    </div>
  )
}

function Frame3() {
  return (
    <div style={{ width: PW, height: PH, background: '#0A0F1E', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(100,60,200,0.28) 0%, transparent 62%)' }} />
      {/* Product silhouette */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 52, height: 110, background: 'rgba(255,255,255,0.06)', borderRadius: '26px 26px 18px 18px', filter: 'blur(1.5px)', border: '1px solid rgba(255,255,255,0.09)' }} />
        <div style={{ width: 76, height: 120, background: 'rgba(255,255,255,0.06)', borderRadius: '8px 8px 22px 22px', marginTop: -3, filter: 'blur(1.5px)', border: '1px solid rgba(255,255,255,0.09)', borderTop: 'none' }} />
      </div>
      {/* Floating question marks */}
      {[
        { x: 52, y: 72, s: 28, o: 0.28 }, { x: 268, y: 95, s: 20, o: 0.18 },
        { x: 82, y: 248, s: 16, o: 0.14 }, { x: 264, y: 256, s: 24, o: 0.22 },
        { x: 148, y: 58, s: 14, o: 0.12 }, { x: 310, y: 180, s: 18, o: 0.16 },
      ].map((q, i) => (
        <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, fontFamily: serif, fontSize: q.s, color: `rgba(196,168,78,${q.o})`, zIndex: 1, userSelect: 'none' }}>?</div>
      ))}
      <div style={{ position: 'absolute', top: 30, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 11, letterSpacing: '0.55em', color: '#C4A84E', textTransform: 'uppercase', zIndex: 2 }}>LUMIÈRE</div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px 32px', textAlign: 'center', background: 'linear-gradient(to top, rgba(10,15,30,0.96) 0%, transparent 100%)', zIndex: 2 }}>
        <div style={{ fontFamily: serif, fontSize: 26, color: '#FFF', fontStyle: 'italic', marginBottom: 8 }}>What is it?</div>
        <div style={{ fontFamily: sans, fontSize: 11, letterSpacing: '0.28em', color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase' }}>Reveal — August 1st</div>
      </div>
    </div>
  )
}

function Frame4() {
  const items = [
    { tag: 'Best Seller', tagColor: '#C44F1F', bg: 'linear-gradient(135deg,#FDE9D0 0%,#F5C842 100%)' },
    { tag: 'New',         tagColor: '#16A34A', bg: 'linear-gradient(135deg,#E8F5EE 0%,#A7F3D0 100%)' },
    { tag: 'Hydrating',   tagColor: '#0369A1', bg: 'linear-gradient(135deg,#EFF6FF 0%,#93C5FD 100%)' },
    { tag: 'Glow Boost',  tagColor: '#9333EA', bg: 'linear-gradient(135deg,#FAF5FF 0%,#C4B5FD 100%)' },
  ]
  return (
    <div style={{ width: PW, height: PH, background: '#FFF8F0', position: 'relative', overflow: 'hidden', padding: 24, display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontFamily: sans, fontSize: 9, letterSpacing: '0.45em', color: '#C44F1F', textTransform: 'uppercase', marginBottom: 5 }}>LUMIÈRE</div>
        <div style={{ fontFamily: serif, fontSize: 24, color: '#3D1A00', fontWeight: 600, lineHeight: 1.1 }}>Glow Serum<br />Collection</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, flex: 1 }}>
        {items.map((item, i) => (
          <div key={i} style={{ position: 'relative', borderRadius: 11, background: item.bg, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 30, height: 58, background: 'rgba(255,255,255,0.38)', borderRadius: '15px 15px 10px 10px', boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }} />
            <div style={{ position: 'absolute', top: 9, left: 9, background: item.tagColor, color: '#FFF', fontFamily: sans, fontSize: 8, fontWeight: 600, padding: '3px 8px', borderRadius: 20, letterSpacing: '0.04em' }}>{item.tag}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
        <div style={{ fontFamily: sans, fontSize: 12, color: '#8B5E3C' }}>From <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: '#3D1A00' }}>$38</span></div>
        <div style={{ background: '#C44F1F', color: '#FFF', fontFamily: sans, fontSize: 9, fontWeight: 600, padding: '8px 16px', borderRadius: 28, letterSpacing: '0.06em' }}>SHOP NOW</div>
      </div>
    </div>
  )
}

function Frame5() {
  const tags = ['Vitamin C+', 'Hyaluronic Acid', 'SPF 30', '72hr Hydration']
  const pos = [
    { top: '14%', left: '4%' },
    { top: '34%', right: '3%' },
    { top: '56%', left: '4%' },
    { top: '74%', right: '3%' },
  ]
  return (
    <div style={{ width: SW, height: SH, background: '#FDE9D0', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 18px 0', fontFamily: sans, fontSize: 10, letterSpacing: '0.45em', color: '#C44F1F', textTransform: 'uppercase' }}>LUMIÈRE</div>
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 52, height: 105, background: 'linear-gradient(155deg,#F5C842 0%,#C44F1F 100%)', borderRadius: '26px 26px 17px 17px', boxShadow: '0 18px 44px rgba(196,79,31,0.36)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 32, height: 13, background: 'rgba(255,255,255,0.28)', borderRadius: 7 }} />
        </div>
        {tags.map((t, i) => (
          <div key={i} style={{ position: 'absolute', ...pos[i], background: '#FFF', fontFamily: sans, fontSize: 9, fontWeight: 500, padding: '5px 10px', borderRadius: 22, color: '#3D1A00', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#C44F1F', flexShrink: 0 }} />{t}
          </div>
        ))}
      </div>
      <div style={{ padding: '10px 18px 20px', textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 14, color: '#3D1A00', fontStyle: 'italic', marginBottom: 7 }}>Glow Serum</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontFamily: sans, fontSize: 9, color: '#C44F1F', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Swipe to explore <span style={{ fontSize: 13 }}>›</span>
        </div>
      </div>
    </div>
  )
}

function Frame6() {
  return (
    <div style={{ width: PW, height: PH, background: '#FFFAF7', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 36 }}>
      <div style={{ position: 'absolute', width: 268, height: 268, borderRadius: '50%', background: 'linear-gradient(135deg, #FDE9D0 0%, #FFE8CC 100%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontFamily: sans, fontSize: 10, letterSpacing: '0.48em', color: '#C44F1F', textTransform: 'uppercase', marginBottom: 14 }}>LUMIÈRE</div>
        {/* Product shape */}
        <div style={{ width: 48, height: 85, background: 'linear-gradient(155deg, #FDE9D0 0%, #C44F1F 100%)', borderRadius: '24px 24px 16px 16px', margin: '0 auto 20px', boxShadow: '0 12px 32px rgba(196,79,31,0.22)' }} />
        <div style={{ fontFamily: serif, fontSize: 26, color: '#3D1A00', lineHeight: 1.15, marginBottom: 20 }}>Glow Serum<br /><span style={{ fontStyle: 'italic' }}>Collection</span></div>
        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: '#C44F1F', color: '#FFF', borderRadius: 18, padding: '16px 32px', boxShadow: '0 10px 28px rgba(196,79,31,0.32)', marginBottom: 18 }}>
          <div style={{ fontFamily: sans, fontSize: 9, letterSpacing: '0.22em', opacity: 0.82, marginBottom: 4 }}>STARTING FROM</div>
          <div style={{ fontFamily: serif, fontSize: 48, fontWeight: 700, lineHeight: 1 }}>$38</div>
        </div>
        <div style={{ fontFamily: sans, fontSize: 11, color: '#8B5E3C' }}>Free shipping on orders over $75</div>
      </div>
      <div style={{ position: 'absolute', bottom: 24, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 9, letterSpacing: '0.25em', color: 'rgba(61,26,0,0.28)', textTransform: 'uppercase' }}>LUMIÈRE · EST. 2020</div>
    </div>
  )
}

function Frame7() {
  const products = [
    { name: 'Glow Serum',  price: '$38', g: 'linear-gradient(135deg,#F5C842 0%,#C44F1F 100%)' },
    { name: 'Eye Cream',   price: '$45', g: 'linear-gradient(135deg,#E8E4FF 0%,#7C3AED 100%)' },
    { name: 'Day Radiance Mist', price: '$29', g: 'linear-gradient(135deg,#E8F5EE 0%,#16A34A 100%)' },
  ]
  return (
    <div style={{ width: SW, height: SH, background: '#E8F5EE', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 18px 0', fontFamily: sans, fontSize: 10, letterSpacing: '0.45em', color: '#16A34A', textTransform: 'uppercase' }}>LUMIÈRE</div>
      <div style={{ padding: '10px 18px 0' }}>
        <div style={{ fontFamily: serif, fontSize: 19, color: '#0E3D24', lineHeight: 1.15 }}>The Full<br /><span style={{ fontStyle: 'italic' }}>Collection</span></div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '12px 18px', gap: 9 }}>
        {products.map((p, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', background: '#FFF', borderRadius: 12, padding: '10px 12px', gap: 11, boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
            <div style={{ width: 32, height: 52, background: p.g, borderRadius: '16px 16px 11px 11px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: serif, fontSize: 13, color: '#0E3D24', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
              <div style={{ fontFamily: sans, fontSize: 11, color: '#16A34A', fontWeight: 500 }}>{p.price}</div>
            </div>
            <div style={{ width: 28, height: 28, background: '#0E3D24', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontSize: 13, flexShrink: 0 }}>→</div>
          </div>
        ))}
      </div>
      <div style={{ padding: '8px 18px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {[0, 1, 2].map(i => <div key={i} style={{ width: i === 0 ? 22 : 7, height: 7, borderRadius: 4, background: i === 0 ? '#0E3D24' : 'rgba(14,61,36,0.18)' }} />)}
        </div>
        <div style={{ fontFamily: sans, fontSize: 8, color: '#16A34A', letterSpacing: '0.22em', textTransform: 'uppercase' }}>← SWIPE TO EXPLORE →</div>
      </div>
    </div>
  )
}

function Frame8() {
  return (
    <div style={{ width: PW, height: PH, background: '#FFF0F5', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 38 }}>
      <div style={{ position: 'absolute', top: -16, left: 10, fontFamily: serif, fontSize: 180, color: 'rgba(220,20,80,0.055)', lineHeight: 1, userSelect: 'none' }}>"</div>
      <div style={{ position: 'absolute', top: 28, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 10, letterSpacing: '0.48em', color: '#8B1F4F', textTransform: 'uppercase' }}>LUMIÈRE</div>
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <Stars n={5} size={24} />
        </div>
        <div style={{ fontFamily: serif, fontSize: 21, color: '#3D0E24', lineHeight: 1.55, fontStyle: 'italic', marginBottom: 22 }}>
          "This serum completely<br />transformed my skin — I<br />saw results in just 3 days."
        </div>
        <div style={{ width: 42, height: 1, background: '#8B1F4F', margin: '0 auto 18px' }} />
        <div style={{ fontFamily: sans, fontSize: 12, color: '#8B1F4F', fontWeight: 600 }}>Sarah M.</div>
        <div style={{ fontFamily: sans, fontSize: 10, color: 'rgba(61,14,36,0.5)', marginTop: 3 }}>Verified Buyer · 2 weeks ago</div>
      </div>
    </div>
  )
}

function Frame9() {
  return (
    <div style={{ width: SW, height: SH, background: '#EAF5F0', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 20px' }}>
      <div style={{ position: 'absolute', top: 20, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 10, letterSpacing: '0.48em', color: '#0E4D2A', textTransform: 'uppercase' }}>LUMIÈRE</div>
      {/* Avatar ring */}
      <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'linear-gradient(135deg, #0E3D24 0%, #16A34A 100%)', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 5px 18px rgba(0,0,0,0.12)', fontSize: 28, border: '3px solid #FFF' }}>
        🧖
      </div>
      <div style={{ fontFamily: sans, fontSize: 12, color: '#0E4D2A', fontWeight: 600, marginBottom: 3 }}>@jessica.wellness</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: '#0E4D2A', color: '#FFF', fontFamily: sans, fontSize: 9, padding: '4px 10px', borderRadius: 20, marginBottom: 14 }}>
        <span style={{ fontSize: 10 }}>✓</span> Verified Purchase
      </div>
      <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
        <Stars n={5} size={20} />
      </div>
      <div style={{ fontFamily: serif, fontSize: 14, color: '#0E3D24', textAlign: 'center', lineHeight: 1.65, fontStyle: 'italic' }}>
        "My skin has never looked<br />so radiant. Absolutely<br />obsessed with this serum!"
      </div>
      <div style={{ position: 'absolute', bottom: 20, fontFamily: sans, fontSize: 9, color: 'rgba(14,61,36,0.45)', letterSpacing: '0.15em' }}>#LumièreGlow</div>
    </div>
  )
}

function Frame10() {
  return (
    <div style={{ width: PW, height: PH, background: '#C44F1F', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 38 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 14px)' }} />
      <div style={{ position: 'absolute', top: 18, left: 18, width: 30, height: 30, border: '1.5px solid rgba(255,255,255,0.28)', borderRight: 'none', borderBottom: 'none' }} />
      <div style={{ position: 'absolute', bottom: 18, right: 18, width: 30, height: 30, border: '1.5px solid rgba(255,255,255,0.28)', borderLeft: 'none', borderTop: 'none' }} />
      <div style={{ position: 'absolute', top: 18, right: 18, width: 30, height: 30, border: '1.5px solid rgba(255,255,255,0.14)', borderLeft: 'none', borderBottom: 'none' }} />
      <div style={{ position: 'absolute', bottom: 18, left: 18, width: 30, height: 30, border: '1.5px solid rgba(255,255,255,0.14)', borderRight: 'none', borderTop: 'none' }} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 16, color: 'rgba(255,255,255,0.72)', fontStyle: 'italic', marginBottom: 8 }}>Our customers say:</div>
        <div style={{ fontFamily: serif, fontSize: 28, color: '#FFF', lineHeight: 1.38, fontWeight: 600, marginBottom: 22 }}>
          "The glow I never<br />thought was possible."
        </div>
        <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginBottom: 22 }}>
          <Stars n={5} color="#F5C842" size={22} />
        </div>
        <div style={{ width: 48, height: 1, background: 'rgba(255,255,255,0.38)', margin: '0 auto 16px' }} />
        <div style={{ fontFamily: sans, fontSize: 11, letterSpacing: '0.35em', color: 'rgba(255,255,255,0.72)', textTransform: 'uppercase' }}>LUMIÈRE</div>
      </div>
    </div>
  )
}

function Frame11() {
  return (
    <div style={{ width: PW, height: PH, background: '#FFF9CC', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 34 }}>
      {/* Subtle sunray bg */}
      <div style={{ position: 'absolute', inset: 0, background: 'conic-gradient(from 0deg at 50% 100%, rgba(217,119,6,0.06) 0deg, transparent 30deg, rgba(217,119,6,0.06) 60deg, transparent 90deg, rgba(217,119,6,0.06) 120deg, transparent 150deg, rgba(217,119,6,0.06) 180deg, transparent 210deg, rgba(217,119,6,0.06) 240deg, transparent 270deg, rgba(217,119,6,0.06) 300deg, transparent 330deg, rgba(217,119,6,0.06) 360deg)' }} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#D97706', color: '#FFF', fontFamily: sans, fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', padding: '6px 16px', borderRadius: 26, textTransform: 'uppercase', marginBottom: 18 }}>🐦 EARLY BIRD</div>
        <div style={{ fontFamily: serif, fontSize: 88, fontWeight: 900, color: '#3D2D00', lineHeight: 0.88, letterSpacing: '-0.03em' }}>20%</div>
        <div style={{ fontFamily: serif, fontSize: 36, color: '#3D2D00', fontStyle: 'italic', marginBottom: 10 }}>OFF</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', margin: '10px 0 14px' }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(61,45,0,0.18)' }} />
          <div style={{ color: '#D97706', fontSize: 13 }}>✦</div>
          <div style={{ flex: 1, height: 1, background: 'rgba(61,45,0,0.18)' }} />
        </div>
        <div style={{ fontFamily: sans, fontSize: 11, color: '#6B5200', marginBottom: 22 }}>For the first 100 customers only</div>
        <div style={{ background: '#3D2D00', color: '#FFF9CC', fontFamily: sans, fontSize: 11, fontWeight: 600, padding: '11px 30px', borderRadius: 30, letterSpacing: '0.12em', display: 'inline-block' }}>CLAIM DISCOUNT</div>
      </div>
      <div style={{ position: 'absolute', bottom: 20, fontFamily: sans, fontSize: 9, color: 'rgba(61,45,0,0.38)', letterSpacing: '0.22em' }}>LUMIÈRE · AUGUST 1, 2026</div>
    </div>
  )
}

function Frame12() {
  return (
    <div style={{ width: SW, height: SH, background: '#FFFAF7', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 16px' }}>
      <div style={{ position: 'absolute', top: 20, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 10, letterSpacing: '0.48em', color: '#C44F1F', textTransform: 'uppercase' }}>LUMIÈRE</div>
      {/* Coupon card */}
      <div style={{ width: '100%', border: '2px dashed #C44F1F', borderRadius: 18, padding: '22px 18px 18px', position: 'relative', background: '#FFF' }}>
        {/* Scissor top */}
        <div style={{ position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)', background: '#FFFAF7', padding: '0 8px', fontSize: 18 }}>✂</div>
        {/* Side circles */}
        <div style={{ position: 'absolute', top: '50%', left: -12, width: 22, height: 22, borderRadius: '50%', background: '#FFFAF7', border: '2px dashed #C44F1F', transform: 'translateY(-50%)' }} />
        <div style={{ position: 'absolute', top: '50%', right: -12, width: 22, height: 22, borderRadius: '50%', background: '#FFFAF7', border: '2px dashed #C44F1F', transform: 'translateY(-50%)' }} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: sans, fontSize: 9, letterSpacing: '0.28em', color: '#8B5E3C', textTransform: 'uppercase', marginBottom: 8 }}>USE CODE AT CHECKOUT</div>
          <div style={{ fontFamily: sans, fontSize: 40, fontWeight: 900, color: '#C44F1F', letterSpacing: '0.12em', lineHeight: 1 }}>GLOW20</div>
          <div style={{ width: '72%', height: 1, background: 'rgba(196,79,31,0.18)', margin: '12px auto' }} />
          <div style={{ fontFamily: sans, fontSize: 11, color: '#3D1A00', marginBottom: 4 }}>Save <strong>20%</strong> on your first order</div>
          <div style={{ fontFamily: sans, fontSize: 9, color: '#8B5E3C' }}>Valid until August 15, 2026</div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 18, fontFamily: sans, fontSize: 9, color: 'rgba(61,26,0,0.38)', textAlign: 'center', lineHeight: 1.5 }}>
        One per customer · Excludes bundles
      </div>
    </div>
  )
}

function Frame13() {
  return (
    <div style={{ width: PW, height: PH, background: '#FFF5F0', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 34 }}>
      <div style={{ position: 'absolute', top: 26, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontSize: 10, letterSpacing: '0.48em', color: '#C41F1F', textTransform: 'uppercase' }}>LUMIÈRE</div>
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%' }}>
        <div style={{ display: 'inline-block', background: '#C41F1F', color: '#FFF', fontFamily: sans, fontSize: 10, fontWeight: 700, padding: '6px 15px', borderRadius: 5, letterSpacing: '0.2em', marginBottom: 18, boxShadow: '0 5px 14px rgba(196,31,31,0.3)' }}>⚡ LIMITED TIME OFFER</div>
        <div style={{ fontFamily: serif, fontSize: 30, color: '#3D0E00', lineHeight: 1.18, marginBottom: 18 }}>
          Buy 2, Get 1<br /><span style={{ fontStyle: 'italic', color: '#C41F1F', fontSize: 40 }}>FREE</span>
        </div>
        {/* Timer block */}
        <div style={{ background: '#3D0E00', borderRadius: 14, padding: '16px 22px', marginBottom: 20, display: 'inline-block' }}>
          <div style={{ fontFamily: sans, fontSize: 9, color: 'rgba(255,245,240,0.55)', letterSpacing: '0.22em', marginBottom: 8, textTransform: 'uppercase' }}>Offer ends in</div>
          <div style={{ fontFamily: sans, fontSize: 36, fontWeight: 700, color: '#FFF', letterSpacing: '0.08em', lineHeight: 1 }}>47:59:42</div>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 5 }}>
            {['HRS', 'MIN', 'SEC'].map(l => <div key={l} style={{ fontFamily: sans, fontSize: 7, color: 'rgba(255,245,240,0.38)', letterSpacing: '0.14em' }}>{l}</div>)}
          </div>
        </div>
        <div />
        <div style={{ background: '#C41F1F', color: '#FFF', fontFamily: sans, fontSize: 11, fontWeight: 600, padding: '11px 30px', borderRadius: 30, letterSpacing: '0.1em', display: 'inline-block' }}>SHOP THE OFFER</div>
      </div>
    </div>
  )
}

function Frame14() {
  const confetti = [
    { x: 18, y: 28, s: 6, c: '#F5C842', a: 28 }, { x: 158, y: 18, s: 4, c: '#FFF', a: -18 },
    { x: 36, y: 115, s: 5, c: '#F5C842', a: 44 }, { x: 168, y: 96, s: 6, c: '#FFF', a: 14 },
    { x: 8,  y: 196, s: 4, c: '#F5C842', a: -28 },{ x: 178, y: 218, s: 5, c: '#FFF', a: 24 },
    { x: 22, y: 288, s: 6, c: '#F5C842', a: -14 },{ x: 172, y: 308, s: 4, c: '#FFF', a: 38 },
  ]
  return (
    <div style={{ width: SW, height: SH, background: 'linear-gradient(155deg, #C44F1F 0%, #8B1F4F 58%, #3D1535 100%)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {confetti.map((c, i) => (
        <div key={i} style={{ position: 'absolute', left: c.x, top: c.y, width: c.s, height: c.s * 2.2, background: c.c, borderRadius: 2, transform: `rotate(${c.a}deg)`, opacity: 0.65 }} />
      ))}
      <div style={{ position: 'absolute', top: 22, fontFamily: sans, fontSize: 10, letterSpacing: '0.48em', color: 'rgba(255,255,255,0.68)', textTransform: 'uppercase' }}>LUMIÈRE</div>
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 60, fontWeight: 900, color: '#FFF', lineHeight: 0.88, letterSpacing: '-0.025em' }}>NOW</div>
        <div style={{ fontFamily: serif, fontSize: 34, fontWeight: 400, color: 'rgba(255,255,255,0.82)', fontStyle: 'italic', marginBottom: 8 }}>available</div>
        {/* Product */}
        <div style={{ width: 48, height: 82, background: 'rgba(255,255,255,0.2)', borderRadius: '24px 24px 16px 16px', margin: '18px auto', boxShadow: '0 10px 26px rgba(0,0,0,0.22)', border: '1px solid rgba(255,255,255,0.28)' }} />
        <div style={{ fontFamily: serif, fontSize: 14, color: '#FFF', marginBottom: 22 }}>Glow Serum Collection</div>
        <div style={{ background: '#FFF', color: '#C44F1F', fontFamily: sans, fontSize: 12, fontWeight: 700, padding: '13px 34px', borderRadius: 34, letterSpacing: '0.12em', boxShadow: '0 8px 26px rgba(0,0,0,0.22)', display: 'inline-block' }}>SHOP NOW</div>
      </div>
    </div>
  )
}

function Frame15() {
  return (
    <div style={{ width: PW, height: PH, background: '#0F0D1E', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 38 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 52%, rgba(245,200,66,0.11) 0%, transparent 62%)' }} />
      <div style={{ position: 'absolute', top: 18, left: 18, width: 28, height: 28, border: '1.5px solid #C4A84E', borderRight: 'none', borderBottom: 'none' }} />
      <div style={{ position: 'absolute', bottom: 18, right: 18, width: 28, height: 28, border: '1.5px solid #C4A84E', borderLeft: 'none', borderTop: 'none' }} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontFamily: sans, fontSize: 11, letterSpacing: '0.55em', color: '#C4A84E', textTransform: 'uppercase', marginBottom: 12 }}>LUMIÈRE</div>
        {/* Product */}
        <div style={{ width: 52, height: 92, background: 'linear-gradient(155deg, #C4A84E 0%, #F5C842 100%)', borderRadius: '26px 26px 18px 18px', margin: '0 auto 20px', boxShadow: '0 14px 36px rgba(245,200,66,0.26)' }} />
        <div style={{ fontFamily: serif, fontSize: 30, color: '#FFF', lineHeight: 1.15, marginBottom: 8 }}>
          Glow Serum<br /><span style={{ fontStyle: 'italic', color: '#C4A84E' }}>Collection</span>
        </div>
        <div style={{ fontFamily: sans, fontSize: 11, color: 'rgba(255,255,255,0.45)', marginBottom: 26 }}>Now Available · From $38</div>
        <div style={{ background: 'linear-gradient(135deg, #C4A84E 0%, #F5C842 100%)', color: '#0F0D1E', fontFamily: sans, fontSize: 11, fontWeight: 700, padding: '13px 34px', borderRadius: 34, letterSpacing: '0.16em', display: 'inline-block', boxShadow: '0 8px 24px rgba(245,200,66,0.28)' }}>
          SHOP THE LAUNCH ↗
        </div>
      </div>
    </div>
  )
}

// ─── Frame registry ───────────────────────────────────────────────────────────
const FRAME_COMPONENTS: Record<number, () => React.ReactElement> = {
  1: Frame1, 2: Frame2, 3: Frame3, 4: Frame4, 5: Frame5,
  6: Frame6, 7: Frame7, 8: Frame8, 9: Frame9, 10: Frame10,
  11: Frame11, 12: Frame12, 13: Frame13, 14: Frame14, 15: Frame15,
}

// ─── FrameCard ────────────────────────────────────────────────────────────────
function FrameCard({ frame, onClick }: { frame: typeof FRAMES[number]; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  const FrameContent = FRAME_COMPONENTS[frame.id]
  const isPost = frame.type === 'post'
  const _dw = isPost ? POST_DW : STORY_DW; void _dw
  const phase = PHASES[frame.phase]

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', gap: 10, cursor: 'pointer' }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Frame canvas */}
      <div style={{ position: 'relative' }}>
        <div style={{
          borderRadius: 10,
          overflow: 'hidden',
          boxShadow: hovered ? '0 12px 36px rgba(0,0,0,0.16)' : '0 4px 16px rgba(0,0,0,0.1)',
          transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
          transition: 'all 0.22s ease',
        }}>
          <ScaleFrame dw={isPost ? PW : SW} dh={isPost ? PH : SH} scale={GS}>
            <FrameContent />
          </ScaleFrame>
        </div>
        {/* Frame number badge */}
        <div style={{
          position: 'absolute', top: 8, left: 8,
          width: 24, height: 24, borderRadius: '50%',
          background: '#0F0D1E', color: '#FFF',
          fontFamily: sans, fontSize: 10, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.22)',
        }}>
          {frame.id}
        </div>
        {/* Type badge */}
        <div style={{
          position: 'absolute', top: 8, right: 8,
          background: 'rgba(15,13,30,0.72)', backdropFilter: 'blur(6px)',
          color: '#FFF', fontFamily: sans, fontSize: 7, fontWeight: 500,
          padding: '3px 7px', borderRadius: 5, letterSpacing: '0.06em',
        }}>
          {isPost ? '1:1' : '9:16'}
        </div>
        {/* Hover overlay */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 10,
          background: 'rgba(15,13,30,0.42)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.18s ease',
        }}>
          <div style={{ background: '#FFF', color: '#0F0D1E', fontFamily: sans, fontSize: 10, fontWeight: 600, padding: '7px 16px', borderRadius: 22, letterSpacing: '0.06em' }}>
            PREVIEW
          </div>
        </div>
      </div>
      {/* Label */}
      <div style={{ paddingLeft: 2 }}>
        <div style={{ fontFamily: serif, fontSize: 13, color: '#1A1208', fontWeight: 600, lineHeight: 1.2, marginBottom: 2 }}>{frame.label}</div>
        <div style={{ fontFamily: sans, fontSize: 10, color: '#9B8B7A' }}>{frame.sub}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: phase.dot }} />
          <div style={{ fontFamily: sans, fontSize: 9, color: '#9B8B7A', letterSpacing: '0.04em' }}>{phase.label}</div>
        </div>
      </div>
    </div>
  )
}

// ─── FrameModal ───────────────────────────────────────────────────────────────
function FrameModal({ frame, onClose }: { frame: typeof FRAMES[number]; onClose: () => void }) {
  const FrameContent = FRAME_COMPONENTS[frame.id]
  const isPost = frame.type === 'post'
  const phase = PHASES[frame.phase]
  const frameIndex = FRAMES.findIndex(f => f.id === frame.id)
  const prevFrame = frameIndex > 0 ? FRAMES[frameIndex - 1] : null
  const nextFrame = frameIndex < FRAMES.length - 1 ? FRAMES[frameIndex + 1] : null

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(15,13,30,0.82)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
      onClick={onClose}
    >
      <div
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, maxWidth: 600, width: '100%' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Frame preview */}
        <div style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 28px 72px rgba(0,0,0,0.44)' }}>
          <ScaleFrame dw={isPost ? PW : SW} dh={isPost ? PH : SH} scale={MS}>
            <FrameContent />
          </ScaleFrame>
        </div>
        {/* Info panel */}
        <div style={{ background: '#FFF', borderRadius: 14, padding: '20px 24px', width: isPost ? MODAL_POST_W : MODAL_STORY_W, boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <div style={{ background: '#0F0D1E', color: '#FFF', fontFamily: sans, fontSize: 10, fontWeight: 600, width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{frame.id}</div>
                <div style={{ fontFamily: serif, fontSize: 18, color: '#1A1208', fontWeight: 700 }}>{frame.label}</div>
              </div>
              <div style={{ fontFamily: sans, fontSize: 12, color: '#9B8B7A' }}>{frame.sub}</div>
            </div>
            <button onClick={onClose} style={{ background: '#F5F0EA', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', fontFamily: sans, fontSize: 16, color: '#9B8B7A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>×</button>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ background: phase.chip, color: phase.chipText, fontFamily: sans, fontSize: 10, fontWeight: 500, padding: '4px 10px', borderRadius: 20 }}>{phase.label}</div>
            <div style={{ background: '#F5F0EA', color: '#6B5A4E', fontFamily: sans, fontSize: 10, fontWeight: 500, padding: '4px 10px', borderRadius: 20 }}>
              {isPost ? 'Instagram Post · 1080 × 1080 px' : 'Instagram Story · 1080 × 1920 px'}
            </div>
          </div>
        </div>
        {/* Navigation */}
        <div style={{ display: 'flex', gap: 12 }}>
          {prevFrame && (
            <button
              onClick={() => { onClose(); setTimeout(() => {}, 0) }}
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#FFF', fontFamily: sans, fontSize: 11, padding: '8px 18px', borderRadius: 24, cursor: 'pointer' }}
            >
              ← Frame {prevFrame.id}
            </button>
          )}
          {nextFrame && (
            <button
              onClick={() => { onClose(); setTimeout(() => {}, 0) }}
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#FFF', fontFamily: sans, fontSize: 11, padding: '8px 18px', borderRadius: 24, cursor: 'pointer' }}
            >
              Frame {nextFrame.id} →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [activePhase, setActivePhase] = useState<PhaseKey | 'all'>('all')
  const [selectedFrame, setSelectedFrame] = useState<typeof FRAMES[number] | null>(null)

  const visibleFrames = activePhase === 'all' ? FRAMES : FRAMES.filter(f => f.phase === activePhase)
  const postCount = FRAMES.filter(f => f.type === 'post').length
  const storyCount = FRAMES.filter(f => f.type === 'story').length

  // Group by phase for "all" view
  const phaseGroups = (Object.keys(PHASES) as PhaseKey[]).map(key => ({
    key,
    frames: visibleFrames.filter(f => f.phase === key),
  })).filter(g => g.frames.length > 0)

  return (
    <div style={{ minHeight: '100vh', background: '#FAF6EF', fontFamily: sans }}>
      {/* Header */}
      <header style={{ background: '#0F0D1E', padding: '0 32px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ fontFamily: serif, fontSize: 18, color: '#C4A84E', fontStyle: 'italic', letterSpacing: '0.04em' }}>Lumière</div>
            <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.15)' }} />
            <div style={{ fontFamily: sans, fontSize: 13, color: 'rgba(255,255,255,0.62)', letterSpacing: '0.02em' }}>Campaign Template Kit</div>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {[
              { val: '15', label: 'Frames' },
              { val: `${postCount}`, label: 'Posts' },
              { val: `${storyCount}`, label: 'Stories' },
              { val: '5', label: 'Phases' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: serif, fontSize: 18, color: '#FFF', fontWeight: 700, lineHeight: 1 }}>{stat.val}</div>
                <div style={{ fontFamily: sans, fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 3 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Phase nav */}
      <div style={{ background: '#FFF', borderBottom: '1px solid #EDE5D8', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px', display: 'flex', gap: 4, overflowX: 'auto' }}>
          {([['all', 'All Frames', '#1A1208'] as const, ...Object.entries(PHASES).map(([k, v]) => [k, v.label, v.chipText] as [PhaseKey, string, string])]).map(([key, label]) => {
            const isActive = activePhase === key
            const phaseData = key !== 'all' ? PHASES[key as PhaseKey] : null
            return (
              <button
                key={key}
                onClick={() => setActivePhase(key as PhaseKey | 'all')}
                style={{
                  background: isActive ? (phaseData?.chip ?? '#0F0D1E') : 'transparent',
                  color: isActive ? (phaseData?.chipText ?? '#FFF') : '#9B8B7A',
                  border: 'none',
                  fontFamily: sans,
                  fontSize: 12,
                  fontWeight: isActive ? 600 : 400,
                  padding: '14px 16px',
                  cursor: 'pointer',
                  borderBottom: isActive ? `2px solid ${phaseData?.dot ?? '#0F0D1E'}` : '2px solid transparent',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease',
                  letterSpacing: '0.01em',
                  flexShrink: 0,
                }}
              >
                {label}
                {key !== 'all' && (
                  <span style={{ marginLeft: 6, background: isActive ? 'rgba(0,0,0,0.12)' : '#F5F0EA', color: isActive ? 'inherit' : '#9B8B7A', borderRadius: 10, padding: '1px 6px', fontSize: 10 }}>
                    {FRAMES.filter(f => f.phase === key).length}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Frame grid */}
      <main style={{ maxWidth: 1320, margin: '0 auto', padding: '40px 32px 80px' }}>
        {activePhase === 'all' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
            {phaseGroups.map(group => {
              const phaseData = PHASES[group.key]
              return (
                <section key={group.key}>
                  {/* Phase header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: phaseData.dot }} />
                    <div style={{ fontFamily: serif, fontSize: 20, color: '#1A1208', fontWeight: 700 }}>{phaseData.label}</div>
                    <div style={{ flex: 1, height: 1, background: '#EDE5D8' }} />
                    <div style={{ fontFamily: sans, fontSize: 11, color: '#9B8B7A' }}>{group.frames.length} frame{group.frames.length > 1 ? 's' : ''}</div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'flex-start' }}>
                    {group.frames.map(frame => (
                      <FrameCard key={frame.id} frame={frame} onClick={() => setSelectedFrame(frame)} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: PHASES[activePhase].dot }} />
              <div style={{ fontFamily: serif, fontSize: 20, color: '#1A1208', fontWeight: 700 }}>{PHASES[activePhase].label}</div>
              <div style={{ fontFamily: sans, fontSize: 12, color: '#9B8B7A' }}>— {visibleFrames.length} frames</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'flex-start' }}>
              {visibleFrames.map(frame => (
                <FrameCard key={frame.id} frame={frame} onClick={() => setSelectedFrame(frame)} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {selectedFrame && (
        <FrameModal frame={selectedFrame} onClose={() => setSelectedFrame(null)} />
      )}
    </div>
  )
}
