<template>
  <svg class="emblem" viewBox="38 8 284 205" aria-hidden="true">
    <defs>
      <linearGradient id="tb-face" x1=".16" x2=".8" y2="1">
        <stop stop-color="#ffb947"/>
        <stop offset=".52" stop-color="#ff7827"/>
        <stop offset="1" stop-color="#e64a13"/>
      </linearGradient>
      <linearGradient id="tb-near" x1=".16" x2=".8" y2="1">
        <stop stop-color="#ff8f80"/>
        <stop offset="1" stop-color="#f74785"/>
      </linearGradient>
      <linearGradient id="tb-far" x1=".16" x2=".8" y2="1">
        <stop stop-color="#ffda61"/>
        <stop offset="1" stop-color="#ffb033"/>
      </linearGradient>
      <linearGradient id="tb-wall" x1=".16" x2=".8" y2="1">
        <stop stop-color="#c94a16"/>
        <stop offset="1" stop-color="#932913"/>
      </linearGradient>
      <radialGradient id="tb-shade">
        <stop stop-color="#7a2a19" stop-opacity=".28"/>
        <stop offset="1" stop-color="#a84516" stop-opacity="0"/>
      </radialGradient>
      <path id="tb-shield" d="M-42-67H42Q68-67 68-41V14Q68 34 52 44L14 68Q0 77-14 68L-52 44Q-68 34-68 14V-41Q-68-67-42-67Z"/>
      <path id="tb-mark" d="M6 8H58V18H38V53L32 57L26 53V18H6Z M6 24H17V35L20 37V49L6 40Z M58 24H47V35L44 37V49L58 40Z"/>
    </defs>

    <ellipse cx="180" cy="177" rx="76" ry="13" fill="url(#tb-shade)"/>

    <g transform="translate(180 101)">
      <use href="#tb-shield" transform="translate(52 3) rotate(24)" fill="url(#tb-far)" fill-opacity=".54" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
      <use href="#tb-shield" transform="translate(27 2) rotate(12)" fill="url(#tb-near)" fill-opacity=".78" stroke="#fff" stroke-opacity=".48" stroke-width="1.5"/>
      <use href="#tb-shield" transform="translate(0 8)" fill="url(#tb-wall)" stroke="url(#tb-wall)" stroke-width="2"/>
      <use href="#tb-shield" fill="url(#tb-face)" stroke="#ffe4ae" stroke-width="1.6"/>
      <path d="M-64-36Q-64-64-38-64H16" stroke="#fff" stroke-opacity=".4" stroke-linecap="round" stroke-width="2" fill="none"/>
      <g transform="scale(1.72) translate(-32 -35)">
        <use href="#tb-mark" fill="#a93614" opacity=".55" y="2.4"/>
        <use href="#tb-mark" fill="#fff"/>
      </g>
    </g>
  </svg>
</template>
