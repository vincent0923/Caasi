// Draws the still pictures of the forms and the nest. Runs in the browser page opened by chad-poly.mjs.
import * as THREE from 'three';
import { forms, nest, setHat } from './chad-poly-models.js';
import { dressed } from './outfits.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
function lights(scene, span) {
  scene.add(new THREE.HemisphereLight(0xe8f4ff, 0xffd9b0, 2.35));
  const sun = new THREE.DirectionalLight(0xfff0d6, 2.5);
  sun.position.set(-4, 7, 6).multiplyScalar(span / 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, far: span * 6 });
  const rim = new THREE.DirectionalLight(0xbfe0ff, 0.9);
  rim.position.set(5, 3, -4);
  scene.add(sun, rim);
}
window.renderSprite = (name, hat = '', outfit = '') => {
  setHat(hat);
  const [w, h, view] = name === 'nest' ? [360, 324, 2.05] : outfit ? [330, 330, 3.1] : [480, 512, 3.42];
  const scene = new THREE.Scene(), model = name === 'nest' ? nest() : outfit ? dressed(name, outfit) : forms[name]();
  model.rotation.y = model.userData.turn ?? (name === 'nest' ? 0 : -0.42);
  scene.add(model); lights(scene, 4);
  const width = view * (w / h), tilt = 0.14, cam = new THREE.OrthographicCamera(-width / 2, width / 2, view, 0, 0.1, 40);
  cam.position.set(0, Math.sin(tilt) * 12 - 0.09, Math.cos(tilt) * 12); cam.rotation.x = -tilt;
  renderer.setPixelRatio(1); renderer.setSize(w * 2, h * 2); renderer.render(scene, cam);
  const out = Object.assign(document.createElement('canvas'), { width: w, height: h }), ctx = out.getContext('2d');
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(renderer.domElement, 0, 0, w, h);
  return out.toDataURL('image/webp', outfit ? 0.85 : 0.9);
};
/** Portraits and the farm come from the live scene, so they always match it. */
window.renderLive = async (style) => {
  const host = document.body.appendChild(Object.assign(document.createElement('div'), { style: 'width:300px;height:200px' }));
  const play = await (await import(style === 'pixel' ? '/scene2d.js' : '/scene3d.js')).mount(host, { style, debug: {}, say() {}, layout() {}, paused: () => true });
  play.set({ form: 4, stage: 1, caught: false, chase: 0, loot: false, still: true });
  const px = style === 'pixel', out = [1, 2, 3].map((n) => (px ? play.picture(n, 104, 112, 'image/png') : play.picture(n, 390, 416, 'image/webp')));
  for (const n of [1, 2, 3]) out.push(px ? play.picture(n, 104, 112, 'image/png', true) : play.picture(n, 390, 416, 'image/webp', true));
  out.push(px ? play.picture('farm', 390, 232, 'image/png') : play.picture('farm', 1340, 800, 'image/webp'));
  for (const k of play.kinds()) out.push([k, play.thingPicture(k, 160, px ? 'image/png' : 'image/webp')]);
  return out;
};
window.ready = true;
