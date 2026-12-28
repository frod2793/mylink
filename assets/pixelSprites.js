/**
 * 32비트 픽셀아트 인라인 SVG 스프라이트 모음
 * 모든 좌표는 정수 격자이며 shape-rendering="crispEdges"로 선명한 픽셀 에지를 유지합니다.
 */

export const PORTRAIT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="128" height="128" shape-rendering="crispEdges" aria-hidden="true">
  <!-- Background tile -->
  <rect x="0" y="0" width="32" height="32" fill="#181326"/>
  <rect x="0" y="0" width="32" height="1" fill="#231c38"/>
  <rect x="0" y="15" width="32" height="1" fill="#231c38"/>
  <rect x="0" y="23" width="32" height="9" fill="#120e1e"/>
  <rect x="0" y="23" width="32" height="1" fill="#322a4d"/>
  <!-- Corner pixel accents -->
  <rect x="2" y="2" width="1" height="1" fill="#f5cc63"/>
  <rect x="28" y="3" width="1" height="1" fill="#5ec4e8"/>
  <rect x="4" y="6" width="1" height="1" fill="#5ed47c"/>
  <rect x="29" y="8" width="1" height="1" fill="#3e355e"/>
  <!-- Small Unity-like isometric cube emblem top-right -->
  <rect x="24" y="4" width="3" height="1" fill="#f3edd8"/>
  <rect x="23" y="5" width="1" height="3" fill="#bfb6d6"/>
  <rect x="27" y="5" width="1" height="3" fill="#7d739e"/>
  <rect x="24" y="5" width="3" height="3" fill="#2d2645"/>
  <rect x="25" y="6" width="1" height="1" fill="#f5cc63"/>
  <rect x="24" y="8" width="3" height="1" fill="#9a90b8"/>
  <!-- Hoodie shoulders / torso -->
  <rect x="6" y="22" width="20" height="10" fill="#090710"/>
  <rect x="7" y="23" width="18" height="9" fill="#26314d"/>
  <rect x="8" y="22" width="16" height="10" fill="#26314d"/>
  <!-- Jacket highlights & gold trim -->
  <rect x="8" y="22" width="3" height="1" fill="#3c4c73"/>
  <rect x="21" y="22" width="3" height="1" fill="#3c4c73"/>
  <rect x="7" y="24" width="2" height="7" fill="#1b2338"/>
  <rect x="23" y="24" width="2" height="7" fill="#1b2338"/>
  <rect x="11" y="22" width="10" height="2" fill="#1b2338"/>
  <!-- Inner shirt -->
  <rect x="13" y="23" width="6" height="9" fill="#f3edd8"/>
  <rect x="13" y="23" width="6" height="1" fill="#d4cab0"/>
  <rect x="15" y="25" width="2" height="2" fill="#5ec4e8"/>
  <!-- Gold hoodie zipper / trim -->
  <rect x="12" y="23" width="1" height="9" fill="#f5cc63"/>
  <rect x="19" y="23" width="1" height="9" fill="#f5cc63"/>
  <rect x="10" y="24" width="1" height="4" fill="#d9ab43"/>
  <rect x="21" y="24" width="1" height="4" fill="#d9ab43"/>
  <!-- Neck -->
  <rect x="13" y="19" width="6" height="4" fill="#c78a6c"/>
  <rect x="13" y="19" width="6" height="1" fill="#a86d52"/>
  <rect x="14" y="20" width="4" height="2" fill="#e0a98a"/>
  <!-- Headset band & ear cups -->
  <rect x="8" y="7" width="16" height="2" fill="#090710"/>
  <rect x="9" y="6" width="14" height="2" fill="#3e3859"/>
  <rect x="10" y="6" width="12" height="1" fill="#635a8a"/>
  <!-- Back hair silhouette -->
  <rect x="8" y="8" width="16" height="9" fill="#090710"/>
  <rect x="9" y="7" width="14" height="4" fill="#1d1829"/>
  <!-- Left & right headset cups -->
  <rect x="6" y="12" width="3" height="6" fill="#090710"/>
  <rect x="7" y="13" width="2" height="4" fill="#3e3859"/>
  <rect x="7" y="14" width="1" height="2" fill="#5ec4e8"/>
  <rect x="23" y="12" width="3" height="6" fill="#090710"/>
  <rect x="23" y="13" width="2" height="4" fill="#3e3859"/>
  <rect x="24" y="14" width="1" height="2" fill="#5ec4e8"/>
  <!-- Face base with 3-step shading -->
  <rect x="9" y="10" width="14" height="10" fill="#e8b896"/>
  <rect x="10" y="19" width="12" height="2" fill="#e8b896"/>
  <rect x="10" y="20" width="12" height="1" fill="#c78a6c"/>
  <rect x="9" y="11" width="1" height="7" fill="#c78a6c"/>
  <rect x="22" y="11" width="1" height="7" fill="#c78a6c"/>
  <!-- Cheek & forehead highlight -->
  <rect x="11" y="12" width="10" height="2" fill="#f7d3b7"/>
  <rect x="10" y="16" width="2" height="1" fill="#e89488"/>
  <rect x="20" y="16" width="2" height="1" fill="#e89488"/>
  <!-- Hair bangs -->
  <rect x="8" y="8" width="16" height="3" fill="#1d1829"/>
  <rect x="9" y="7" width="14" height="2" fill="#2e2642"/>
  <rect x="11" y="8" width="6" height="1" fill="#463b63"/>
  <rect x="9" y="10" width="3" height="2" fill="#1d1829"/>
  <rect x="12" y="10" width="2" height="3" fill="#2e2642"/>
  <rect x="15" y="10" width="2" height="2" fill="#1d1829"/>
  <rect x="18" y="10" width="2" height="3" fill="#1d1829"/>
  <rect x="20" y="10" width="3" height="2" fill="#2e2642"/>
  <!-- Cyber glasses / cyan visor frames -->
  <rect x="10" y="13" width="12" height="4" fill="#090710"/>
  <rect x="15" y="14" width="2" height="1" fill="#5ec4e8"/>
  <!-- Left lens -->
  <rect x="11" y="14" width="4" height="2" fill="#142d40"/>
  <rect x="11" y="14" width="3" height="1" fill="#5ec4e8"/>
  <rect x="12" y="14" width="1" height="1" fill="#e2f8ff"/>
  <rect x="13" y="15" width="2" height="1" fill="#2f8cb0"/>
  <!-- Right lens -->
  <rect x="17" y="14" width="4" height="2" fill="#142d40"/>
  <rect x="17" y="14" width="3" height="1" fill="#5ec4e8"/>
  <rect x="18" y="14" width="1" height="1" fill="#e2f8ff"/>
  <rect x="19" y="15" width="2" height="1" fill="#2f8cb0"/>
  <!-- Nose & smile -->
  <rect x="15" y="16" width="2" height="1" fill="#c78a6c"/>
  <rect x="14" y="18" width="4" height="1" fill="#8f4c45"/>
  <rect x="15" y="18" width="2" height="1" fill="#f3edd8"/>
  <!-- Mic boom -->
  <rect x="9" y="17" width="1" height="2" fill="#635a8a"/>
  <rect x="10" y="18" width="3" height="1" fill="#3e3859"/>
  <rect x="12" y="18" width="1" height="1" fill="#f5cc63"/>
</svg>`;

export const ICONS = {
    work: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="1" width="10" height="2" fill="#090710"/>
      <rect x="2" y="2" width="12" height="8" fill="#090710"/>
      <rect x="3" y="10" width="10" height="2" fill="#090710"/>
      <rect x="5" y="12" width="6" height="2" fill="#090710"/>
      <rect x="7" y="14" width="2" height="1" fill="#090710"/>
      <rect x="3" y="2" width="10" height="8" fill="#f5cc63"/>
      <rect x="4" y="10" width="8" height="2" fill="#d9ab43"/>
      <rect x="6" y="12" width="4" height="1" fill="#b88825"/>
      <rect x="4" y="3" width="8" height="6" fill="#2d2645"/>
      <rect x="7" y="3" width="2" height="6" fill="#f5cc63"/>
      <rect x="4" y="5" width="8" height="2" fill="#f5cc63"/>
      <rect x="4" y="3" width="2" height="1" fill="#fff0b8"/>
    </svg>`,

    arch: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="6" y="1" width="4" height="2" fill="#5ec4e8"/>
      <rect x="6" y="13" width="4" height="2" fill="#2f8cb0"/>
      <rect x="1" y="6" width="2" height="4" fill="#5ec4e8"/>
      <rect x="13" y="6" width="2" height="4" fill="#2f8cb0"/>
      <rect x="3" y="3" width="2" height="2" fill="#5ec4e8"/>
      <rect x="11" y="3" width="2" height="2" fill="#3da4cc"/>
      <rect x="3" y="11" width="2" height="2" fill="#3da4cc"/>
      <rect x="11" y="11" width="2" height="2" fill="#2f8cb0"/>
      <rect x="4" y="3" width="8" height="10" fill="#090710"/>
      <rect x="3" y="4" width="10" height="8" fill="#090710"/>
      <rect x="4" y="4" width="8" height="8" fill="#5ec4e8"/>
      <rect x="5" y="11" width="6" height="1" fill="#2f8cb0"/>
      <rect x="4" y="4" width="4" height="1" fill="#c7f2ff"/>
      <rect x="6" y="6" width="4" height="4" fill="#141020"/>
      <rect x="7" y="7" width="2" height="2" fill="#f5cc63"/>
    </svg>`,

    game: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="12" y="1" width="3" height="3" fill="#090710"/>
      <rect x="10" y="2" width="3" height="3" fill="#090710"/>
      <rect x="8" y="4" width="4" height="4" fill="#090710"/>
      <rect x="6" y="6" width="4" height="4" fill="#090710"/>
      <rect x="12" y="2" width="2" height="2" fill="#f3edd8"/>
      <rect x="10" y="3" width="2" height="2" fill="#e8636f"/>
      <rect x="8" y="5" width="2" height="2" fill="#f3edd8"/>
      <rect x="9" y="6" width="2" height="1" fill="#e8636f"/>
      <rect x="6" y="7" width="2" height="2" fill="#e8636f"/>
      <rect x="7" y="7" width="1" height="1" fill="#fff0f2"/>
      <!-- Crossguard -->
      <rect x="3" y="8" width="6" height="2" fill="#090710"/>
      <rect x="4" y="8" width="4" height="2" fill="#f5cc63"/>
      <rect x="6" y="9" width="2" height="2" fill="#d9ab43"/>
      <rect x="5" y="10" width="2" height="2" fill="#f5cc63"/>
      <!-- Hilt -->
      <rect x="2" y="11" width="3" height="3" fill="#6b4432"/>
      <rect x="1" y="13" width="2" height="2" fill="#f5cc63"/>
      <rect x="11" y="11" width="3" height="3" fill="#5ec4e8"/>
      <rect x="12" y="12" width="1" height="1" fill="#e2f8ff"/>
    </svg>`,

    rnd: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="1" width="6" height="2" fill="#090710"/>
      <rect x="6" y="2" width="4" height="4" fill="#d4cab0"/>
      <rect x="6" y="1" width="4" height="1" fill="#f5cc63"/>
      <rect x="7" y="2" width="2" height="4" fill="#f3edd8"/>
      <rect x="4" y="6" width="8" height="2" fill="#090710"/>
      <rect x="2" y="8" width="12" height="6" fill="#090710"/>
      <rect x="3" y="13" width="10" height="2" fill="#090710"/>
      <rect x="5" y="6" width="6" height="2" fill="#3a3254"/>
      <rect x="3" y="8" width="10" height="5" fill="#5ed47c"/>
      <rect x="4" y="13" width="8" height="1" fill="#31914d"/>
      <rect x="4" y="9" width="8" height="1" fill="#a8f5b8"/>
      <rect x="4" y="8" width="2" height="3" fill="#e2ffe9"/>
      <rect x="9" y="10" width="2" height="2" fill="#31914d"/>
      <rect x="7" y="4" width="1" height="1" fill="#5ed47c"/>
      <rect x="9" y="3" width="1" height="1" fill="#a8f5b8"/>
    </svg>`,

    notion: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="1" width="11" height="14" fill="#090710"/>
      <rect x="3" y="2" width="9" height="12" fill="#f3edd8"/>
      <rect x="3" y="2" width="9" height="2" fill="#d9ab43"/>
      <rect x="5" y="5" width="5" height="1" fill="#26203d"/>
      <rect x="5" y="7" width="6" height="1" fill="#5a5282"/>
      <rect x="5" y="9" width="6" height="1" fill="#5a5282"/>
      <rect x="5" y="11" width="4" height="1" fill="#5a5282"/>
      <rect x="11" y="11" width="3" height="3" fill="#f5cc63"/>
    </svg>`,

    github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="1" y="3" width="14" height="11" fill="#090710"/>
      <rect x="2" y="4" width="12" height="4" fill="#8f5b3c"/>
      <rect x="2" y="4" width="12" height="1" fill="#c4855c"/>
      <rect x="2" y="8" width="12" height="5" fill="#6b4432"/>
      <rect x="2" y="7" width="12" height="2" fill="#f5cc63"/>
      <rect x="6" y="7" width="4" height="4" fill="#090710"/>
      <rect x="7" y="8" width="2" height="2" fill="#5ec4e8"/>
      <rect x="2" y="4" width="1" height="9" fill="#f5cc63"/>
      <rect x="13" y="4" width="1" height="9" fill="#d9ab43"/>
    </svg>`,

    mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="1" y="3" width="14" height="10" fill="#090710"/>
      <rect x="2" y="4" width="12" height="8" fill="#f3edd8"/>
      <rect x="2" y="4" width="2" height="1" fill="#bfb6d6"/>
      <rect x="12" y="4" width="2" height="1" fill="#bfb6d6"/>
      <rect x="3" y="5" width="2" height="1" fill="#bfb6d6"/>
      <rect x="11" y="5" width="2" height="1" fill="#bfb6d6"/>
      <rect x="5" y="6" width="2" height="1" fill="#bfb6d6"/>
      <rect x="9" y="6" width="2" height="1" fill="#bfb6d6"/>
      <rect x="6" y="7" width="4" height="3" fill="#e8636f"/>
      <rect x="7" y="7" width="2" height="1" fill="#ff9ca6"/>
      <rect x="7" y="9" width="2" height="1" fill="#b33b46"/>
    </svg>`,

    medal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="4" y="1" width="8" height="2" fill="#090710"/>
      <rect x="2" y="3" width="12" height="4" fill="#090710"/>
      <rect x="5" y="2" width="6" height="6" fill="#f5cc63"/>
      <rect x="3" y="4" width="2" height="2" fill="#d9ab43"/>
      <rect x="11" y="4" width="2" height="2" fill="#d9ab43"/>
      <rect x="6" y="3" width="2" height="2" fill="#fff0b8"/>
      <rect x="7" y="8" width="2" height="3" fill="#d9ab43"/>
      <rect x="5" y="11" width="6" height="2" fill="#b88825"/>
      <rect x="4" y="13" width="8" height="2" fill="#090710"/>
      <rect x="5" y="13" width="6" height="1" fill="#f5cc63"/>
    </svg>`,

    crystal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="7" y="1" width="2" height="1" fill="#090710"/>
      <rect x="5" y="2" width="6" height="3" fill="#090710"/>
      <rect x="3" y="5" width="10" height="6" fill="#090710"/>
      <rect x="5" y="11" width="6" height="3" fill="#090710"/>
      <rect x="7" y="14" width="2" height="1" fill="#090710"/>
      <rect x="7" y="2" width="2" height="2" fill="#e2f8ff"/>
      <rect x="6" y="4" width="4" height="2" fill="#5ec4e8"/>
      <rect x="4" y="6" width="4" height="4" fill="#5ec4e8"/>
      <rect x="8" y="6" width="4" height="4" fill="#2f8cb0"/>
      <rect x="5" y="10" width="3" height="2" fill="#3da4cc"/>
      <rect x="8" y="10" width="3" height="2" fill="#1e5e7a"/>
      <rect x="7" y="12" width="2" height="2" fill="#1e5e7a"/>
      <rect x="5" y="6" width="2" height="2" fill="#e2f8ff"/>
    </svg>`,

    cursor: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 9" width="8" height="9" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="0" y="0" width="2" height="9" fill="#090710"/>
      <rect x="2" y="1" width="2" height="7" fill="#090710"/>
      <rect x="4" y="2" width="2" height="5" fill="#090710"/>
      <rect x="6" y="3" width="2" height="3" fill="#090710"/>
      <rect x="1" y="1" width="1" height="7" fill="#f5cc63"/>
      <rect x="2" y="2" width="2" height="5" fill="#f5cc63"/>
      <rect x="4" y="3" width="2" height="3" fill="#fff0b8"/>
      <rect x="6" y="4" width="1" height="1" fill="#f5cc63"/>
    </svg>`,

    linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="1" width="12" height="14" fill="#090710"/>
      <rect x="1" y="2" width="14" height="12" fill="#090710"/>
      <rect x="2" y="2" width="12" height="12" fill="#2f8cb0"/>
      <rect x="2" y="2" width="12" height="2" fill="#5ec4e8"/>
      <rect x="2" y="2" width="2" height="11" fill="#5ec4e8"/>
      <rect x="12" y="12" width="2" height="2" fill="#1e5e7a"/>
      <rect x="4" y="4" width="2" height="2" fill="#f3edd8"/>
      <rect x="4" y="7" width="2" height="5" fill="#f3edd8"/>
      <rect x="7" y="7" width="2" height="5" fill="#f3edd8"/>
      <rect x="9" y="7" width="2" height="2" fill="#f3edd8"/>
      <rect x="10" y="8" width="2" height="4" fill="#f3edd8"/>
    </svg>`
};
