// ==========================================
// ENGINE.JS - SISTEMA CENTRAL (ESTADO, AUDIO, FÍSICA)
// ==========================================

const DOM = {
    grid: document.getElementById('button-grid'),
    modal: document.getElementById('modal'), mTitle: document.getElementById('modal-title'),
    mText: document.getElementById('modal-text'), mInputArea: document.getElementById('modal-prompt-area'),
    mInput: document.getElementById('modal-input'), mClose: document.getElementById('close-modal'),
    clickCount: document.getElementById('click-count'), lastAction: document.getElementById('last-action'),
    particles: document.getElementById('particle-container'), bsod: document.getElementById('bsod'),
    fakeLoading: document.getElementById('fake-loading'), assistant: document.getElementById('virtual-assistant')
};

// --- STATE MANAGEMENT (BLINDADO) ---
const State = {
    clicks: 0, chaosMode: false,
    init() { try { this.clicks = parseInt(localStorage.getItem('bored_clicks') || '0'); } catch(e) { this.clicks = 0; } if(DOM.clickCount) DOM.clickCount.textContent = this.clicks; },
    updateClicks() {
        this.clicks++; if(DOM.clickCount) DOM.clickCount.textContent = this.clicks;
        try { localStorage.setItem('bored_clicks', this.clicks); } catch(e){}
        if(this.clicks > 0 && this.clicks % 200 === 0) showModal("Vício Detectado", `Você já clicou ${this.clicks} vezes. Busque ajuda.`);
    },
    setAction(n) { if(DOM.lastAction) DOM.lastAction.textContent = n; },
    reset() { this.clicks = 0; try { localStorage.setItem('bored_clicks', 0); } catch(e){} if(DOM.clickCount) DOM.clickCount.textContent = 0; }
};
State.init();

// --- UTILS ---
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomColor = () => `hsl(${randomInt(0, 360)}, 100%, 50%)`;
const debounce = (f, w) => { let t; return function(...a) { if(!t) { f.apply(this, a); t = setTimeout(() => t = null, w); } }; };

let modalCallback = null;
const showModal = (title, text, useInput = false, cb = null) => {
    if(!DOM.modal) return;
    DOM.mTitle.textContent = title; DOM.mText.innerHTML = text;
    DOM.mInputArea.classList.toggle('hidden', !useInput);
    if(useInput) DOM.mInput.value = '';
    DOM.modal.classList.remove('hidden'); modalCallback = cb;
};
if(DOM.mClose) DOM.mClose.addEventListener('click', () => { DOM.modal.classList.add('hidden'); if(modalCallback) modalCallback(DOM.mInput.value); modalCallback = null; });

// --- AUDIO ENGINE ---
const Audio = new (window.AudioContext || window.webkitAudioContext)();
const playSynth = (freq, type, duration, vol = 0.1) => {
    if(Audio.state === 'suspended') Audio.resume();
    try {
        const osc = Audio.createOscillator(); const gain = Audio.createGain();
        osc.type = type; osc.frequency.setValueAtTime(freq, Audio.currentTime);
        osc.connect(gain); gain.connect(Audio.destination); osc.start();
        gain.gain.setValueAtTime(vol, Audio.currentTime); gain.gain.exponentialRampToValueAtTime(0.0001, Audio.currentTime + duration);
        osc.stop(Audio.currentTime + duration);
    } catch(e) {} 
};
const playNoise = (dur, vol = 0.1) => {
    if(Audio.state === 'suspended') Audio.resume();
    try {
        const bs = Audio.sampleRate * dur; const buf = Audio.createBuffer(1, bs, Audio.sampleRate);
        const out = buf.getChannelData(0); for(let i=0; i<bs; i++) out[i] = Math.random() * 2 - 1;
        const src = Audio.createBufferSource(); src.buffer = buf;
        const gain = Audio.createGain(); gain.gain.setValueAtTime(vol, Audio.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, Audio.currentTime + dur);
        src.connect(gain); gain.connect(Audio.destination); src.start();
    } catch(e) {}
};

// --- PHYSICS ENGINE ---
let physicsElements = []; let physicsLoopRunning = false;
const physicsLoop = () => {
    if(!physicsLoopRunning || physicsElements.length===0) { physicsLoopRunning=false; return; }
    physicsElements.forEach(p => {
        p.vy += p.gravity; p.x += p.vx; p.y += p.vy;
        if(p.y > window.innerHeight - 50 && p.bounce > 0) { p.y = window.innerHeight - 50; p.vy *= -p.bounce; }
        p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.x}deg)`;
        if(p.life) { p.life--; if(p.life <= 0) p.el.style.opacity = '0'; }
    });
    requestAnimationFrame(physicsLoop);
};

const createRipple = (e, btn) => {
    const r = document.createElement('div'); r.className = 'ripple';
    const rect = btn.getBoundingClientRect(); r.style.width = r.style.height = `${Math.max(rect.width, rect.height)}px`;
    r.style.left = `${e.clientX - rect.left - rect.width/2}px`; r.style.top = `${e.clientY - rect.top - rect.height/2}px`;
    btn.appendChild(r); setTimeout(() => r.remove(), 600);
};

let mechKeyboard = false;
document.addEventListener('click', () => {
    if(mechKeyboard) { playNoise(0.05, 0.3); playSynth(1500, 'square', 0.02, 0.1); }
});

// --- RANDOM TOOLTIPS / DICAS ---
const randomTips = [
    "Dica: A grama é mais verde no Windows XP.",
    "Lembrete: Você poderia estar estudando.",
    "O tédio é o primeiro passo para a loucura.",
    "Já experimentou clicar no botão vermelho?",
    "Não olhe para trás, eles estão te observando.",
    "O Modo Avô diminui as chances de ataque cardíaco.",
    "Dica: Beba água.",
    "Erro 404: Produtividade não encontrada."
];
setInterval(() => {
    if(DOM.assistant && !State.chaosMode && Math.random() > 0.6) {
        document.querySelector('.speech-bubble').textContent = randomTips[randomInt(0, randomTips.length-1)];
        DOM.assistant.classList.remove('hidden');
        playSynth(700, 'sine', 0.1);
        setTimeout(() => DOM.assistant.classList.add('hidden'), 6000);
    }
}, 20000); // Tenta jogar uma dica a cada 20 segundos
