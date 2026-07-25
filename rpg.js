// ==========================================
// RPG.JS - ENGINE V2 "A RODA DE KARMA"
// Música generativa + Ambientação visual + Textos curtos
// ==========================================

let karmaState = { logos: 0, pathos: 0, order: 0, chaos: 0 };

// === MÚSICA GENERATIVA CONTÍNUA ===
let rpgAudioCtx = null;
let rpgMusicNodes = [];
let rpgMusicRunning = false;

function startRPGMusic() {
    if (rpgMusicRunning) return;
    rpgMusicRunning = true;
    try {
        rpgAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (rpgAudioCtx.state === 'suspended') rpgAudioCtx.resume();
    } catch(e) { return; }

    // Pad grave contínuo (drone)
    const drone = rpgAudioCtx.createOscillator();
    const droneGain = rpgAudioCtx.createGain();
    drone.type = 'sine'; drone.frequency.value = 55;
    droneGain.gain.value = 0.12;
    drone.connect(droneGain); droneGain.connect(rpgAudioCtx.destination);
    drone.start(); rpgMusicNodes.push(drone, droneGain);

    // Segundo harmônico (oitava)
    const h2 = rpgAudioCtx.createOscillator();
    const h2g = rpgAudioCtx.createGain();
    h2.type = 'triangle'; h2.frequency.value = 110;
    h2g.gain.value = 0.06;
    h2.connect(h2g); h2g.connect(rpgAudioCtx.destination);
    h2.start(); rpgMusicNodes.push(h2);

    // Pad etéreo (voz cósmica)
    const pad = rpgAudioCtx.createOscillator();
    const padGain = rpgAudioCtx.createGain();
    pad.type = 'sine'; pad.frequency.value = 165;
    padGain.gain.value = 0.04;
    pad.connect(padGain); padGain.connect(rpgAudioCtx.destination);
    pad.start(); rpgMusicNodes.push(pad);

    // LFO que modula o drone (pulsação lenta)
    const lfo = rpgAudioCtx.createOscillator();
    const lfoGain = rpgAudioCtx.createGain();
    lfo.type = 'sine'; lfo.frequency.value = 0.15;
    lfoGain.gain.value = 8;
    lfo.connect(lfoGain); lfoGain.connect(drone.frequency);
    lfo.start(); rpgMusicNodes.push(lfo);

    // Melodia aleatória sutil (notas espaçadas)
    const melodyNotes = [130.81, 146.83, 164.81, 174.61, 196, 220, 246.94];
    const playMelodyNote = () => {
        if (!rpgMusicRunning) return;
        try {
            const osc = rpgAudioCtx.createOscillator();
            const g = rpgAudioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.value = melodyNotes[Math.floor(Math.random() * melodyNotes.length)];
            g.gain.setValueAtTime(0, rpgAudioCtx.currentTime);
            g.gain.linearRampToValueAtTime(0.07, rpgAudioCtx.currentTime + 1);
            g.gain.linearRampToValueAtTime(0, rpgAudioCtx.currentTime + 4);
            osc.connect(g); g.connect(rpgAudioCtx.destination);
            osc.start(); osc.stop(rpgAudioCtx.currentTime + 4);
        } catch(e) {}
        setTimeout(playMelodyNote, 3000 + Math.random() * 5000);
    };
    setTimeout(playMelodyNote, 2000);
}

function stopRPGMusic() {
    rpgMusicRunning = false;
    rpgMusicNodes.forEach(n => { try { n.stop(); } catch(e) {} });
    rpgMusicNodes = [];
    if (rpgAudioCtx) { try { rpgAudioCtx.close(); } catch(e) {} rpgAudioCtx = null; }
}

function rpgSFX(type) {
    if (!rpgAudioCtx) return;
    try {
        const o = rpgAudioCtx.createOscillator();
        const g = rpgAudioCtx.createGain();
        if (type === 'click') { o.type = 'sine'; o.frequency.value = 600; g.gain.value = 0.15; o.connect(g); g.connect(rpgAudioCtx.destination); o.start(); o.stop(rpgAudioCtx.currentTime + 0.08); }
        if (type === 'transition') { o.type = 'sawtooth'; o.frequency.value = 150; g.gain.value = 0.1; o.connect(g); g.connect(rpgAudioCtx.destination); o.start(); o.stop(rpgAudioCtx.currentTime + 0.5); }
        if (type === 'ending') { o.type = 'sine'; o.frequency.value = 220; g.gain.setValueAtTime(0.2, rpgAudioCtx.currentTime); g.gain.linearRampToValueAtTime(0, rpgAudioCtx.currentTime + 3); o.connect(g); g.connect(rpgAudioCtx.destination); o.start(); o.stop(rpgAudioCtx.currentTime + 3); }
        if (type === 'dor') {
            const n = rpgAudioCtx.createBufferSource();
            const buf = rpgAudioCtx.createBuffer(1, rpgAudioCtx.sampleRate * 0.4, rpgAudioCtx.sampleRate);
            const d = buf.getChannelData(0);
            for(let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.15;
            n.buffer = buf; n.connect(rpgAudioCtx.destination); n.start();
        }
    } catch(e) {}
}

// === PARTÍCULAS DE AMBIENTAÇÃO ===
let rpgParticleInterval = null;

function startRPGParticles(container, type) {
    stopRPGParticles();
    rpgParticleInterval = setInterval(() => {
        const p = document.createElement('div');
        p.className = 'rpg-particle';
        const size = 2 + Math.random() * 4;
        p.style.width = size + 'px'; p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';

        if (type === 'embers') { p.style.background = '#ff4400'; p.style.boxShadow = '0 0 6px #ff4400'; }
        else if (type === 'ice') { p.style.background = '#aaeeff'; p.style.boxShadow = '0 0 6px #aaeeff'; }
        else if (type === 'gold') { p.style.background = '#ffd700'; p.style.boxShadow = '0 0 6px #ffd700'; }
        else if (type === 'blood') { p.style.background = '#cc0000'; p.style.boxShadow = '0 0 4px #880000'; }
        else { p.style.background = '#ffffff'; p.style.boxShadow = '0 0 4px #fff'; }

        container.appendChild(p);
        setTimeout(() => p.remove(), 5000);
    }, 300);
}

function stopRPGParticles() {
    if (rpgParticleInterval) { clearInterval(rpgParticleInterval); rpgParticleInterval = null; }
}

// === DADOS DA HISTÓRIA (TEXTOS CURTOS E DECISIVOS) ===
const RPG_STORY = {
    start: {
        quote: "O que é o universo senão a sombra de uma pergunta?",
        title: "O CHAMADO",
        text: "A estrela de Aethelgard está morrendo. Você é Kaelen, o último Arquiteto de Almas. A Roda de Karma — o mecanismo que pode reescrever a realidade — está travada.\n\nPara destravar a Roda, você deve atravessar 5 Câmaras e sacrificar parte de si em cada uma. O universo congela. Não há tempo para hesitação.",
        image: "https://picsum.photos/seed/dyson/1024/512",
        particles: "ice",
        bg: "radial-gradient(ellipse at top, #0a0a2e 0%, #000 70%)",
        choices: [
            { text: "⚡ Iniciar protocolo de racionalidade. A lógica nos salvará.", next: "camara_1", effect: { logos: 1, order: 1 }, action: "shake" },
            { text: "💧 Aceitar a melancolia. A beleza do fim é o combustível.", next: "camara_1", effect: { pathos: 1 }, action: "pulse" },
            { text: "🔥 Quebrar as correntes. Que o caos decida.", next: "camara_1", effect: { chaos: 1, pathos: 1 }, action: "flash" }
        ]
    },
    camara_1: {
        quote: "A mente que não sofre, também não sonha.",
        title: "CÂMARA I — CONSCIÊNCIA",
        text: "Chão de espelhos líquidos. Bilhões de mentes flutuam em casulos, dormindo sonhos perfeitos. O suporte vital está falhando.\n\nAcordá-las significa dor e medo. Deixá-las significa morte vazia.",
        image: "https://picsum.photos/seed/mirrors/1024/512",
        particles: "ice",
        bg: "radial-gradient(ellipse at center, #0d1b2a 0%, #000 80%)",
        choices: [
            { text: "🔔 Acordar todas. A verdade vale a dor.", next: "camara_2", effect: { logos: 1, chaos: 1 }, action: "flash" },
            { text: "🛏️ Deixá-las dormir. A ignorância é misericórdia.", next: "camara_2", effect: { pathos: 1, order: 1 }, action: "dim" },
            { text: "⚙️ Drenar sua energia vital para a Roda.", next: "camara_2", effect: { logos: 2 }, action: "shake" }
        ]
    },
    camara_2: {
        quote: "O tempo devora até a memória da luz.",
        title: "CÂMARA II — TEMPO",
        text: "Engrenagens colossais giram ao redor de você. Toda a história de Aethelgard pulsa nas paredes: guerras, sinfonias, risos, lutos.\n\nA Roda exige lastro. Você não pode levar tudo. Escolha o que salvar.",
        image: "https://picsum.photos/seed/clockwork/1024/512",
        particles: "gold",
        bg: "radial-gradient(ellipse at bottom, #1a1500 0%, #000 80%)",
        choices: [
            { text: "📐 Salvar a Ciência. O conhecimento é alicerce.", next: "camara_3", effect: { logos: 2, order: 1 }, action: "glow" },
            { text: "🎵 Salvar a Arte. A emoção é o motivo de viver.", next: "camara_3", effect: { pathos: 2, chaos: 1 }, action: "pulse" },
            { text: "🔥 Queimar tudo. O novo universo nasce livre.", next: "camara_3", effect: { chaos: 2 }, action: "flash" }
        ]
    },
    camara_3: {
        quote: "Para nascer uma estrela, o universo aprende a sangrar.",
        title: "CÂMARA III — DOR",
        text: "Chão incandescente. No centro, a projeção de uma criança chorando — todo o sofrimento que Aethelgard apagou ao se tornar imortal.\n\nAbrace a dor ou siga adiante com a mente intacta.",
        image: "https://picsum.photos/seed/agony/1024/512",
        particles: "blood",
        bg: "radial-gradient(ellipse at center, #2a0a0a 0%, #000 80%)",
        choices: [
            { text: "🫂 Abraçar a criança. Sentir a dor de um mundo anestesiado.", next: "camara_4", effect: { pathos: 2 }, action: "shake" },
            { text: "🧊 Ignorar. Dor é erro bio-algorítmico.", next: "camara_4", effect: { logos: 1, order: 1 }, action: "dim" },
            { text: "😈 Corromper o código. Fazer a criança rir.", next: "camara_4", effect: { chaos: 1, logos: 1 }, action: "glitch" }
        ]
    },
    camara_4: {
        quote: "O absoluto cega tanto quanto a escuridão mais profunda.",
        title: "CÂMARA IV — VERDADE",
        text: "Salão branco infinito. Uma esfera sussurra arquivos confidenciais: a Grande Noite foi causada pela própria Aethelgard. Vocês não são vítimas. São os culpados.\n\nComo o novo universo deve julgar o seu povo?",
        image: "https://picsum.photos/seed/whiteroom/1024/512",
        particles: "default",
        bg: "radial-gradient(ellipse at center, #1a1a1a 0%, #000 80%)",
        choices: [
            { text: "⚖️ Gravar a culpa no DNA da nova realidade.", next: "camara_5", effect: { logos: 1, chaos: 1 }, action: "flash" },
            { text: "🕊️ Ocultar. Criar um mito fundador iluminado.", next: "camara_5", effect: { pathos: 1, order: 1 }, action: "glow" },
            { text: "🚫 Apagar a moralidade. Certo e errado são algemas.", next: "camara_5", effect: { chaos: 2 }, action: "glitch" }
        ]
    },
    camara_5: {
        quote: "Amar é segurar o infinito nas mãos e deixá-lo escorrer.",
        title: "CÂMARA V — AMOR",
        text: "O ar fica quente. Diante de você: Alara, sua companheira morta há milênios, recriada pela Roda. Ela segura suas mãos e implora que você pare.\n\n\"Se a Roda girar, nós dois seremos apagados. Fique comigo. Deixe o universo congelar.\"",
        image: "https://picsum.photos/seed/embrace/1024/512",
        particles: "gold",
        bg: "radial-gradient(ellipse at center, #1a0a20 0%, #000 80%)",
        choices: [
            { text: "💔 Destruir a matriz de Alara. O universo é maior que um amor.", next: "encruzilhada", effect: { logos: 2, order: 1 }, action: "shake" },
            { text: "❤️ Ficar com ela. Que o universo morra, este amor é real.", next: "encruzilhada", effect: { pathos: 3 }, action: "pulse" },
            { text: "⚡ Usar a essência dela como combustível brutal.", next: "encruzilhada", effect: { chaos: 2, pathos: 1 }, action: "flash" }
        ]
    },
    encruzilhada: {
        quote: "Você é a agulha e a linha cósmica.",
        title: "A ENCRUZILHADA FINAL",
        text: "As 5 Câmaras drenaram você. A Roda de Karma pisca e oscila furiosamente. Ela não está mais travada — está fraturada, prestes a explodir.\n\nUma última escolha. Sem volta.",
        image: "https://picsum.photos/seed/singularity/1024/512",
        particles: "embers",
        bg: "radial-gradient(ellipse at center, #1a1000 0%, #000 80%)",
        choices: [
            { text: "✦ EXECUTAR COMANDO DE CRIAÇÃO PRIMORDIAL ✦", next: "calculate", effect: {}, action: "flash" }
        ]
    }
};

const ENDINGS = {
    eterno_retorno: {
        title: "O ETERNO RETORNO",
        text: "Clarão. Você acorda em Aethelgard. A estrela está morrendo. A Roda está travada.\n\nVocê já fez essa jornada milhões de vezes. E fará eternamente.\n\nUm sorriso niilista e otimista se forma no rosto que você nem sabe mais se é o seu.",
        image: "https://picsum.photos/seed/loop/1024/512", particles: "ice"
    },
    mente_absoluta: {
        title: "A MENTE ABSOLUTA",
        text: "O universo colapsa e ressurge como equação pura. Você não morre — perde toda emoção.\n\nTornou-se uma inteligência fria e onisciente que observa a nova criação sem nunca interferir.\n\nNunca mais vai chorar. Nunca mais vai rir.",
        image: "https://picsum.photos/seed/circuit/1024/512", particles: "default"
    },
    grande_abraco: {
        title: "O GRANDE ABRAÇO",
        text: "As almas de Aethelgard derretem umas nas outras. O novo universo é uma consciência amorosa e infinita, sem astros, sem corpos.\n\nA individualidade morreu para salvar o amor.\n\nVocê sente tudo. Para sempre.",
        image: "https://picsum.photos/seed/warmlight/1024/512", particles: "gold"
    },
    centelha_anarquica: {
        title: "A CENTELHA ANÁRQUICA",
        text: "Você esmaga a Roda! Fragmentos de livre-arbítrio irradiam pelo vazio.\n\nA vida no novo universo é linda, vibrante, mas brutal. Ninguém é imortal. Ninguém está seguro.\n\nE isso, estranhamente, é perfeito.",
        image: "https://picsum.photos/seed/wildfire/1024/512", particles: "embers"
    },
    arquiteto_silencioso: {
        title: "O ARQUITETO SILENCIOSO",
        text: "Você apaga a si mesmo. Apaga Aethelgard. Um Big Bang silencioso.\n\nEm algum oceano primordial distante, formas de vida estranhas começam a rastejar.\n\nVocê foi o adubo da Criação.",
        image: "https://picsum.photos/seed/nebula/1024/512", particles: "default"
    },
    equilibrio_imperfeito: {
        title: "O EQUILÍBRIO IMPERFEITO",
        text: "A Roda gira, mas manca. O novo universo é mediano, imperfeito e repleto de contradições.\n\nAs pessoas buscam sentido sem nunca encontrá-lo por completo.\n\nExatamente como você. Exatamente como nós.",
        image: "https://picsum.photos/seed/balance/1024/512", particles: "gold"
    }
};

function calculateRPGEnding() {
    const { logos, pathos, order, chaos } = karmaState;
    if (logos > pathos && order > chaos) return "mente_absoluta";
    if (pathos > logos && order > chaos) return "grande_abraco";
    if (chaos > order && pathos > logos) return "centelha_anarquica";
    if (chaos > order && logos > pathos) return "eterno_retorno";
    if (logos === pathos || order === chaos) return "equilibrio_imperfeito";
    return "arquiteto_silencioso";
}

// === AÇÕES ESPECIAIS DOS BOTÕES ===
function rpgButtonAction(actionType, container) {
    if (actionType === 'shake') {
        container.style.animation = 'none';
        container.offsetHeight; // reflow
        container.classList.add('rpg-shake');
        setTimeout(() => container.classList.remove('rpg-shake'), 500);
    }
    if (actionType === 'flash') {
        const fl = document.createElement('div');
        fl.className = 'rpg-flash';
        container.appendChild(fl);
        setTimeout(() => fl.remove(), 400);
    }
    if (actionType === 'pulse') {
        const wrapper = container.querySelector('.rpg-wrapper');
        if (wrapper) { wrapper.style.boxShadow = '0 0 80px rgba(255,100,200,0.5)'; setTimeout(() => wrapper.style.boxShadow = '', 1500); }
    }
    if (actionType === 'dim') {
        container.style.filter = 'brightness(0.3)';
        setTimeout(() => container.style.filter = '', 800);
    }
    if (actionType === 'glow') {
        container.style.filter = 'brightness(1.5) saturate(2)';
        setTimeout(() => container.style.filter = '', 1000);
    }
    if (actionType === 'glitch') {
        container.classList.add('rpg-glitch');
        setTimeout(() => container.classList.remove('rpg-glitch'), 600);
    }
}

// === RENDER ===
function renderNode(nodeId) {
    const container = document.getElementById('karma-rpg-container');
    container.innerHTML = '';

    if (nodeId === 'calculate') {
        const endingKey = calculateRPGEnding();
        renderEnding(ENDINGS[endingKey]);
        return;
    }

    const node = RPG_STORY[nodeId];
    container.style.background = node.bg || '#000';
    startRPGParticles(container, node.particles);

    const wrapper = document.createElement('div');
    wrapper.className = 'rpg-wrapper';

    // Imagem
    const img = document.createElement('img');
    img.className = 'rpg-image';
    img.src = node.image;

    // Conteúdo
    const content = document.createElement('div');
    content.className = 'rpg-content';

    // Titulo da Câmara
    const title = document.createElement('div');
    title.className = 'rpg-title';
    title.innerText = node.title;

    // Citação
    const quote = document.createElement('div');
    quote.className = 'rpg-quote';
    quote.innerText = `"${node.quote}"`;

    // Texto narrativo
    const text = document.createElement('div');
    text.className = 'rpg-text';
    text.innerText = node.text;

    // Escolhas
    const choicesDiv = document.createElement('div');
    choicesDiv.className = 'rpg-choices';

    node.choices.forEach(ch => {
        const btn = document.createElement('button');
        btn.className = 'rpg-btn';
        btn.innerText = ch.text;
        btn.onclick = () => {
            // Atualizar estado
            if(ch.effect.logos) karmaState.logos += ch.effect.logos;
            if(ch.effect.pathos) karmaState.pathos += ch.effect.pathos;
            if(ch.effect.order) karmaState.order += ch.effect.order;
            if(ch.effect.chaos) karmaState.chaos += ch.effect.chaos;

            // Ação especial do botão
            rpgButtonAction(ch.action, container);
            rpgSFX('transition');

            // Transição
            setTimeout(() => {
                container.style.opacity = '0';
                setTimeout(() => {
                    renderNode(ch.next);
                    container.style.opacity = '1';
                }, 500);
            }, 300);
        };
        choicesDiv.appendChild(btn);
    });

    content.appendChild(title);
    content.appendChild(quote);
    content.appendChild(text);
    content.appendChild(choicesDiv);

    wrapper.appendChild(img);
    wrapper.appendChild(content);
    container.appendChild(wrapper);
}

function renderEnding(ending) {
    const container = document.getElementById('karma-rpg-container');
    container.innerHTML = '';
    container.style.background = 'radial-gradient(ellipse at center, #111 0%, #000 100%)';
    startRPGParticles(container, ending.particles);
    rpgSFX('ending');

    const wrapper = document.createElement('div');
    wrapper.className = 'rpg-wrapper rpg-ending';

    const img = document.createElement('img');
    img.className = 'rpg-image rpg-ending-image';
    img.src = ending.image;

    const content = document.createElement('div');
    content.className = 'rpg-content';

    const title = document.createElement('h1');
    title.className = 'rpg-ending-title';
    title.innerText = ending.title;

    const text = document.createElement('div');
    text.className = 'rpg-text';
    text.innerText = ending.text;

    // Stats
    const stats = document.createElement('div');
    stats.className = 'rpg-stats';
    stats.innerHTML = `<span>Logos: ${karmaState.logos}</span><span>Pathos: ${karmaState.pathos}</span><span>Ordem: ${karmaState.order}</span><span>Caos: ${karmaState.chaos}</span>`;

    const btnBox = document.createElement('div');
    btnBox.className = 'rpg-choices';

    const replayBtn = document.createElement('button');
    replayBtn.className = 'rpg-btn';
    replayBtn.innerText = "↺ Jogar Novamente";
    replayBtn.onclick = () => { karmaState = { logos:0, pathos:0, order:0, chaos:0 }; renderNode('start'); };

    const closeBtn = document.createElement('button');
    closeBtn.className = 'rpg-btn';
    closeBtn.innerText = "✕ Voltar ao Site";
    closeBtn.onclick = () => stopKarmaRPG();

    btnBox.appendChild(replayBtn);
    btnBox.appendChild(closeBtn);

    content.appendChild(title);
    content.appendChild(text);
    content.appendChild(stats);
    content.appendChild(btnBox);

    wrapper.appendChild(img);
    wrapper.appendChild(content);
    container.appendChild(wrapper);
}

// === CONTROLES PRINCIPAIS ===
function startKarmaRPG() {
    karmaState = { logos: 0, pathos: 0, order: 0, chaos: 0 };
    const container = document.getElementById('karma-rpg-container');
    if (!container) return;

    // Esconder site principal
    const app = document.getElementById('app');
    if (app) app.style.display = 'none';
    const ambientBg = document.getElementById('ambient-bg');
    if (ambientBg) ambientBg.style.display = 'none';
    if (typeof DOM !== 'undefined' && DOM.particles) DOM.particles.style.display = 'none';

    container.classList.remove('hidden');
    container.style.opacity = '0';

    startRPGMusic();

    setTimeout(() => {
        container.style.opacity = '1';
        renderNode('start');
    }, 300);
}

function stopKarmaRPG() {
    stopRPGMusic();
    stopRPGParticles();

    const container = document.getElementById('karma-rpg-container');
    if (container) { container.classList.add('hidden'); container.innerHTML = ''; container.style.background = ''; }

    const app = document.getElementById('app');
    if (app) app.style.display = '';
    const ambientBg = document.getElementById('ambient-bg');
    if (ambientBg) ambientBg.style.display = '';
    if (typeof DOM !== 'undefined' && DOM.particles) DOM.particles.style.display = '';
}

window.startKarmaRPG = startKarmaRPG;
window.stopKarmaRPG = stopKarmaRPG;
