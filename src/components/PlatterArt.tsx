/** Original top-down sharing-platter illustration used when no food photo exists yet. */
export function PlatterArt() {
  return (
    <svg
      viewBox="0 0 560 560"
      role="img"
      aria-label="Illustration of an Ethiopian sharing platter with injera and colourful stews"
      className="platterArt"
    >
      <defs>
        <radialGradient id="platterGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f0b24a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f0b24a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="injera" cx="42%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#e3b56c" />
          <stop offset="65%" stopColor="#cf994f" />
          <stop offset="100%" stopColor="#b57d38" />
        </radialGradient>
        <pattern id="injeraDots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r="1.4" fill="#8e5f28" opacity="0.32" />
          <circle cx="13" cy="11" r="1.1" fill="#f4d69f" opacity="0.4" />
          <circle cx="9" cy="16" r="0.9" fill="#8e5f28" opacity="0.25" />
        </pattern>
        <filter id="platterShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="20" stdDeviation="22" floodColor="#000" floodOpacity="0.32" />
        </filter>
        <clipPath id="injeraClip">
          <circle cx="280" cy="280" r="205" />
        </clipPath>
      </defs>

      <circle cx="280" cy="280" r="268" fill="url(#platterGlow)" />
      <circle
        cx="280"
        cy="280"
        r="252"
        fill="none"
        stroke="#f7ead1"
        strokeOpacity="0.2"
        strokeWidth="1.2"
        strokeDasharray="2 10"
      />

      <g filter="url(#platterShadow)">
        <circle cx="280" cy="280" r="236" fill="#243b31" />
        <circle cx="280" cy="280" r="228" fill="none" stroke="#f5e4c6" strokeOpacity="0.28" strokeWidth="2" />
        <circle cx="280" cy="280" r="218" fill="#1b2d25" />
      </g>

      <circle cx="280" cy="280" r="207" fill="url(#injera)" />
      <g clipPath="url(#injeraClip)">
        <rect x="60" y="60" width="440" height="440" fill="url(#injeraDots)" />
        <path
          d="M84 302 C150 362 208 386 280 386 C354 386 428 352 478 286"
          fill="none"
          stroke="#93622a"
          strokeOpacity="0.24"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M98 235 C160 190 232 174 308 182 C378 190 430 220 466 262"
          fill="none"
          stroke="#f3d69e"
          strokeOpacity="0.28"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>

      {/* Gomen — collard greens */}
      <g>
        <circle cx="205" cy="176" r="61" fill="#173d2e" opacity="0.28" transform="translate(3 7)" />
        <circle cx="205" cy="176" r="61" fill="#315b3f" />
        <circle cx="205" cy="176" r="54" fill="#49784d" />
        <path d="M174 165c12-16 32-21 48-10M180 187c19 7 42 1 55-13M195 151c5 12 14 22 26 28" stroke="#82a566" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
        <circle cx="222" cy="164" r="4" fill="#e9d6a4" />
      </g>

      {/* Misir wot — yellow split peas */}
      <g>
        <circle cx="364" cy="176" r="58" fill="#173d2e" opacity="0.28" transform="translate(3 7)" />
        <circle cx="364" cy="176" r="58" fill="#a8631d" />
        <circle cx="364" cy="176" r="51" fill="#e2a132" />
        <circle cx="364" cy="176" r="37" fill="#efb84e" />
        <path d="M344 176c9-11 25-13 38-4M352 190c11 4 25 2 34-5" stroke="#a84a25" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="378" cy="158" r="4" fill="#5e7d43" />
        <circle cx="346" cy="165" r="3" fill="#5e7d43" />
      </g>

      {/* Key wot — berbere stew */}
      <g>
        <circle cx="292" cy="286" r="78" fill="#4d1c13" opacity="0.32" transform="translate(4 9)" />
        <circle cx="292" cy="286" r="78" fill="#7c2518" />
        <circle cx="292" cy="286" r="69" fill="#a5321e" />
        <circle cx="292" cy="286" r="54" fill="#c4472b" />
        <path d="M258 280c14-19 43-23 63-8M264 302c20 12 48 8 64-8" stroke="#e0714d" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />
        <circle cx="306" cy="264" r="6" fill="#f0c45b" />
        <circle cx="278" cy="291" r="5" fill="#f0c45b" />
        <ellipse cx="320" cy="296" rx="8" ry="5" fill="#7e9c4d" transform="rotate(-24 320 296)" />
      </g>

      {/* Atkilt — cabbage, carrot and potato */}
      <g>
        <circle cx="190" cy="362" r="55" fill="#173d2e" opacity="0.28" transform="translate(3 7)" />
        <circle cx="190" cy="362" r="55" fill="#a35a28" />
        <circle cx="190" cy="362" r="48" fill="#d67a35" />
        <path d="M157 353c16-9 27-2 38-9M168 374c18 7 35 0 46-11M185 340c9 14 9 33-1 48" stroke="#f4cb75" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M202 358c12-8 23-6 32 1" stroke="#6d8f4a" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>

      {/* Shiro — chickpea stew */}
      <g>
        <circle cx="382" cy="372" r="56" fill="#173d2e" opacity="0.28" transform="translate(3 7)" />
        <circle cx="382" cy="372" r="56" fill="#4f3523" />
        <circle cx="382" cy="372" r="49" fill="#755137" />
        <circle cx="382" cy="372" r="37" fill="#8e6545" />
        <path d="M361 368c10-10 28-11 40-2M369 384c13 6 29 2 39-7" stroke="#c99a6b" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
        <circle cx="397" cy="354" r="4" fill="#d65b36" />
      </g>

      {/* Ayib and salad centrepiece */}
      <g>
        <circle cx="284" cy="180" r="35" fill="#3c5a3c" opacity="0.18" />
        <circle cx="284" cy="182" r="34" fill="#f3ead5" />
        <path d="M262 182c14-10 31-11 45-2M268 195c12 6 25 5 36-2" stroke="#d8c9ac" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="284" cy="182" r="22" fill="#c83f2b" />
        <circle cx="278" cy="176" r="5" fill="#f08a58" />
        <circle cx="291" cy="185" r="5" fill="#f4d06d" />
        <ellipse cx="288" cy="174" rx="7" ry="4" fill="#5f8a4d" transform="rotate(-28 288 174)" />
      </g>

      {/* Small garnish details on the injera */}
      <g fill="#f1dec0" opacity="0.8">
        <circle cx="130" cy="274" r="4" />
        <circle cx="149" cy="252" r="3" />
        <circle cx="438" cy="288" r="4" />
        <circle cx="420" cy="264" r="3" />
      </g>
      <g fill="#5f844c" opacity="0.85">
        <ellipse cx="122" cy="318" rx="10" ry="5" transform="rotate(35 122 318)" />
        <ellipse cx="442" cy="242" rx="9" ry="5" transform="rotate(-30 442 242)" />
        <ellipse cx="300" cy="444" rx="9" ry="5" transform="rotate(10 300 444)" />
      </g>
    </svg>
  );
}
