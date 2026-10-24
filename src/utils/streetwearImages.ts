/**
 * High-definition SVG vector renders for VIK CLOTHING streetwear apparel.
 * Provides resilient, lightning-fast, high-aesthetic visuals for oversized tees,
 * heavyweight hoodies, sweatshirts, tactical cargo, and accessories.
 */

// Helper to encode SVG safely as data URI
export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 1. Oversized Acid Wash Tee with Chrome Typography
export const SVG_TEE_ACID_WASH = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <linearGradient id="teeWash" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1c1c22" />
      <stop offset="50%" stop-color="#141418" />
      <stop offset="100%" stop-color="#0e0e12" />
    </linearGradient>
    <linearGradient id="chromeText" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
    <filter id="fabricNoise" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.12 0" />
      <feComposite in2="SourceGraphic" in="glitch" operator="in" />
    </filter>
  </defs>
  <!-- Background Studio Pedestal -->
  <rect width="800" height="1000" fill="#0d0d10" />
  <radialGradient id="spotlight" cx="50%" cy="35%" r="65%">
    <stop offset="0%" stop-color="#24242d" />
    <stop offset="100%" stop-color="#09090b" />
  </radialGradient>
  <rect width="800" height="1000" fill="url(#spotlight)" />

  <!-- Signature VIK Streetwear Oversized Boxy Silhouette -->
  <!-- Left Drop Shoulder & Sleeve -->
  <path d="M 230 180 L 80 290 L 140 370 L 250 310 L 250 780 L 550 780 L 550 310 L 660 370 L 720 290 L 570 180 C 510 160 470 195 400 195 C 330 195 290 160 230 180 Z" 
        fill="url(#teeWash)" stroke="#27272a" stroke-width="2" />
  
  <!-- Fabric Fold & Texture Lines -->
  <path d="M 250 310 C 270 380 270 650 255 770" stroke="#101014" stroke-width="4" fill="none" opacity="0.6"/>
  <path d="M 550 310 C 530 380 530 650 545 770" stroke="#101014" stroke-width="4" fill="none" opacity="0.6"/>
  
  <!-- Thick Ribbed Collar Detail -->
  <path d="M 330 185 C 370 215 430 215 470 185 C 450 170 350 170 330 185 Z" fill="#26262e" stroke="#3f3f46" stroke-width="2" />
  
  <!-- Minimalist High-Density Chest Branding -->
  <g transform="translate(400, 390)">
    <rect x="-120" y="-35" width="240" height="70" rx="8" fill="#121217" stroke="#33333e" stroke-width="1.5" />
    <text x="0" y="8" font-family="'Outfit', sans-serif" font-size="34" font-weight="900" letter-spacing="8" fill="url(#chromeText)" text-anchor="middle">VIK</text>
    <text x="0" y="24" font-family="'Outfit', sans-serif" font-size="10" font-weight="600" letter-spacing="4" fill="#a1a1aa" text-anchor="middle">DEFINE YOUR LEGACY</text>
  </g>
  
  <!-- Streetwear Editorial Spec Badge at Bottom -->
  <g transform="translate(400, 890)">
    <text x="0" y="0" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#e4e4e7" text-anchor="middle">260 GSM · FRENCH TERRY COTTON</text>
    <text x="0" y="22" font-family="'JetBrains Mono', monospace" font-size="11" fill="#71717a" text-anchor="middle">BANGALORE DESIGN STUDIO · DROP 01</text>
  </g>
</svg>
`);

// 2. Heavyweight Navy Boxy Hoodie (400 GSM)
export const SVG_HOODIE_NAVY = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <linearGradient id="hoodieNavy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141c2e" />
      <stop offset="50%" stop-color="#0c1220" />
      <stop offset="100%" stop-color="#060911" />
    </linearGradient>
    <radialGradient id="navySpot" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#1a253c" />
      <stop offset="100%" stop-color="#070a10" />
    </radialGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#navySpot)" />

  <!-- Double Lined Heavy Hood -->
  <path d="M 300 200 C 290 80 510 80 500 200 C 460 230 340 230 300 200 Z" fill="#0d1424" stroke="#253554" stroke-width="2"/>
  <path d="M 330 190 C 340 120 460 120 470 190" fill="#070b13" stroke="#1d283e" stroke-width="2"/>

  <!-- Thick Woven Drawstrings -->
  <path d="M 370 215 L 365 340" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  <rect x="362" y="340" width="6" height="18" rx="2" fill="#94a3b8" />
  
  <path d="M 430 215 L 435 340" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  <rect x="432" y="340" width="6" height="18" rx="2" fill="#94a3b8" />

  <!-- Heavyweight Boxy Body and Raglan/Drop Sleeves -->
  <path d="M 230 210 L 70 340 L 130 430 L 240 360 L 240 790 L 560 790 L 560 360 L 670 430 L 730 340 L 570 210 Z" 
        fill="url(#hoodieNavy)" stroke="#1e293b" stroke-width="2" />
        
  <!-- Kangaroo Pocket with Reinforced Bar-tacks -->
  <path d="M 290 530 L 510 530 L 540 680 L 260 680 Z" fill="#0a0f1c" stroke="#1e293b" stroke-width="2"/>
  <circle cx="295" cy="535" r="3" fill="#64748b"/>
  <circle cx="505" cy="535" r="3" fill="#64748b"/>

  <!-- Chest Architectural Stamp -->
  <g transform="translate(400, 395)">
    <text x="0" y="0" font-family="'Outfit', sans-serif" font-size="28" font-weight="900" letter-spacing="8" fill="#f8fafc" text-anchor="middle">VIK // ORIGINS</text>
    <text x="0" y="24" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="500" letter-spacing="3" fill="#64748b" text-anchor="middle">400 GSM HEAVYWEIGHT FLEECE</text>
  </g>
  
  <!-- Bottom Spec -->
  <text x="400" y="890" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#94a3b8" text-anchor="middle">VEDANTH &amp; RUTHVIK ARCHIVE</text>
  <text x="400" y="915" font-family="'JetBrains Mono', monospace" font-size="11" fill="#475569" text-anchor="middle">HEAVYWEIGHT STREETWEAR · BENGALURU</text>
</svg>
`);

// 3. Cyber Archive Monogram Tee (240 GSM Pure Onyx)
export const SVG_TEE_MONOGRAM_BLACK = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="onyxSpot" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#1f1f23" />
      <stop offset="100%" stop-color="#050507" />
    </radialGradient>
    <linearGradient id="cyberChrome" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="35%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#onyxSpot)" />
  
  <!-- Boxy Oversized Tee Body -->
  <path d="M 230 180 L 80 290 L 140 370 L 250 310 L 250 780 L 550 780 L 550 310 L 660 370 L 720 290 L 570 180 C 510 160 470 195 400 195 C 330 195 290 160 230 180 Z" 
        fill="#111115" stroke="#27272a" stroke-width="2" />

  <!-- Collar -->
  <path d="M 330 185 C 370 215 430 215 470 185 C 450 170 350 170 330 185 Z" fill="#18181f" stroke="#3f3f46" stroke-width="2" />

  <!-- Bold VIK Center Artwork -->
  <g transform="translate(400, 430)">
    <!-- Monogram Wireframe Cross -->
    <line x1="-140" y1="0" x2="140" y2="0" stroke="#3f3f46" stroke-dasharray="4 4" stroke-width="1.5" />
    <line x1="0" y1="-80" x2="0" y2="80" stroke="#3f3f46" stroke-dasharray="4 4" stroke-width="1.5" />
    
    <text x="0" y="16" font-family="'Outfit', sans-serif" font-size="52" font-weight="900" letter-spacing="12" fill="url(#cyberChrome)" text-anchor="middle">VIK</text>
    <text x="0" y="44" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" letter-spacing="6" fill="#a1a1aa" text-anchor="middle">VEDANTH &amp; RUTHVIK</text>
    <text x="0" y="65" font-family="'JetBrains Mono', monospace" font-size="10" letter-spacing="2" fill="#52525b" text-anchor="middle">EDITION 01 // 100 PIECES WORLDWIDE</text>
  </g>

  <!-- Bottom Spec -->
  <text x="400" y="890" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#e4e4e7" text-anchor="middle">DEFINE YOUR LEGACY</text>
  <text x="400" y="915" font-family="'JetBrains Mono', monospace" font-size="11" fill="#71717a" text-anchor="middle">COMBED COTTON · HIGH DENSITY PRINT</text>
</svg>
`);

// 4. Tactical Relaxed Cargo Streetwear Pants
export const SVG_CARGO_PANTS = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <linearGradient id="cargoDark" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181c" />
      <stop offset="100%" stop-color="#0d0d10" />
    </linearGradient>
    <radialGradient id="cargoSpot" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#22222a" />
      <stop offset="100%" stop-color="#08080a" />
    </radialGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#cargoSpot)" />

  <!-- Waistband with Drawstring & Buckle -->
  <rect x="250" y="150" width="300" height="40" rx="4" fill="#1e1e24" stroke="#33333d" stroke-width="2"/>
  <rect x="385" y="155" width="30" height="30" rx="3" fill="#2d2d38" stroke="#4a4a5a" stroke-width="1.5" />
  <circle cx="400" cy="170" r="4" fill="#a1a1aa"/>

  <!-- Left Leg & Right Leg (Relaxed Tapered Silhouette) -->
  <path d="M 250 190 L 390 280 L 375 790 L 260 790 L 210 320 Z" fill="url(#cargoDark)" stroke="#27272a" stroke-width="2"/>
  <path d="M 550 190 L 410 280 L 425 790 L 540 790 L 590 320 Z" fill="url(#cargoDark)" stroke="#27272a" stroke-width="2"/>

  <!-- Tactical Gusset Cargo Pockets -->
  <!-- Left Side Pocket -->
  <rect x="195" y="400" width="85" height="110" rx="4" fill="#131317" stroke="#2e2e38" stroke-width="2"/>
  <path d="M 195 400 L 280 400 L 270 425 L 205 425 Z" fill="#22222a" />
  <rect x="230" y="445" width="15" height="25" rx="2" fill="#383845" />

  <!-- Right Side Pocket -->
  <rect x="520" y="400" width="85" height="110" rx="4" fill="#131317" stroke="#2e2e38" stroke-width="2"/>
  <path d="M 520 400 L 605 400 L 595 425 L 530 425 Z" fill="#22222a" />
  <rect x="555" y="445" width="15" height="25" rx="2" fill="#383845" />

  <!-- Subtle VIK Rubber Patch -->
  <rect x="330" y="490" width="40" height="22" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1"/>
  <text x="350" y="505" font-family="'Outfit', sans-serif" font-size="10" font-weight="900" letter-spacing="1" fill="#e4e4e7" text-anchor="middle">VIK</text>

  <!-- Bottom Details -->
  <text x="400" y="890" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#e4e4e7" text-anchor="middle">TACTICAL CARGO // RELAXED FIT</text>
  <text x="400" y="915" font-family="'JetBrains Mono', monospace" font-size="11" fill="#71717a" text-anchor="middle">WATER-REPELLENT STRETCH TWILL · MATTE HARDWARE</text>
</svg>
`);

// 5. French Terry Minimalist Sweatshirt (350 GSM Heather Ash)
export const SVG_SWEATSHIRT_ASH = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="ashSpot" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#27272a" />
      <stop offset="100%" stop-color="#09090b" />
    </radialGradient>
    <linearGradient id="ashFabric" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2d2d34" />
      <stop offset="50%" stop-color="#222227" />
      <stop offset="100%" stop-color="#18181c" />
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#ashSpot)" />

  <!-- Dropped Shoulder Crewneck Sweatshirt -->
  <path d="M 230 180 L 80 290 L 140 370 L 250 310 L 250 780 L 550 780 L 550 310 L 660 370 L 720 290 L 570 180 C 510 160 470 195 400 195 C 330 195 290 160 230 180 Z" 
        fill="url(#ashFabric)" stroke="#3f3f46" stroke-width="2" />

  <!-- V-Stitch Collar Accent -->
  <path d="M 330 185 C 370 215 430 215 470 185 C 450 170 350 170 330 185 Z" fill="#383842" stroke="#52525b" stroke-width="2" />
  <path d="M 380 210 L 400 240 L 420 210" fill="none" stroke="#52525b" stroke-width="2"/>

  <!-- Minimalist Clean Chest Patch -->
  <g transform="translate(400, 420)">
    <text x="0" y="0" font-family="'Outfit', sans-serif" font-size="26" font-weight="800" letter-spacing="6" fill="#f4f4f5" text-anchor="middle">VIK // ARCHIVE 01</text>
    <text x="0" y="24" font-family="'JetBrains Mono', monospace" font-size="11" letter-spacing="3" fill="#a1a1aa" text-anchor="middle">350 GSM FRENCH TERRY</text>
  </g>

  <!-- Bottom Details -->
  <text x="400" y="890" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#d4d4d8" text-anchor="middle">VEDANTH &amp; RUTHVIK ESSENTIALS</text>
  <text x="400" y="915" font-family="'JetBrains Mono', monospace" font-size="11" fill="#71717a" text-anchor="middle">PRE-SHRUNK · HIGH RIBBED CUFFS</text>
</svg>
`);

// 6. Signature High-Density Embroidery Cap
export const SVG_CAP_ACCESSORY = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="capSpot" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#1f1f23" />
      <stop offset="100%" stop-color="#09090b" />
    </radialGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#capSpot)" />

  <!-- Structured Cap Crown & Curved Visor -->
  <path d="M 220 520 C 220 320 580 320 580 520 Z" fill="#141418" stroke="#27272a" stroke-width="3"/>
  <path d="M 180 520 C 220 480 580 480 620 520 C 590 590 210 590 180 520 Z" fill="#1b1b22" stroke="#33333d" stroke-width="2"/>
  
  <!-- Top Button -->
  <circle cx="400" cy="335" r="10" fill="#2d2d38" stroke="#4b4b5c" stroke-width="2"/>

  <!-- High-Density VIK 3D Embroidery on Front -->
  <g transform="translate(400, 440)">
    <rect x="-90" y="-30" width="180" height="60" rx="6" fill="#09090b" stroke="#3f3f46" stroke-width="1.5"/>
    <text x="0" y="9" font-family="'Outfit', sans-serif" font-size="30" font-weight="900" letter-spacing="6" fill="#f8fafc" text-anchor="middle">VIK</text>
    <text x="0" y="24" font-family="'Outfit', sans-serif" font-size="8" font-weight="700" letter-spacing="3" fill="#a1a1aa" text-anchor="middle">DEFINE YOUR LEGACY</text>
  </g>

  <!-- Bottom Details -->
  <text x="400" y="890" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#e4e4e7" text-anchor="middle">HEAVY BRUSHED COTTON TWILL</text>
  <text x="400" y="915" font-family="'JetBrains Mono', monospace" font-size="11" fill="#71717a" text-anchor="middle">ANTIQUE BRASS CLOSURE · STRUCTURED CROWN</text>
</svg>
`);

// 7. Chalk White Drop-Shoulder Tee
export const SVG_TEE_CHALK_WHITE = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="chalkSpot" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#1e1e24" />
      <stop offset="100%" stop-color="#09090b" />
    </radialGradient>
    <linearGradient id="chalkWhite" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f4f4f5" />
      <stop offset="60%" stop-color="#e4e4e7" />
      <stop offset="100%" stop-color="#d4d4d8" />
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#chalkSpot)" />

  <!-- Oversized Chalk White Tee Body -->
  <path d="M 230 180 L 80 290 L 140 370 L 250 310 L 250 780 L 550 780 L 550 310 L 660 370 L 720 290 L 570 180 C 510 160 470 195 400 195 C 330 195 290 160 230 180 Z" 
        fill="url(#chalkWhite)" stroke="#cbd5e1" stroke-width="2" />

  <!-- Collar -->
  <path d="M 330 185 C 370 215 430 215 470 185 C 450 170 350 170 330 185 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" />

  <!-- High-contrast Black Streetwear Graphic -->
  <g transform="translate(400, 410)">
    <rect x="-110" y="-35" width="220" height="70" rx="4" fill="#09090b" />
    <text x="0" y="8" font-family="'Outfit', sans-serif" font-size="32" font-weight="900" letter-spacing="8" fill="#ffffff" text-anchor="middle">VIK</text>
    <text x="0" y="24" font-family="'Outfit', sans-serif" font-size="10" font-weight="700" letter-spacing="4" fill="#a1a1aa" text-anchor="middle">DEFINE YOUR LEGACY</text>
  </g>

  <!-- Bottom Details -->
  <text x="400" y="890" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#f4f4f5" text-anchor="middle">CHALK WHITE // SIGNATURE FIT</text>
  <text x="400" y="915" font-family="'JetBrains Mono', monospace" font-size="11" fill="#71717a" text-anchor="middle">240 GSM SUPER-COMBED COTTON</text>
</svg>
`);

// 8. Washed Slate Heavyweight Graphic Hoodie
export const SVG_HOODIE_SLATE = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="slateSpot" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#21262d" />
      <stop offset="100%" stop-color="#0b0e14" />
    </radialGradient>
    <linearGradient id="slateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a323d" />
      <stop offset="50%" stop-color="#1d232c" />
      <stop offset="100%" stop-color="#14181f" />
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#slateSpot)" />

  <!-- Double Hood -->
  <path d="M 300 200 C 290 80 510 80 500 200 C 460 230 340 230 300 200 Z" fill="#1e242d" stroke="#374151" stroke-width="2"/>
  
  <!-- Drawstrings -->
  <path d="M 370 215 L 365 330" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
  <path d="M 430 215 L 435 330" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />

  <!-- Body -->
  <path d="M 230 210 L 70 340 L 130 430 L 240 360 L 240 790 L 560 790 L 560 360 L 670 430 L 730 340 L 570 210 Z" 
        fill="url(#slateGrad)" stroke="#374151" stroke-width="2" />
        
  <!-- Kangaroo Pocket -->
  <path d="M 290 530 L 510 530 L 540 680 L 260 680 Z" fill="#161b22" stroke="#374151" stroke-width="2"/>

  <!-- Chest Print -->
  <g transform="translate(400, 395)">
    <text x="0" y="0" font-family="'Outfit', sans-serif" font-size="28" font-weight="900" letter-spacing="8" fill="#f3f4f6" text-anchor="middle">VIK // LEGACY</text>
    <text x="0" y="24" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="500" letter-spacing="3" fill="#9ca3af" text-anchor="middle">EDITION 02 · 400 GSM</text>
  </g>

  <!-- Bottom Spec -->
  <text x="400" y="890" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" letter-spacing="5" fill="#e5e7eb" text-anchor="middle">WASHED SLATE // RELAXED HOODIE</text>
  <text x="400" y="915" font-family="'JetBrains Mono', monospace" font-size="11" fill="#6b7280" text-anchor="middle">VEDANTH &amp; RUTHVIK · BENGALURU</text>
</svg>
`);

// Preset gallery map for quick admin selection
export const STREETWEAR_PRESETS = [
  { name: 'Acid Wash Charcoal Tee (260 GSM)', url: SVG_TEE_ACID_WASH, category: 'Oversized Tees' as const },
  { name: 'Origins Deep Navy Hoodie (400 GSM)', url: SVG_HOODIE_NAVY, category: 'Heavyweight Hoodies' as const },
  { name: 'Onyx Cyber Monogram Tee (240 GSM)', url: SVG_TEE_MONOGRAM_BLACK, category: 'Oversized Tees' as const },
  { name: 'Tactical Relaxed Cargo Pants', url: SVG_CARGO_PANTS, category: 'Cargo & Bottoms' as const },
  { name: 'Archive 01 French Terry Sweatshirt', url: SVG_SWEATSHIRT_ASH, category: 'Sweatshirts' as const },
  { name: 'High-Density 3D Embroidery Cap', url: SVG_CAP_ACCESSORY, category: 'Accessories' as const },
  { name: 'Chalk White Drop-Shoulder Tee', url: SVG_TEE_CHALK_WHITE, category: 'Oversized Tees' as const },
  { name: 'Washed Slate Heavyweight Hoodie', url: SVG_HOODIE_SLATE, category: 'Heavyweight Hoodies' as const },
];
