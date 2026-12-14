<template>
  <svg class="emblem" viewBox="0 0 480 300" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="tb-rim" x2=".28" y2="1">
        <stop stop-color="#bfffe8"/><stop offset=".46" stop-color="#42d7ac"/><stop offset="1" stop-color="#109385"/>
      </linearGradient>
      <linearGradient id="tb-enamel" x2=".85" y2="1">
        <stop stop-color="#16877f"/><stop offset=".55" stop-color="#075453"/><stop offset="1" stop-color="#063238"/>
      </linearGradient>
      <linearGradient id="tb-surface" x2=".85" y2="1">
        <stop stop-color="#f0fff9"/><stop offset=".5" stop-color="#7befc9"/><stop offset="1" stop-color="#21bba1"/>
      </linearGradient>
      <radialGradient id="tb-fade">
        <stop stop-color="white"/><stop offset=".55" stop-color="white" stop-opacity=".75"/><stop offset="1" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <mask id="tb-grid-mask"><rect width="480" height="300" fill="url(#tb-fade)"/></mask>
      <pattern id="tb-grid" width="56" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 14 28 0 56 14 28 28Z" stroke="currentColor" opacity=".23"/>
      </pattern>
      <g id="tb-cube">
        <path fill="#24be9b" d="M-12 0 0 6V20L-12 14Z"/>
        <path fill="#0b746b" d="M0 6 12 0V14L0 20Z"/>
        <path fill="#95f6d2" d="M-12 0 0-6 12 0 0 6Z"/>
      </g>
      <path id="tb-spark" d="M-2-9H2V-3H4V-2H9V2H3V4H2V9H-2V3H-4V2H-9V-2H-3V-4H-2Z"/>
      <path id="tb-shape" d="M-76 0H-44V-10H-20V-20H20V-10H44V0H76V72H68V94H54V110H38V122H20V132H8V140H-8V132H-20V122H-38V110H-54V94H-68V72H-76Z"/>
    </defs>

    <g mask="url(#tb-grid-mask)">
      <rect width="480" height="300" fill="url(#tb-grid)"/>
      <path fill="currentColor" opacity=".1" d="M28 112l28-14 28 14-28 14zm56 84 28-14 28 14-28 14zM364 84l28-14 28 14-28 14zm0 112 28-14 28 14-28 14z"/>
      <path stroke="currentColor" opacity=".48" stroke-dasharray="4 5" d="M16 170 128 226 240 170 352 226 464 170M110 100 240 35 370 100"/>
    </g>

    <!-- Two beveled layers form the floating block beneath the shield. -->
    <g transform="translate(240 197)">
      <path fill="#0e8573" opacity=".11" d="M-128 24 0 88 128 24 0-40Z"/>
      <path fill="#14675f" d="M-108 0 0 54 108 0V20L0 74-108 20Z"/>
      <path fill="#092f37" d="M0 54 108 0V20L0 74Z"/>
      <path fill="#52ecc1" d="M-108 2 0 56 108 2V7L0 61-108 7Z"/>
      <path fill="#108c7c" d="M-116-12 0 46 116-12V1L0 59-116 1Z"/>
      <path fill="#075555" d="M0 46 116-12V1L0 59Z"/>
      <path fill="url(#tb-surface)" stroke="#baffea" stroke-width="2" d="M-116-12 0-70 116-12 0 46Z"/>
      <path stroke="#fff" opacity=".72" stroke-width="2" d="M-94-12 0-59 94-12 0 35Z"/>
      <path fill="#0b685c" opacity=".26" d="M-70-12 0-47 70-12 0 23Z"/>
      <path stroke="#92ffdd" stroke-width="3" d="M-99-2v7m9-3v7m9-3v7m162-6v7m9-12v7m9-12v7"/>
    </g>

    <g transform="translate(240 48)">
      <use href="#tb-shape" y="9" fill="#07464a" stroke="#064b4b" stroke-width="4"/>
      <use href="#tb-shape" fill="url(#tb-rim)" stroke="#0a726a" stroke-width="4"/>
      <use href="#tb-shape" transform="translate(0 2) scale(.96)" stroke="#d4fff0" stroke-width="2"/>
      <use href="#tb-shape" transform="translate(0 9) scale(.84)" fill="url(#tb-enamel)" stroke="#076461" stroke-width="3"/>
      <path fill="#48dcaf" opacity=".16" d="M0-6V125H-6V118H-16V110H-31V100H-44V87H-56V68H-63V10H-37V2H-16V-6Z"/>
      <g transform="translate(-48 15) scale(1.5)">
        <path fill="#052e33" transform="translate(0 3)" d="M6 8H58V18H38V53L32 57L26 53V18H6Z M6 24H17V35L20 37V49L6 40Z M58 24H47V35L44 37V49L58 40Z"/>
        <path fill="url(#tb-surface)" d="M6 8H58V18H38V53L32 57L26 53V18H6Z M6 24H17V35L20 37V49L6 40Z M58 24H47V35L44 37V49L58 40Z"/>
      </g>
    </g>
    <use href="#tb-cube" transform="translate(115 99) scale(1.12)"/>
    <use href="#tb-cube" transform="translate(363 125) scale(.9)"/>
    <use href="#tb-cube" transform="translate(382 66) scale(.5)"/>
    <use href="#tb-cube" transform="translate(91 183) scale(.58)"/>
    <g fill="#21c59d">
      <use href="#tb-spark" x="146" y="55"/><use href="#tb-spark" x="347" y="91"/>
      <use href="#tb-spark" transform="translate(131 148) scale(.6)"/>
      <use href="#tb-spark" transform="translate(390 182) scale(.7)"/>
    </g>
  </svg>
</template>
