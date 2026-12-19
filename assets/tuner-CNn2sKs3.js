var e=`round_merge_design_tuner_v1`,t={glass:{label:`A: Royal Glass`,preset:`glass`,colors:{"--home-surface-top":`#1e2c4f`,"--home-surface-bot":`#0f1830`,"--home-border":`#d4a23e`,"--home-lip":`#4a2f0e`,"--home-ink":`#fff8e7`,"--home-sub":`#c9d6f0`,"--home-icon":`#ffd166`,"--home-tag-bg":`#24355e`},nums:{cardOpacity:.78,cardBlur:10,cardRadius:22,borderW:2.5,lipH:6,ctaGap:16,overlayAlpha:.28,logoScale:1}},painted:{label:`B: Painted Frame`,preset:`painted`,colors:{"--home-surface-top":`#2b1d12`,"--home-surface-bot":`#181009`,"--home-border":`#e2a93b`,"--home-lip":`#5c310d`,"--home-ink":`#fff6df`,"--home-sub":`#f2d399`,"--home-icon":`#ffd166`,"--home-tag-bg":`#3b2818`},nums:{cardOpacity:.92,cardBlur:2,cardRadius:20,borderW:3,lipH:6,ctaGap:16,overlayAlpha:.4,logoScale:1}},ivory:{label:`C: Warm Ivory`,preset:`ivory`,colors:{"--home-surface-top":`#fffdf7`,"--home-surface-bot":`#f3e4c3`,"--home-border":`#c8922d`,"--home-lip":`#6b4415`,"--home-ink":`#241c38`,"--home-sub":`#4f3a6e`,"--home-icon":`#4c3010`,"--home-tag-bg":`#efe0bc`},nums:{cardOpacity:1,cardBlur:0,cardRadius:22,borderW:2.5,lipH:6,ctaGap:16,overlayAlpha:.4,logoScale:1}}},n=[[`--home-surface-top`,`Card Top`],[`--home-surface-bot`,`Card Bot`],[`--home-border`,`Border`],[`--home-lip`,`3D Lip`],[`--home-ink`,`Main Ink`],[`--home-sub`,`Sub Ink`],[`--home-icon`,`Icons`],[`--home-tag-bg`,`Tag BG`]],r=[[`cardOpacity`,`Card Opacity`,.2,1,.02,``],[`cardBlur`,`Card Blur`,0,20,1,`px`],[`cardRadius`,`Card Radius`,8,32,1,`px`],[`borderW`,`Border Width`,0,4,.5,`px`],[`lipH`,`3D Lip Height`,0,10,1,`px`],[`ctaGap`,`CTA Gap`,4,32,1,`px`],[`overlayAlpha`,`BG Darkness`,0,.85,.05,``],[`logoScale`,`Logo Scale`,.6,1.6,.05,`x`]];function i(e,t){let n=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e||``);return n?`rgba(${parseInt(n[1],16)}, ${parseInt(n[2],16)}, ${parseInt(n[3],16)}, ${t})`:e}function a({onSelectPack:a}){let o=document.getElementById(`home-screen`);if(!o)return;let s=null;try{s=JSON.parse(localStorage.getItem(e)||`null`)}catch{s=null}s||={preset:`glass`,colors:{},nums:{}};let c=null;function l(){s.preset?o.dataset.homePreset=s.preset:delete o.dataset.homePreset;let t=s.nums.overlayAlpha;typeof t==`number`?o.style.setProperty(`--home-overlay-alpha`,String(t)):o.style.removeProperty(`--home-overlay-alpha`);let r=typeof s.nums.cardOpacity==`number`?s.nums.cardOpacity:1;for(let[e]of n){let t=s.colors[e];if(t){let n=(e===`--home-surface-top`||e===`--home-surface-bot`)&&r<1?i(t,r):t;o.style.setProperty(e,n)}else o.style.removeProperty(e)}let a=s.nums,c={"--home-card-blur":a.cardBlur===void 0?null:`${a.cardBlur}px`,"--home-card-radius":a.cardRadius===void 0?null:`${a.cardRadius}px`,"--home-border-w":a.borderW===void 0?null:`${a.borderW}px`,"--home-lip-h":a.lipH===void 0?null:`${a.lipH}px`,"--home-cta-gap":a.ctaGap===void 0?null:`${a.ctaGap}px`,"--home-logo-scale":a.logoScale===void 0?null:String(a.logoScale)};for(let[e,t]of Object.entries(c))t===null?o.style.removeProperty(e):o.style.setProperty(e,t);try{localStorage.setItem(e,JSON.stringify(s))}catch{}}let u=document.createElement(`style`);u.textContent=`
    #rm-tuner-pill {
      position: fixed; right: 12px; bottom: 12px; z-index: 10000;
      padding: 8px 12px; border-radius: 999px; border: 1px solid #d4a23e;
      background: rgba(14, 18, 34, 0.92); color: #ffd166; font: 700 12px/1 system-ui, sans-serif;
      cursor: pointer; box-shadow: 0 6px 20px rgba(0,0,0,0.45);
    }
    #rm-tuner {
      position: fixed; right: 12px; top: 12px; bottom: 12px; width: 296px; z-index: 9999;
      background: rgba(13, 17, 30, 0.95); color: #eef2ff; border: 1px solid rgba(212,162,62,0.5);
      border-radius: 16px; padding: 12px; overflow-y: auto;
      font: 600 12px/1.35 system-ui, -apple-system, sans-serif;
      box-shadow: 0 18px 42px rgba(0,0,0,0.6); backdrop-filter: blur(10px);
    }
    #rm-tuner.is-hidden { display: none; }
    #rm-tuner h3 { margin: 0 0 8px; font-size: 13px; color: #ffd166; display: flex; justify-content: space-between; align-items: center; }
    .rmt-sec { margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.08); }
    .rmt-lbl { font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: #94a3b8; margin-bottom: 5px; }
    .rmt-row { display: flex; gap: 5px; flex-wrap: wrap; }
    .rmt-btn {
      flex: 1; min-width: 72px; padding: 6px 8px; border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.06);
      color: #f8fafc; font: 700 11px/1.2 system-ui, sans-serif; cursor: pointer;
    }
    .rmt-btn.is-active { border-color: #ffd166; background: rgba(255,209,102,0.2); color: #ffd166; }
    .rmt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .rmt-color { display: flex; align-items: center; justify-content: space-between; gap: 4px; background: rgba(255,255,255,0.04); padding: 4px 6px; border-radius: 6px; font-size: 11px; }
    .rmt-color input { width: 26px; height: 20px; border: 0; background: none; padding: 0; cursor: pointer; }
    .rmt-slider { display: grid; grid-template-columns: 1fr auto; gap: 2px 6px; margin-bottom: 5px; font-size: 11px; }
    .rmt-slider input { grid-column: 1 / -1; width: 100%; accent-color: #ffd166; }
    .rmt-slider b { color: #ffd166; font-variant-numeric: tabular-nums; }
  `,document.head.appendChild(u);let d=document.createElement(`button`);d.id=`rm-tuner-pill`,d.type=`button`,d.textContent=`🎨 Tuner`,d.style.display=`none`;let f=document.createElement(`aside`);f.id=`rm-tuner`,f.innerHTML=`
    <h3>
      <span>🎨 Live Design Tuner</span>
      <button id="rmt-hide" class="rmt-btn" style="flex:0;min-width:auto;padding:4px 8px;">Hide</button>
    </h3>
    <div class="rmt-sec">
      <div class="rmt-lbl">Style Presets</div>
      <div id="rmt-presets" class="rmt-row"></div>
    </div>
    <div class="rmt-sec">
      <div class="rmt-lbl">Preview World</div>
      <select id="rmt-pack" style="width:100%;padding:6px;border-radius:8px;background:#1e293b;color:#fff;border:1px solid rgba(255,255,255,0.2);">
        <option value="crystals">1. Кристаллы (crystals)</option>
        <option value="fruits">2. Фрукты (fruits)</option>
        <option value="potions">3. Сферы (potions)</option>
        <option value="animals">4. Животные (animals)</option>
        <option value="mecha">5. Меха (mecha)</option>
        <option value="heroines">6. Персонажи (heroines)</option>
      </select>
    </div>
    <div class="rmt-sec">
      <div class="rmt-lbl">Colors</div>
      <div id="rmt-colors" class="rmt-grid"></div>
    </div>
    <div class="rmt-sec">
      <div class="rmt-lbl">Layout & Depth</div>
      <div id="rmt-sliders"></div>
    </div>
    <div class="rmt-sec">
      <div class="rmt-lbl">Test Logo PNG</div>
      <div class="rmt-row">
        <input id="rmt-logo-file" type="file" accept="image/*" style="width:100%;font-size:11px;" />
        <button id="rmt-logo-clear" class="rmt-btn" type="button">Restore Default Logo</button>
      </div>
    </div>
    <div class="rmt-row">
      <button id="rmt-copy" class="rmt-btn" type="button">📋 Copy JSON</button>
      <button id="rmt-reset" class="rmt-btn" type="button">↺ Reset</button>
    </div>
  `,document.body.appendChild(f),document.body.appendChild(d);let p=f.querySelector(`#rmt-presets`),m=f.querySelector(`#rmt-colors`),h=f.querySelector(`#rmt-sliders`),g=f.querySelector(`#rmt-pack`);g.value=o.dataset.pack||`crystals`;function _(){p.querySelectorAll(`.rmt-btn`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.preset===s.preset)}),m.querySelectorAll(`input[type="color"]`).forEach(e=>{let t=e.dataset.var;s.colors[t]&&(e.value=s.colors[t])}),h.querySelectorAll(`input[type="range"]`).forEach(e=>{let t=e.dataset.key,n=s.nums[t];if(n!==void 0){e.value=String(n);let t=e.previousElementSibling;t&&(t.textContent=`${n}${e.dataset.unit||``}`)}})}for(let[e,n]of Object.entries(t)){let t=document.createElement(`button`);t.type=`button`,t.className=`rmt-btn`,t.dataset.preset=e,t.textContent=n.label,t.addEventListener(`click`,()=>{s={preset:n.preset,colors:{...n.colors},nums:{...n.nums}},l(),_()}),p.appendChild(t)}for(let[e,r]of n){let n=document.createElement(`label`);n.className=`rmt-color`;let i=t[s.preset||`ivory`]?.colors[e]||`#ffffff`;n.innerHTML=`<span>${r}</span><input type="color" data-var="${e}" value="${s.colors[e]||i}" />`,n.querySelector(`input`).addEventListener(`input`,t=>{s.colors[e]=t.target.value,l()}),m.appendChild(n)}for(let[e,n,i,a,o,c]of r){let r=t.ivory.nums[e],u=s.nums[e]===void 0?r:s.nums[e],d=document.createElement(`label`);d.className=`rmt-slider`,d.innerHTML=`<span>${n}</span><b>${u}${c}</b><input type="range" data-key="${e}" data-unit="${c}" min="${i}" max="${a}" step="${o}" value="${u}" />`;let f=d.querySelector(`input`),p=d.querySelector(`b`);f.addEventListener(`input`,()=>{let t=Number(f.value);s.nums[e]=t,p.textContent=`${t}${c}`,l()}),h.appendChild(d)}g.addEventListener(`change`,()=>{a?.(g.value)});let v=o.querySelector(`.home-brand`),y=v?.querySelector(`.home-logo-img, h1`);f.querySelector(`#rmt-logo-file`).addEventListener(`change`,e=>{let t=e.target.files?.[0];if(!t||!v||!y)return;let n=URL.createObjectURL(t);c||(c=document.createElement(`img`),c.style.cssText=`max-width: 240px; max-height: 112px; object-fit: contain; display: block; margin: 0 auto; transform: scale(var(--home-logo-scale, 1));`,v.insertBefore(c,y)),c.src=n,y.style.display=`none`}),f.querySelector(`#rmt-logo-clear`).addEventListener(`click`,()=>{c&&=(c.remove(),null),y&&(y.style.display=``)}),f.querySelector(`#rmt-copy`).addEventListener(`click`,async()=>{let e=JSON.stringify({pack:o.dataset.pack,...s},null,2);try{await navigator.clipboard.writeText(e);let t=f.querySelector(`#rmt-copy`);t.textContent=`✓ Copied!`,setTimeout(()=>{t.textContent=`📋 Copy JSON`},1500)}catch{console.log(e)}}),f.querySelector(`#rmt-reset`).addEventListener(`click`,()=>{s={preset:``,colors:{},nums:{}},localStorage.removeItem(e),l(),_()}),f.querySelector(`#rmt-hide`).addEventListener(`click`,()=>{f.classList.add(`is-hidden`),d.style.display=``}),d.addEventListener(`click`,()=>{f.classList.remove(`is-hidden`),d.style.display=`none`}),l(),_()}export{a as initDesignTuner};