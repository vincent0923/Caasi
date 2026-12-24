'use strict';
/* The first thing on the screen: Chad hatching in his egg, until the page is built (caasiBooted in caasi-ui.js).
   Runs in the page head. Only transform and opacity move, so it stays smooth while the scripts are read.
   The stage shows the same egg until the farm is ready (caasi-keeper.js). */
(function () {
  const parent = window.CAASI_APP_EDITION === 'parent', root = document.documentElement;
  const svg = (inner) => `<svg viewBox="0 0 100 110" aria-hidden="true">${inner}</svg>`;
  const chick = svg('<path d="M44 14l3-10 5 7 6-7 0 11z" fill="#E2443B"/><path d="M50 12C28 12 18 32 18 54s14 34 32 34 32-12 32-34-10-42-32-42z" fill="#FFD23F"/><path d="M50 12c14 0 24 10 29 24L50 46 21 36c5-14 15-24 29-24z" fill="#FFE073"/><path d="M42 48h16l-8 12z" fill="#F58B2C"/><path d="M42 48h16l-8 4z" fill="#FFAE4F"/><circle cx="27" cy="54" r="5" fill="#FF9E80" opacity=".7"/><circle cx="73" cy="54" r="5" fill="#FF9E80" opacity=".7"/>');
  const eyes = svg('<circle cx="35" cy="42" r="6" fill="#2B1E18"/><circle cx="65" cy="42" r="6" fill="#2B1E18"/><circle cx="37" cy="40" r="2.2" fill="#fff"/><circle cx="67" cy="40" r="2.2" fill="#fff"/>');
  const shell = svg('<path d="M12 62l12 9 10-11 11 11 11-11 11 11 10-11 11 7c0 24-15 39-38 39S12 90 12 62z" fill="#FFF6E3"/><path d="M12 62l12 9 10-11 8 8-14 34C18 95 12 81 12 62z" fill="#EBDCC0"/>');
  window.caasiEgg = () => `<div class="egg-boot"><div class="egg-rock"><i class="egg-chick">${chick}<i class="egg-eyes">${eyes}</i></i><i class="egg-shell">${shell}</i></div><b class="egg-shade"></b><div class="egg-dots"><i></i><i></i><i></i></div></div>`;
  const style = document.createElement('style');
  style.textContent = `
    html.booting, html.booting body { background: ${parent ? '#F6F5F2' : '#CFEAF8'} !important; }
    html.booting body { pointer-events: none; opacity: 0; }
    #boot { position: fixed; inset: 0; z-index: 99999; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; background: ${parent ? '#F6F5F2' : 'linear-gradient(#BFE5F8, #E9F6EE 62%, #A9DB7C 62.2%, #8CCB5E)'}; color: #24506B; font: 600 15px system-ui, sans-serif; text-align: center; }
    html:not(.booting) #boot { opacity: 0; visibility: hidden; transition: opacity 0.18s, visibility 0s 0.18s; }
    html:not(.booting) #boot * { animation: none; }
    .egg-boot { position: relative; width: 120px; height: 150px; }
    .egg-boot svg { position: absolute; inset: 0; width: 100%; height: 132px; }
    .egg-boot i { position: absolute; inset: 0; font-style: normal; }
    .egg-rock { position: absolute; inset: 0 0 18px; transform-origin: 50% 96%; animation: eggRock 1.5s ease-in-out infinite; }
    .egg-chick { animation: eggPeep 1.5s cubic-bezier(0.35, 1.5, 0.5, 1) infinite; }
    .egg-eyes { transform-origin: 50% 38%; animation: eggBlink 1.5s linear infinite; }
    .egg-shade { position: absolute; left: 22px; right: 22px; bottom: 14px; height: 9px; border-radius: 50%; background: rgba(40, 60, 30, 0.2); }
    .egg-dots { position: absolute; left: 0; right: 0; bottom: -6px; display: flex; justify-content: center; gap: 7px; }
    .egg-dots i { position: static; width: 7px; height: 7px; border-radius: 50%; background: #F5B62C; animation: eggDot 0.9s ease-in-out infinite; }
    .egg-dots i:nth-child(2) { animation-delay: 0.15s; } .egg-dots i:nth-child(3) { animation-delay: 0.3s; }
    @keyframes eggRock { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
    @keyframes eggPeep { 0%, 100% { transform: translateY(24px); } 30%, 72% { transform: translateY(0); } }
    @keyframes eggBlink { 0%, 44%, 52%, 100% { transform: scaleY(1); } 48% { transform: scaleY(0.1); } }
    @keyframes eggDot { 0%, 100% { transform: none; } 45% { transform: translateY(-9px); } }
    @media (prefers-reduced-motion: reduce) { .egg-boot * { animation: none !important; } }`;
  document.head.appendChild(style);
  const box = document.createElement('div');
  box.id = 'boot'; box.innerHTML = `${window.caasiEgg()}<p id="boot-text" role="status" style="min-height:1.4em;margin:0"></p>`;
  root.classList.add('booting'); root.appendChild(box);
  setTimeout(() => root.classList.remove('booting'), 9000); // whatever happens
})();
