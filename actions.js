// ==========================================
// ACTIONS.JS - O ARSENAL DO CAOS
// ==========================================

const actions = [
    // 01-10: ÁUDIO & SOM
    { label: "🔊 Pato Filosófico", action: () => { playSynth(400, 'sawtooth', 0.2); setTimeout(()=>playSynth(300,'square',0.3),100); showModal("🦆 Pato Diz:", "<span style='font-size:30px; color:orange'>Quá...</span> (Por que o caminho?)"); } },
    { label: "🎻 Orquestra Desafinada", action: () => { document.body.style.transition='background 0.5s'; document.body.style.background = randomColor(); setTimeout(()=>document.body.style.background='', 1000); const root = [261, 293, 329, 349, 392][randomInt(0,4)]; playSynth(root, 'sine', 1); playSynth(root * 1.25, 'triangle', 1); playSynth(root * 1.5, 'square', 1); } },
    { label: "👾 Chiptune Clássico", action: () => { 
        document.body.style.filter='contrast(200%) hue-rotate(45deg)'; setTimeout(()=>document.body.style.filter='', 1800);
        const notes = [392, 392, 392, 311, 0, 349, 349, 349, 293]; const times = [200, 200, 200, 600, 200, 200, 200, 200, 800];
        let d = 0; notes.forEach((f, i) => { if(f>0) setTimeout(() => playSynth(f, 'square', times[i]/1000), d); d += times[i]; });
    }},
    { label: "🤖 Gargalhada Coletiva", action: () => { document.body.classList.add('shake-hard'); setTimeout(()=>document.body.classList.remove('shake-hard'), 1000); let d=0; for(let i=0; i<3; i++) { setTimeout(() => playSynth(150+(i*20), 'square', 0.1), d); d+=150; } }},
    { label: "🔇 Silêncio Constrangedor", action: () => { document.body.classList.add('blur-reality'); Audio.suspend(); setTimeout(() => { Audio.resume(); document.body.classList.remove('blur-reality'); }, 3000); }},
    { label: "🚨 Sirene de Ataque", action: () => { document.body.style.transition='none'; let i=0; const iv = setInterval(()=>{ playSynth(i%2==0?800:600, 'triangle', 0.3, 0.2); document.body.style.background=i%2==0?'red':'darkred'; i++; if(i>8) { clearInterval(iv); document.body.style.background=''; document.body.style.transition=''; } }, 300); } },
    { label: "🦟 Mosquito", action: () => { playSynth(12000, 'sine', 3, 0.05); const m = document.createElement('div'); m.textContent='🦟'; m.style.cssText='position:fixed; font-size:24px; pointer-events:none; z-index:9999; animation: float-up 3s linear infinite;'; m.style.left=randomInt(0,100)+'vw'; document.body.appendChild(m); setTimeout(()=>m.remove(), 3000); } },
    { label: "🥁 Bateria 8-bit", action: () => { let i=0; const iv = setInterval(()=>{ if(i%2==0) { playNoise(0.1, 0.5); document.body.style.transform='scale(0.98)'; } else { playSynth(200, 'square', 0.1, 0.5); document.body.style.transform='scale(1.02)'; } i++; if(i>6) { clearInterval(iv); document.body.style.transform=''; } }, 250); } },
    { label: "⌨️ Teclado Mecânico", action: () => { mechKeyboard = !mechKeyboard; showModal("Teclado Mecânico", mechKeyboard ? "ATivado! Cada clique vai fazer barulho." : "Desativado."); } },
    { label: "🔔 Alarme Falso", action: () => { setTimeout(()=> { playSynth(800, 'sine', 0.1); setTimeout(()=>playSynth(1200, 'sine', 0.1), 150); document.body.style.boxShadow='inset 0 0 50px red'; setTimeout(()=>document.body.style.boxShadow='', 500); }, randomInt(1000,3000)); } },

    // 11-20: VISUAL & PARTÍCULAS
    { label: "💥 Terremoto 2.0", action: () => { playNoise(1.5, 0.3); document.body.classList.add('shake-hard'); setTimeout(() => document.body.classList.remove('shake-hard'), 2000); }},
    { label: "🫧 Bolhas Explosivas", action: debounce(() => {
        for(let i=0; i<30; i++) {
            const b = document.createElement('div'); b.className = 'bubble';
            b.style.left = `${randomInt(0, 100)}vw`; b.style.width = b.style.height = `${randomInt(20, 80)}px`; b.style.background = `radial-gradient(circle at 30% 30%, ${randomColor()}, rgba(255,255,255,0.1) 60%, transparent)`;
            b.style.animationDuration = `${Math.random()*2+2}s`;
            b.onmouseenter = () => { playSynth(800, 'sine', 0.05); b.style.opacity='0'; setTimeout(()=>b.remove(), 300); };
            DOM.particles.appendChild(b); setTimeout(() => b.remove(), 4000);
        }
    }, 1000)},
    { label: "📷 Filtro Insta 2005", action: () => document.body.classList.toggle('insta-filter') },
    { label: "📺 Glitch Total", action: () => { playNoise(0.5, 0.2); document.body.classList.add('glitch-effect'); setTimeout(() => document.body.classList.remove('glitch-effect'), 2000); }},
    { label: "🌌 Aurora Dançante", action: () => { const bg = document.getElementById('ambient-bg'); if(bg){ bg.classList.add('aurora-fast'); bg.style.filter = `hue-rotate(${randomInt(0,360)}deg)`; setTimeout(() => { bg.classList.remove('aurora-fast'); bg.style.filter=''; }, 4000); } }},
    { label: "✨ Lens Flare Gigante", action: debounce(() => { playSynth(1000, 'sine', 1); const lf = document.createElement('div'); lf.className = 'lens-flare'; document.body.appendChild(lf); setTimeout(() => lf.remove(), 1500); }, 1000)},
    { label: "🌙 Inversão Noturna", action: () => { document.body.classList.toggle('invert-night'); } },
    { label: "🌧️ Chuva de Emojis", action: debounce(() => {
        const emjs = ['😀','😂','🥰','😎','🤔','😡','🥶','🥵','🤯','🤡','👻','👽','🤖','💩','🐵','🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐒','🐔','🐧','🐦','🐤','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🐛','🦋','🐌','🐞','🐜','🦟','🐢','🐍','🦎','🦖','🦕','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🐋','🦈','🐊','🐅','🐆','🦓','🦍','🦧','🐘','🦛','🦏','🐪','🐫','🦒','🦘','🐃','🐂','🐄','🐎','🐖','🐏','🐑','🦙','🐐','🦌','🐕','🐩','🦮','🐕‍🦺','🐈','🐈‍⬛','🐓','🦃','🦚','🦜','🦢','🦩','🕊️','🐇','🦝','🦨','🦡','🦦','🦥','🐁','🐀','🐿️','🦔','🐉','🐲','🌵','🎄','🌲','🌳','🌴','🌱','🌿','☘️','🍀','🎍','🪴','🎋','🍃','🍂','🍁','🍄','🌾','💐','🌷','🌹','🥀','🌺','🌸','🌼','🌻','🌞','🌝','🌛','🌜','🌚','🌕','🌖','🌗','🌘','🌑','🌒','🌓','🌔','🌙','🌎','🌍','🌏','🪐','💫','⭐️','🌟','✨','⚡️','☄️','💥','🔥','🌪️','🌈','☀️','🌤️','⛅️','🌥️','☁️','🌦️','🌧️','⛈️','🌩️','🌨️','❄️','☃️','⛄️','🌬️','💨','💧','💦','☔️','☂️','🌊','🍏','🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶️','🌽','🥕','🧄','🧅','🥔','🍠','🥐','🥯','🍞','🥖','🥨','🧀','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖','🌭','🍔','🍟','🍕','🥪','🥙','🧆','🌮','🌯','🥗','🥘','🥫','🍝','🍜','🍲','🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥠','🥮','🍢','🍡','🍧','🍨','🍦','🥧','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🥜','🍯','🥛','🍼','☕️','🍵','🧃','🥤','🍶','🍺','🍻','🥂','🍷','🥃','🍸','🍹','🧉','🍾','🧊','🥄','🍴','🍽️','🥣','🥡','🥢','🧂'];
        for(let i=0; i<50; i++) {
            const el = document.createElement('div'); el.textContent = emjs[randomInt(0, emjs.length-1)];
            el.className = 'absolute-phys'; el.style.fontSize = `${randomInt(20,50)}px`; document.body.appendChild(el);
            const p = { el, x: randomInt(0, window.innerWidth), y: randomInt(-200, -50), vx: randomInt(-3,3), vy: randomInt(0, 5), gravity: 0.5, bounce: 0.6, life: 100 };
            physicsElements.push(p); setTimeout(() => { el.remove(); physicsElements = physicsElements.filter(x => x!==p); }, 5000);
        }
        if(!physicsLoopRunning) { physicsLoopRunning = true; physicsLoop(); }
    }, 1000)},
    { label: "✨ Bomba de Glitter", action: debounce(() => {
        playSynth(2000, 'triangle', 0.5, 0.05);
        for(let i=0; i<80; i++) {
            const el = document.createElement('div'); el.className = 'glitter-particle absolute-phys'; el.style.background = el.style.color = randomColor(); document.body.appendChild(el);
            const a = Math.random() * Math.PI * 2; const s = Math.random() * 15 + 5;
            const p = { el, x: window.innerWidth/2, y: window.innerHeight/2, vx: Math.cos(a)*s, vy: Math.sin(a)*s, gravity: 0.2, bounce: 0.5, life: 50 };
            physicsElements.push(p); setTimeout(() => { el.remove(); physicsElements = physicsElements.filter(x => x!==p); }, 3000);
        }
        if(!physicsLoopRunning) { physicsLoopRunning = true; physicsLoop(); }
    }, 1000)},
    { label: "🍄 Efeito Droga", action: () => { document.body.classList.add('hallucination'); setTimeout(() => document.body.classList.remove('hallucination'), 5000); }},

    // 21-30: TEXTO, DADOS E NOVOS BOTÕES (CAOS)
    { label: "🕳️ Buraco Negro", action: () => { 
        playSynth(100, 'sawtooth', 3, 0.5);
        const bh = document.createElement('div');
        bh.style.cssText = 'position:fixed; top:50%; left:50%; width:10px; height:10px; background:black; border-radius:50%; z-index:10000; box-shadow: 0 0 50px 20px purple; transform:translate(-50%, -50%); transition: all 3s ease-in; pointer-events:none;';
        document.body.appendChild(bh);
        setTimeout(() => { bh.style.width = '200vw'; bh.style.height = '200vh'; }, 100);
        document.querySelectorAll('.frutiger-btn').forEach(btn => {
            btn.style.transition = 'all 2s cubic-bezier(0.5, 0, 0.5, 1)';
            btn.style.transform = 'translate(0, 0) scale(0) rotate(720deg)';
        });
        setTimeout(() => {
            bh.remove();
            document.querySelectorAll('.frutiger-btn').forEach(btn => { btn.style.transform = ''; });
        }, 4000);
    }},
    { label: "🤥 Desculpator 3000", action: () => showModal("Foi mal, mas...", generateExcuse() + "<br><br><button class='frutiger-btn' style='position:relative; background:red' onmouseover='this.style.left=Math.random()*150-75+\"px\"'>Enviar pro Chefe</button>") },
    { label: "💻 Piada de Programador", action: () => { showModal("Haha (ou não)", getJoke()); playSynth(200, 'square', 0.1); setTimeout(()=>playSynth(150, 'noise', 0.2), 300); } },
    { label: "👹 Zalgo Texto", action: () => {
        const zChars = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310'];
        const corrupt = el => { if(el.children.length===0 && el.textContent.trim().length>0) el.textContent = el.textContent.split('').map(c => c + zChars[randomInt(0,7)]).join(''); else [...el.children].forEach(corrupt); };
        corrupt(document.querySelector('main') || document.body); document.querySelectorAll('.frutiger-btn').forEach(b => b.style.borderRadius = `${randomInt(0,50)}%`);
    }},
    { label: "💀 Tela Azul (BSOD)", action: () => {
        if(!DOM.bsod) return; DOM.bsod.classList.remove('hidden'); playSynth(150, 'sawtooth', 1); let c = 5;
        const i = setInterval(() => { c--; document.getElementById('bsod-counter').textContent = `Reiniciando em ${c}s...\nDUMP: 0x${randomInt(1000,9999).toString(16).toUpperCase()}`; if(c<=0){ clearInterval(i); DOM.bsod.classList.add('hidden'); } }, 1000);
    }},
    { label: "👽 Alienígena Invade", action: () => { document.body.style.fontFamily = 'monospace'; document.querySelectorAll('.frutiger-btn').forEach(b => { if(!b.classList.contains('chaos')) b.textContent = b.textContent.replace(/[aeiou]/ig, 'glop'); }); }},
    { label: "🕵️ Mensagem Secreta", action: () => { showModal("Diga-me um segredo", "", true, (val) => { if(val) { showModal("Sua Mente", `<span style="font-family:'Comic Sans MS',cursive; color:var(--color-pink)">"${val}"</span><br>...Apagando...`); setTimeout(()=>DOM.modal.classList.add('hidden'), 2000); } }); }},
    { label: "🛸 Abdução", action: (e) => { 
        playSynth(800, 'sine', 2, 0.2);
        const target = e.target;
        if(target.classList.contains('chaos')) return;
        const ufo = document.createElement('div');
        ufo.textContent = '🛸';
        const rect = target.getBoundingClientRect();
        ufo.style.cssText = `position:fixed; font-size:50px; z-index:9999; left:${rect.left + rect.width/2 - 25}px; top:-50px; transition: top 1s, opacity 1s; filter:drop-shadow(0 20px 10px rgba(0,255,0,0.8)); pointer-events:none;`;
        document.body.appendChild(ufo);
        setTimeout(() => { ufo.style.top = (rect.top - 60) + 'px'; }, 100);
        setTimeout(() => {
            target.style.transition = 'all 1s';
            target.style.transform = 'translateY(-200px) scale(0)';
            target.style.opacity = '0';
        }, 1200);
        setTimeout(() => {
            ufo.style.top = '-100px'; ufo.style.opacity = '0';
        }, 2200);
        setTimeout(() => {
            ufo.remove();
            target.style.transition = ''; target.style.transform = ''; target.style.opacity = '1';
        }, 3500);
    }},
    { label: "🐀 Ratos na Tela", action: () => {
        playNoise(0.5, 0.2);
        const mice = [];
        for(let i=0; i<15; i++) {
            const m = document.createElement('div');
            m.textContent = '🐀';
            m.style.cssText = `position:fixed; font-size:30px; z-index:9900; left:${randomInt(0,window.innerWidth)}px; top:${randomInt(0,window.innerHeight)}px; transition: all 0.2s linear; pointer-events:none;`;
            document.body.appendChild(m); mice.push(m);
        }
        const track = (e) => {
            mice.forEach(m => {
                const mx = parseFloat(m.style.left); const my = parseFloat(m.style.top);
                const dx = e.clientX - mx; const dy = e.clientY - my;
                const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                m.style.transform = `rotate(${angle}deg)`;
                m.style.left = (mx + dx*0.1) + 'px';
                m.style.top = (my + dy*0.1) + 'px';
            });
        };
        document.addEventListener('mousemove', track);
        setTimeout(() => {
            document.removeEventListener('mousemove', track);
            mice.forEach(m => m.remove());
        }, 8000);
    }},
    { label: "🔥 Lança-chamas", action: () => {
        document.body.style.cursor = 'crosshair';
        let isFiring = false;
        const fire = (e) => {
            if(!isFiring) return;
            playNoise(0.1, 0.5);
            const f = document.createElement('div');
            f.textContent = '🔥';
            f.style.cssText = `position:fixed; font-size:40px; pointer-events:none; z-index:9999; left:${e.clientX-20}px; top:${e.clientY-20}px; animation: explode 0.5s forwards;`;
            document.body.appendChild(f);
            setTimeout(() => f.remove(), 500);
            if(e.target && e.target.classList && e.target.classList.contains('frutiger-btn')) {
                e.target.style.background = '#222';
                e.target.style.color = '#ff6600';
                e.target.style.borderColor = 'red';
            }
        };
        const startFire = () => isFiring = true;
        const stopFire = () => isFiring = false;
        document.addEventListener('mousedown', startFire);
        document.addEventListener('mouseup', stopFire);
        document.addEventListener('mousemove', fire);
        setTimeout(() => {
            document.body.style.cursor = '';
            document.removeEventListener('mousedown', startFire);
            document.removeEventListener('mouseup', stopFire);
            document.removeEventListener('mousemove', fire);
        }, 6000);
    }},

    // 31-40: COMPORTAMENTO
    { label: "🏃 Botão Fujão", init: (b) => { b.onmousemove = (e) => { if(State.chaosMode) return; const r = b.getBoundingClientRect(); if(Math.abs(e.clientX - (r.left+r.width/2))<100) { b.style.position = 'fixed'; b.style.transition='all 0.1s cubic-bezier(0.1, 2, 0.5, 1)'; b.style.left = randomInt(0, window.innerWidth-r.width)+'px'; b.style.top = randomInt(0, window.innerHeight-r.height)+'px'; } }; }, action: () => showModal("Incrível", "Você clicou num botão fugitivo!")},
    { label: "🎭 Botão Mentirosinho", action: (e) => { e.target.textContent = ["Música", "Baixar RAM", "Dinheiro", "Vírus"][randomInt(0,3)]; e.target.style.background = randomColor(); showModal("Ops", "Não era o que você pensou."); }},
    { label: "👴 Modo Avô", action: () => { document.body.classList.toggle('grandpa-mode'); if(!document.querySelector('.glasses-overlay')){ const g = document.createElement('div'); g.className='glasses-overlay'; document.body.appendChild(g); } else { document.querySelector('.glasses-overlay').remove(); } } },
    { label: "💥 Auto-destruição", action: () => { document.querySelectorAll('.frutiger-btn').forEach(b => { b.style.position = 'relative'; const i = setInterval(() => { b.style.left = `${randomInt(-10,10)}px`; }, 50); setTimeout(() => { clearInterval(i); b.style.visibility='hidden'; playNoise(0.2, 0.2); setTimeout(()=>b.style.visibility='visible', 2000); }, 5000); }); }},
    { label: "🐑 Clone", action: (e) => { if(DOM.grid && DOM.grid.children.length > 150) return; const clone = e.target.cloneNode(true); clone.textContent = `Clone #${DOM.grid.children.length}`; clone.addEventListener('click', actions.find(a => a.label === "🐑 Clone").action); DOM.grid.appendChild(clone); }},
    { label: "⏪ Inversão do Tempo", action: () => { playSynth(800, 'sine', 1); document.body.style.animationDirection = 'reverse'; document.querySelectorAll('*').forEach(el => el.style.animationDirection = 'reverse'); setTimeout(() => { document.body.style.animationDirection = ''; document.querySelectorAll('*').forEach(el => el.style.animationDirection = ''); }, 4000); }},
    { label: "🎵 Música Aleatória", action: () => { let i = 0; const iv = setInterval(() => { playSynth(randomInt(200, 800), 'sine', 0.2); i++; if(i>10) clearInterval(iv); }, 300); }},
    { label: "🌌 Gravidade Zero", action: () => { document.querySelectorAll('.frutiger-btn:not(.chaos)').forEach(el => { el.style.position = 'absolute'; const p = { el, x: el.getBoundingClientRect().left, y: el.getBoundingClientRect().top, vx: randomInt(-5,5), vy: randomInt(-10,-5), gravity: 0.5, bounce: 0.8 }; physicsElements.push(p); setTimeout(() => { el.style.position=''; el.style.transform=''; physicsElements = physicsElements.filter(x => x!==p); }, 5000); }); if(!physicsLoopRunning) { physicsLoopRunning = true; physicsLoop(); } }},
    { label: "🧟 Botão Zumbi", action: (e) => { e.target.style.background = 'black'; e.target.style.pointerEvents = 'none'; setTimeout(() => { e.target.style.background = 'green'; e.target.style.pointerEvents = 'auto'; for(let i=0; i<3; i++){ const c = e.target.cloneNode(true); if(DOM.grid) DOM.grid.appendChild(c); } }, 3000); } },
    { label: "🧠 Amnésia", action: () => { State.reset(); document.body.style.filter='blur(10px) grayscale(100%)'; setTimeout(()=>document.body.style.filter='', 1000); showModal("Quem sou eu?", "Seus cliques foram deletados."); } },

    // 41-50: INTERAÇÃO E MINI-JOGOS
    { label: "🧠 Leitor de Mentes", action: () => { showModal("Magia", "Pense em um número.", false); setTimeout(() => { if(!DOM.modal || DOM.modal.classList.contains('hidden')) return; showModal("Resultado", `Você pensou em 7? Não? Na verdade foi ${randomInt(1, 100)}.`); }, 3000); }},
    { label: "🎯 Desafio do Click", action: () => { const tgt = document.createElement('div'); tgt.style.cssText = "position:fixed; width:100px; height:100px; background:red; border-radius:50%; z-index:3000; cursor:pointer; transition: width 5s, height 5s;"; document.body.appendChild(tgt); setTimeout(()=>{ tgt.style.width='10px'; tgt.style.height='10px'; }, 10); let active = true; const move = setInterval(() => { if(!active) return; tgt.style.left = `${randomInt(10, 90)}vw`; tgt.style.top = `${randomInt(10, 90)}vh`; }, 500); tgt.onclick = () => { active = false; tgt.remove(); clearInterval(move); playSynth(600, 'sine', 0.5); showModal("Vitória", "Você acertou!"); }; setTimeout(() => { if(active){ active = false; tgt.remove(); clearInterval(move); playSynth(150, 'sawtooth', 0.5); showModal("Derrota", "Muito lento."); } }, 5000); }},
    { label: "🎢 Montanha Russa", action: () => {
        playSynth(200, 'sawtooth', 5, 0.2);
        document.body.style.transition = 'transform 0.5s ease-in-out';
        let i=0;
        const intv = setInterval(() => {
            document.body.style.transform = `translateY(${Math.sin(i)*100}px) rotate(${Math.cos(i)*10}deg)`;
            i += 0.5;
        }, 100);
        setTimeout(() => {
            clearInterval(intv);
            document.body.style.transition = 'transform 1s ease-in-out';
            document.body.style.transform = '';
        }, 5000);
    }},
    { label: "🎸 Nome de Banda", action: () => { showModal("Banda", `<div style='background:linear-gradient(45deg, ${randomColor()}, ${randomColor()}); padding:20px; font-weight:bold; font-size:20px;'>🤟 ${["Lixo", "Cavalo", "Raio", "Código", "Sistema"][randomInt(0,4)]} ${["Morto", "Azul", "Nuclear", "Corrompido", "Finito"][randomInt(0,4)]} 🤟</div>`); }},
    { label: "💣 Campo Minado", action: () => { showModal("Perigo", "10 minas invisíveis geradas."); for(let i=0; i<10; i++){ const m = document.createElement('div'); m.className='mine'; m.style.left=randomInt(0,90)+'vw'; m.style.top=randomInt(0,90)+'vh'; document.body.appendChild(m); m.onmouseover=()=>{ playNoise(0.5, 0.5); m.className='explosion'; m.textContent='💥'; setTimeout(()=>m.remove(), 1000); }; } } },
    { label: "🎲 Roleta Russa", action: () => { if(randomInt(1,6)===1) { if(DOM.bsod) actions.find(a=>a.label==="💀 Tela Azul (BSOD)").action(); } else showModal("Ufa", "Click... Você sobreviveu."); } },
    { label: "🪶 Flappy Button", action: (e) => { e.target.style.position = 'fixed'; let y = window.innerHeight/2; e.target.style.top = y+'px'; let vy = 0; const t = setInterval(()=> { vy += 1; y += vy; e.target.style.top = y+'px'; if(y>window.innerHeight){ clearInterval(t); e.target.style.position=''; showModal("Morreu", "O botão caiu no abismo."); } }, 30); e.target.onclick = (ev) => { if(ev.isTrusted) vy = -15; }; } },
    { label: "⚡ Teste de Reflexo", action: () => { document.body.style.background = 'red'; setTimeout(() => { document.body.style.background = 'green'; const start = Date.now(); const hit = (ev) => { document.body.style.background=''; showModal("Tempo", `Seu reflexo: ${Date.now()-start}ms`); document.removeEventListener('click', hit, true); ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', hit, true); }, randomInt(2000, 5000)); } },
    { label: "🥺 Botão Carente", action: (e) => { e.target.textContent = "Obrigado ❤️"; playSynth(400, 'sine', 0.2); setTimeout(() => e.target.textContent = "😭 Clica em mim!", 5000); } },
    { label: "💎 Caça ao Tesouro", action: () => { const t = document.createElement('div'); t.className='treasure'; t.style.left=randomInt(5,95)+'vw'; t.style.top=randomInt(5,95)+'vh'; document.body.appendChild(t); t.onclick=()=>{ showModal("Achou!", "🪙 Você encontrou o botão de ouro!"); t.remove(); }; setTimeout(()=>t.remove(), 10000); } },

    // 51-60: DOM DESTRUCTION E CSS HORRORS
    { label: "🧽 Apagar a Internet", action: () => { document.body.classList.add('erasing-mode'); showModal("Borracha", "Clique para apagar tudo (menos o modo Caos)."); const eraser = (e) => { if(e.target.tagName!=='BODY' && !e.target.classList.contains('chaos')){ e.target.classList.add('erased'); const d = document.createElement('div'); d.className='eraser-dust'; d.style.left=e.clientX+'px'; d.style.top=e.clientY+'px'; document.body.appendChild(d); playNoise(0.1,0.1); e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', eraser, true); setTimeout(() => { document.removeEventListener('click', eraser, true); document.body.classList.remove('erasing-mode'); }, 10000); }},
    { label: "⏳ Loading Infinito", action: () => { if(DOM.fakeLoading) { DOM.fakeLoading.classList.remove('hidden'); const pb = document.querySelector('.progress-bar'); if(pb) pb.classList.add('progress-stuck-back'); setTimeout(() => { DOM.fakeLoading.classList.add('hidden'); if(pb) pb.classList.remove('progress-stuck-back'); }, 8000); } }},
    { label: "👻 Cursor Assombrado", action: () => { document.body.classList.add('haunted-cursor'); const trail = (e) => { const tr = document.createElement('div'); tr.className = 'cursor-trail'; tr.textContent = '⏳'; tr.style.left = e.clientX+'px'; tr.style.top = e.clientY+'px'; document.body.appendChild(tr); setTimeout(() => tr.remove(), 1000); }; document.addEventListener('mousemove', trail); setTimeout(() => { document.body.classList.remove('haunted-cursor'); document.removeEventListener('mousemove', trail); }, 5000); }},
    { label: "📎 Assistente Virtual", action: () => { if(DOM.assistant) { document.querySelector('.speech-bubble').textContent = ["Já tentou clicar mais forte?", "Eu vejo o que você faz à noite.", "O sistema vai travar logo."][randomInt(0,2)]; DOM.assistant.classList.remove('hidden'); playSynth(600, 'sine', 0.1); setTimeout(() => DOM.assistant.classList.add('hidden'), 5000); } }},
    { label: "🎢 Rolagem Infinita", action: () => { let sc = 0; const max = document.body.scrollHeight; const i = setInterval(() => { window.scrollTo(0, sc); sc += randomInt(-10, 50); if(sc > max + 500) clearInterval(i); }, 20); }},
    { label: "🔍 Desfocar Realidade", action: () => { document.body.classList.add('blur-reality'); setTimeout(()=>document.body.classList.remove('blur-reality'), 5000); } },
    { label: "📺 Efeito CRT", action: () => { document.body.classList.add('crt-mode'); playNoise(0.2, 0.1); setTimeout(()=>document.body.classList.remove('crt-mode'), 5000); } },
    { label: "🔨 Tela Rachada", action: () => { const r = document.createElement('div'); r.className='cracked-screen'; document.body.appendChild(r); playNoise(0.1, 1); setTimeout(()=>r.remove(), 5000); } },
    { label: "🪞 Modo Espelho", action: () => { document.body.classList.add('mirror-mode'); setTimeout(()=>document.body.classList.remove('mirror-mode'), 8000); } },
    { label: "🌪️ Vento Forte", action: () => { document.body.classList.add('skew-wind'); setTimeout(()=>document.body.classList.remove('skew-wind'), 5000); } },

    // 61-70: MAIS VISUAL E NOVOS 
    { label: "🎨 Paintball", action: () => { const paint = (e) => { const blob = document.createElement('div'); blob.className = 'paint-blob'; const size = randomInt(20, 80); blob.style.width = size+'px'; blob.style.height = size+'px'; blob.style.left = (e.clientX-size/2)+'px'; blob.style.top = (e.clientY-size/2)+'px'; const colors = ['#FF4081', '#FFEE58', '#26C6DA', '#4FC3F7', '#FFA726']; blob.style.boxShadow = `0 0 15px 5px ${colors[randomInt(0,4)]}`; document.body.appendChild(blob); setTimeout(() => blob.remove(), 2000); }; document.addEventListener('mousemove', paint); setTimeout(() => document.removeEventListener('mousemove', paint), 6000); }},
    { label: "🌌 Queda Livre", action: () => { document.querySelectorAll('.frutiger-btn:not(.chaos)').forEach(el => el.classList.add('reverse-gravity')); setTimeout(() => document.querySelectorAll('.frutiger-btn').forEach(el => el.classList.remove('reverse-gravity')), 5000); }},
    { label: "🌍 Girar o Mundo", action: () => { document.body.classList.add('spin-world-fast'); playSynth(300, 'sawtooth', 6, 0.05); setTimeout(() => document.body.classList.remove('spin-world-fast'), 6000); }},
    { label: "💿 DVD Bounce", action: () => { const dvd = document.createElement('div'); dvd.className = 'dvd-bounce'; dvd.style.cssText = 'width:80px;height:40px;background:white;color:black;display:flex;justify-content:center;align-items:center;font-weight:bold;border-radius:50px; position:fixed; z-index:9999;'; dvd.textContent = 'DVD'; document.body.appendChild(dvd); let x = window.innerWidth/2, y = window.innerHeight/2, vx = 5, vy = 5; const m = setInterval(() => { x += vx; y += vy; if(x+80>window.innerWidth || x<0) { vx=-vx; dvd.style.background=randomColor(); playSynth(400,'sine',0.1); dvd.textContent = ["VCD", "Bluray", "VHS"][randomInt(0,2)]; } if(y+40>window.innerHeight || y<0) { vy=-vy; dvd.style.background=randomColor(); playSynth(400,'sine',0.1); } dvd.style.left=x+'px'; dvd.style.top=y+'px'; }, 20); setTimeout(() => { clearInterval(m); dvd.remove(); }, 10000); }},
    { label: "👶 Modo Criança", action: () => { document.body.classList.add('child-mode'); setTimeout(()=>document.body.classList.remove('child-mode'), 5000); } },
    { label: "👽 Daltônico", action: () => { document.body.classList.add('colorblind'); setTimeout(()=>document.body.classList.remove('colorblind'), 5000); } },
    { label: "🌪️ Teto Caiu", action: () => { const teto = document.querySelector('h1'); if(teto) { teto.classList.add('roof-fall'); setTimeout(()=>teto.classList.remove('roof-fall'), 5000); } } },
    { label: "🌫️ Confusão Cores", action: () => { document.body.classList.add('gray-buttons'); setTimeout(()=>document.body.classList.remove('gray-buttons'), 5000); } },
    { label: "0️⃣1️⃣ Modo Matrix", action: () => { const m = document.createElement('div'); m.className='matrix-rain'; document.body.appendChild(m); playNoise(0.5, 0.1); const i = setInterval(()=>{ m.innerHTML += "01010111 101001 ".substring(0, randomInt(1, 15)) + "<br>"; m.scrollTop = m.scrollHeight; }, 50); setTimeout(()=>{ clearInterval(i); m.remove(); }, 5000); } },
    { label: "🗂️ Invocação de Divs", action: () => { for(let i=0; i<100; i++){ const d = document.createElement('div'); d.style.cssText=`position:fixed;width:10px;height:10px;background:rgba(255,0,0,0.5);left:${randomInt(0,100)}vw;top:${randomInt(0,100)}vh;z-index:9000;`; document.body.appendChild(d); setTimeout(()=>d.remove(), 2000); } } },

    // 71-80: BRASIL & MEMES POLÍTICOS
    { label: "🦑 O Molusco", action: () => { playSynth(150, 'triangle', 0.5); const s = document.createElement('div'); s.className = 'squid-animation'; s.innerHTML = '🦑'; document.body.appendChild(s); const i = setInterval(()=>{ const ink = document.createElement('div'); ink.className='squid-ink'; ink.style.left = s.getBoundingClientRect().left+'px'; ink.style.top = s.getBoundingClientRect().top+'px'; document.body.appendChild(ink); setTimeout(()=>ink.remove(), 3000); }, 200); for(let i=0; i<5; i++) { setTimeout(() => { const star = document.createElement('div'); star.className = 'red-star bubble'; star.innerHTML = '⭐'; star.style.left = `${randomInt(0, 100)}vw`; star.style.animationDuration = `3s`; DOM.particles.appendChild(star); setTimeout(() => star.remove(), 3000); }, i * 500); } showModal("Companheiro", "Nunca na história desse país um botão foi tão clicado. ⭐"); setTimeout(() => { clearInterval(i); s.remove(); }, 4000); }},
    { label: "🦇 Vampirão", action: () => { document.body.style.background = '#111'; document.body.style.color = 'red'; playSynth(100, 'sawtooth', 1); for(let i=0; i<8; i++){ const b = document.createElement('div'); b.textContent='🦇'; b.style.cssText=`position:fixed; font-size:40px; z-index:9999; animation: float-up 2s linear forwards; left:${randomInt(0,100)}vw; top:100vh;`; document.body.appendChild(b); setTimeout(()=>b.remove(), 2000); } setTimeout(()=>{ document.body.style.background=''; document.body.style.color=''; }, 4000); } },
    { label: "📉 Bolsa (Faria Lima)", action: () => { showModal("CRASH!", "O Ibovespa caiu 99% após o seu clique."); playNoise(1, 0.5); const els = document.querySelectorAll('.frutiger-btn'); els.forEach(el => { el.style.transition='transform 2s'; el.style.transform=`translateY(100vh) rotate(${randomInt(-45,45)}deg)`; }); setTimeout(()=>{ els.forEach(el => { el.style.transition=''; el.style.transform=''; }); }, 3000); } },
    { label: "⚔️ Grito do Ipiranga", action: () => { const g = document.createElement('div'); g.textContent = "INDEPENDÊNCIA OU MORTE!"; g.style.cssText = "position:fixed;top:50%;left:0;width:100%;text-align:center;font-size:8vw;color:yellow;text-shadow:0 0 20px green;z-index:10000;animation:flare 2s;"; document.body.appendChild(g); playSynth(300, 'sawtooth', 2, 0.5); setTimeout(()=>g.remove(), 2000); } },
    { label: "🐀 Ratinhooo", action: () => { playSynth(800, 'square', 0.2); setTimeout(()=>playSynth(1200, 'sawtooth', 0.5), 200); document.body.style.filter = 'hue-rotate(90deg) contrast(200%)'; for(let i=0; i<3; i++){ const r = document.createElement('div'); r.textContent='🐭'; r.style.cssText=`position:fixed; font-size:50px; z-index:9999; left:${randomInt(0,100)}vw; top:${randomInt(0,100)}vh;`; document.body.appendChild(r); setTimeout(()=>r.remove(), 1000); } setTimeout(()=>document.body.style.filter='', 1000); } },
    { label: "🧮 Cálculo de ICMS", action: () => { const f = document.createElement('div'); f.innerHTML = "ICMS = (Valor Mercadoria + Frete + Despesas + IPI) / (1 - Alíquota) * Alíquota<br><br>...Você não entendeu, né?"; f.style.cssText = "position:fixed;top:40%;left:10%;width:80%;background:white;color:black;padding:20px;font-family:monospace;font-size:24px;z-index:9999; border:5px solid red;"; document.body.appendChild(f); setTimeout(()=>f.remove(), 4000); } },
    { label: "🔥 Bomba Patch", action: () => { showModal("100% Atualizado", "É ruim de aturar!"); playSynth(400, 'triangle', 0.2); setTimeout(()=>playSynth(400, 'triangle', 0.2), 300); document.body.style.boxShadow = 'inset 0 0 50px green, inset 0 0 100px yellow'; setTimeout(()=>document.body.style.boxShadow='', 2000); } },
    { label: "👽 Busquem Conhecimento", action: () => { showModal("ET Bilu", "Apenas busquem conhecimento."); document.body.style.transform = 'scale(0.5)'; setTimeout(()=>document.body.style.transform='', 3000); } },
    { label: "🦜 Louro José", action: () => { playSynth(900, 'sawtooth', 0.1); showModal("Acorda Menina!", "Mais você no tédio? Toma um café virtual ☕"); } },

    // 81-89: EXTRAS E FINALIZAÇÃO
    { label: "⚖️ Balança", action: () => { const t = (e) => { const rot = (e.clientX - window.innerWidth/2) / 50; document.body.style.transform = `rotate(${rot}deg)`; }; document.addEventListener('mousemove', t); setTimeout(()=>{ document.removeEventListener('mousemove', t); document.body.style.transform=''; }, 5000); } },
    { label: "🌀 Hipnose Frutiger", action: () => {
        playSynth(400, 'sine', 5, 0.3); playSynth(405, 'sine', 5, 0.3);
        const s = document.createElement('div');
        s.style.cssText = `position:fixed; top:50%; left:50%; width:200vw; height:200vw; transform:translate(-50%,-50%); background:repeating-radial-gradient(circle, var(--color-aqua), var(--color-aqua) 20px, var(--color-pink) 20px, var(--color-pink) 40px); z-index:9998; opacity:0.8; animation: spin-anim 2s linear infinite; pointer-events:none;`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 5000);
    }},
    { label: "💸 Mega Sena", action: () => { const nums = Array.from({length:6}, ()=>randomInt(1,60)).sort((a,b)=>a-b); showModal("Sorte ou Azar?", "Os números vencedores são: <br><br><span style='font-size:30px; font-weight:bold; color:green'>" + nums.join(' - ') + "</span><br><br>Pena que você não jogou."); } },
    { label: "💿 Desfragmentador", action: () => { if(DOM.fakeLoading) { DOM.fakeLoading.classList.remove('hidden'); const hw = document.querySelector('.loading-window h2'); const pb = document.querySelector('.progress-bar'); if(hw) hw.textContent = 'Desfragmentando Disco...'; if(pb) pb.style.background = 'linear-gradient(90deg, red, blue, green, yellow, red)'; setTimeout(() => { DOM.fakeLoading.classList.add('hidden'); if(hw) hw.textContent = 'Windows Aero está configurando o tédio...'; if(pb) pb.style.background = ''; }, 4000); } } },
    { label: "🔮 Horóscopo do Dia", action: () => { const signs = ["Áries","Touro","Gêmeos","Câncer","Leão","Virgem","Libra","Escorpião","Sagitário","Capricórnio","Aquário","Peixes"]; const preds = ["Você encontrará dinheiro na sua calça velha.", "Não confie em aves de bico amarelo hoje.", "As estrelas dizem que você deveria voltar a dormir.", "Uma grande decepção te aguarda no almoço.", "Cuidado com cadeiras giratórias hoje.", "O amor da sua vida está preso no trânsito.", "Evite usar roupas que combinem.", "Sua sorte mudará assim que você clicar de novo."]; showModal("Horóscopo: " + signs[randomInt(0,11)], preds[randomInt(0,preds.length-1)]); } },
    { label: "🏓 Pong", action: () => { const b = document.createElement('div'); b.style.cssText = 'position:fixed;width:20px;height:20px;background:white;z-index:9999;left:0;top:50%;transition:left 1s linear; border-radius:50%;'; document.body.appendChild(b); setTimeout(()=>b.style.left='100vw', 10); setTimeout(()=>b.remove(), 1000); } },
    { label: "🐉 Modo RPG", action: () => { document.body.classList.toggle('rpg-mode'); showModal("Rolando Iniciativa...", document.body.classList.contains('rpg-mode') ? "Você adentra as masmorras do tédio. Cuidado com o Dragão da Procrastinação!" : "Você fugiu da masmorra covardemente."); playSynth(200, 'sawtooth', 0.5); } },
    { label: "💬 Chat UOL", action: () => {
        if(document.getElementById('uol-chat')) return;
        const chat = document.createElement('div'); chat.id = 'uol-chat';
        chat.style.cssText = 'position:fixed; bottom:20px; right:20px; width:300px; height:400px; background:#fffca8; border:2px solid #e1c829; border-radius:10px; z-index:9999; display:flex; flex-direction:column; box-shadow:0 10px 30px rgba(0,0,0,0.5); color:black; font-family:"Comic Sans MS", cursive;';
        chat.innerHTML = `<div style="background:#e1c829; padding:10px; font-weight:bold; border-radius:8px 8px 0 0; display:flex; justify-content:space-between;"><span>Sala Jovem</span><button id="close-uol" style="cursor:pointer; background:none; border:none; font-weight:bold; color:black;">X</button></div>
                          <div id="uol-msgs" style="flex:1; padding:10px; overflow-y:auto; font-size:14px; text-align:left;">
                              <div style="color:green">(14:20) *Sistema*: Você entrou na sala.</div>
                              <div style="color:blue">(14:21) Gatinha_15: oi quer tc?</div>
                          </div>
                          <div style="display:flex; padding:5px; border-top:1px solid #e1c829;">
                              <input id="uol-input" type="text" style="flex:1; padding:5px; outline:none;" placeholder="Digite aqui...">
                              <button id="uol-send" style="padding:5px; cursor:pointer;">Enviar</button>
                          </div>`;
        document.body.appendChild(chat);
        document.getElementById('close-uol').onclick = () => chat.remove();
        const sendMsg = () => {
            const inp = document.getElementById('uol-input'); const val = inp.value.trim(); if(!val) return;
            const msgs = document.getElementById('uol-msgs');
            msgs.innerHTML += `<div style="color:black">(14:22) <b>Você:</b> ${val}</div>`; inp.value = ''; msgs.scrollTop = msgs.scrollHeight;
            setTimeout(() => { msgs.innerHTML += `<div style="color:blue">(14:22) <b>Gatinha_15:</b> legal... tc de onde? rs</div>`; msgs.scrollTop = msgs.scrollHeight; playSynth(900, 'sine', 0.1); }, 1500);
        };
        document.getElementById('uol-send').onclick = sendMsg;
        document.getElementById('uol-input').onkeypress = (e) => { if(e.key === 'Enter') sendMsg(); };
        playSynth(600, 'sine', 0.1);
    } },
    { label: "🚀 Foguete", action: (e) => { e.target.style.transition='transform 1s cubic-bezier(0.5, 0, 0.5, 1)'; e.target.style.transform='translateY(-100vh)'; setTimeout(()=>{ e.target.style.transition=''; e.target.style.transform=''; }, 2000); } },
    { label: "🪚 Serra Elétrica", action: () => {
        playNoise(0.5, 0.5); 
        const saw = document.createElement('div');
        saw.textContent = '⚙️';
        saw.style.cssText = 'position:fixed; font-size:60px; z-index:9999; animation: spin-anim 0.2s linear infinite; filter: drop-shadow(0 0 10px red); pointer-events:none;';
        let x = window.innerWidth / 2, y = window.innerHeight / 2;
        let vx = 10, vy = 10;
        saw.style.left = x + 'px'; saw.style.top = y + 'px';
        document.body.appendChild(saw);
        const rev = setInterval(() => playNoise(0.1, 0.2), 100);
        const move = setInterval(() => {
            x += vx; y += vy;
            if(x <= 0 || x >= window.innerWidth - 60) vx = -vx;
            if(y <= 0 || y >= window.innerHeight - 60) vy = -vy;
            saw.style.left = x + 'px'; saw.style.top = y + 'px';
            const sr = saw.getBoundingClientRect();
            document.querySelectorAll('.frutiger-btn:not(.chaos)').forEach(btn => {
                if(btn.dataset.cut) return;
                const br = btn.getBoundingClientRect();
                if(sr.left < br.right && sr.right > br.left && sr.top < br.bottom && sr.bottom > br.top) {
                    btn.dataset.cut = "true";
                    btn.style.transition = 'transform 1s';
                    btn.style.transform = `rotate(${randomInt(-45, 45)}deg) translateY(500px)`;
                    btn.style.opacity = '0.5';
                    playSynth(800, 'sawtooth', 0.1, 0.3);
                }
            });
        }, 20);
        setTimeout(() => {
            clearInterval(move); clearInterval(rev);
            saw.remove();
            document.querySelectorAll('.frutiger-btn').forEach(btn => { delete btn.dataset.cut; btn.style.transform = ''; btn.style.opacity = '1'; });
        }, 8000);
    }},
    { label: "🌪️ Furacão 2000", action: () => {
        playNoise(5, 0.5);
        const f = document.createElement('div'); f.textContent = '🌪️';
        f.style.cssText = 'position:fixed; font-size:150px; z-index:10000; left:50%; top:50%; transform:translate(-50%,-50%); animation: spin-anim 0.5s linear infinite; pointer-events:none;';
        document.body.appendChild(f);
        document.querySelectorAll('.frutiger-btn:not(.chaos)').forEach(btn => {
            btn.style.transition = 'all 2s ease-in';
            btn.style.transform = `translate(${randomInt(-300,300)}px, ${randomInt(-300,300)}px) rotate(${randomInt(-720,720)}deg) scale(0)`;
            btn.style.opacity = '0';
        });
        setTimeout(() => {
            f.remove();
            document.querySelectorAll('.frutiger-btn').forEach(btn => { btn.style.transform = ''; btn.style.opacity = '1'; });
        }, 5000);
    }},
    { label: "🐝 Enxame Maldito", action: () => {
        playSynth(300, 'sawtooth', 5, 0.1);
        const bees = [];
        for(let i=0; i<20; i++) {
            const b = document.createElement('div'); b.textContent = '🐝';
            b.style.cssText = `position:fixed; font-size:24px; pointer-events:none; z-index:9999; left:${randomInt(0, window.innerWidth)}px; top:${randomInt(0, window.innerHeight)}px; transition: all 0.1s;`;
            document.body.appendChild(b); bees.push(b);
        }
        const attack = (e) => {
            bees.forEach(b => {
                const bx = parseFloat(b.style.left), by = parseFloat(b.style.top);
                b.style.left = (bx + (e.clientX - bx) * Math.random() * 0.2 + randomInt(-20,20)) + 'px';
                b.style.top = (by + (e.clientY - by) * Math.random() * 0.2 + randomInt(-20,20)) + 'px';
            });
        };
        document.addEventListener('mousemove', attack);
        setTimeout(() => { document.removeEventListener('mousemove', attack); bees.forEach(b=>b.remove()); }, 8000);
    }},
    { label: "🎰 Roleta da Sorte", action: (e) => {
        if(State.chaosMode) return;
        const btns = Array.from(DOM.grid.querySelectorAll('.frutiger-btn:not(.chaos)'));
        let currentIdx = 0; let delay = 20; let spins = randomInt(40, 70); let count = 0;
        const spin = () => {
            btns.forEach(b => b.style.boxShadow = '');
            const btn = btns[currentIdx];
            btn.style.boxShadow = '0 0 20px 10px yellow';
            playSynth(600, 'square', 0.05, 0.1);
            count++;
            if (count < spins) {
                currentIdx = (currentIdx + 1) % btns.length;
                delay += count > spins * 0.7 ? 15 : 2; 
                setTimeout(spin, delay);
            } else {
                playSynth(1000, 'sine', 1, 0.3);
                setTimeout(() => { btn.style.boxShadow = ''; btn.click(); }, 1000);
            }
        };
        spin();
    }},
    { label: "🔨 Martelo do Ban", action: () => {
        const hammer = document.createElement('div'); hammer.textContent = '🔨';
        hammer.style.cssText = 'position:fixed; font-size:150px; top:-200px; left:50%; transform:translateX(-50%) rotate(-45deg); z-index:9999; transition: top 0.5s ease-in, transform 0.2s; pointer-events:none;';
        document.body.appendChild(hammer);
        setTimeout(() => { hammer.style.top = '30%'; }, 50);
        setTimeout(() => { 
            hammer.style.transform = 'translateX(-50%) rotate(0deg)'; 
            playNoise(2, 0.8); document.body.classList.add('shake-hard');
            const crack = document.createElement('div'); crack.className = 'cracked-screen'; document.body.appendChild(crack);
            setTimeout(() => { document.body.classList.remove('shake-hard'); hammer.remove(); crack.remove(); }, 3000);
        }, 550);
    }},
    { label: "🧛🏻 O Conde", action: () => {
        playSynth(150, 'sawtooth', 3, 0.5); document.body.style.background = 'darkred';
        document.querySelectorAll('.frutiger-btn').forEach(b => { b.style.transition = 'filter 2s'; b.style.filter = 'grayscale(100%) hue-rotate(180deg)'; });
        setTimeout(() => { document.body.style.background = ''; document.querySelectorAll('.frutiger-btn').forEach(b => b.style.filter = ''); }, 5000);
    }},
    { label: "👽 Roubo de Cursor", action: () => {
        const ufo = document.createElement('div'); ufo.textContent = '🛸';
        ufo.style.cssText = 'position:fixed; font-size:40px; top:50%; left:-100px; z-index:10000; transition: left 2s;';
        document.body.appendChild(ufo);
        document.body.style.cursor = 'none';
        document.querySelectorAll('button').forEach(b => b.style.cursor = 'none');
        setTimeout(() => { ufo.style.left = '120vw'; }, 50);
        setTimeout(() => { ufo.remove(); document.body.style.cursor = ''; document.querySelectorAll('button').forEach(b => b.style.cursor = ''); }, 2500);
    }},
    { label: "🧱 Terremoto Lógico", action: () => {
        if(!DOM.grid) return; playNoise(0.5, 0.2);
        const btns = Array.from(DOM.grid.children);
        btns.sort(() => Math.random() - 0.5);
        DOM.grid.innerHTML = '';
        btns.forEach(b => DOM.grid.appendChild(b));
    }},
    { label: "🪩 Disco 2000", action: () => {
        let i = 0; const iv = setInterval(() => { document.body.style.background = randomColor(); playSynth(randomInt(200, 800), 'square', 0.1); i++; if(i>20) { clearInterval(iv); document.body.style.background = ''; } }, 200);
        document.querySelectorAll('.frutiger-btn:not(.chaos)').forEach(b => { b.style.animation = 'spin-anim 1s linear infinite'; });
        setTimeout(() => document.querySelectorAll('.frutiger-btn').forEach(b => b.style.animation = ''), 4000);
    }},
    { label: "👻 Jumpscare Fofo", action: () => {
        playNoise(0.5, 1);
        const kitten = document.createElement('div'); kitten.textContent = '🐈';
        kitten.style.cssText = 'position:fixed; top:50%; left:50%; transform:translate(-50%,-50%) scale(50); z-index:99999; pointer-events:none;';
        document.body.appendChild(kitten);
        setTimeout(() => kitten.remove(), 800);
    }},
    { label: "🌊 Tsunami Azul", action: () => {
        playNoise(3, 0.4);
        const wave = document.createElement('div');
        wave.style.cssText = 'position:fixed; top:0; left:-100vw; width:100vw; height:100vh; background:rgba(0,100,255,0.7); z-index:9000; transition: left 3s ease-in; pointer-events:none;';
        document.body.appendChild(wave);
        setTimeout(() => wave.style.left = '100vw', 50);
        document.querySelectorAll('.frutiger-btn:not(.chaos)').forEach(b => {
            b.style.transition = 'transform 2s'; b.style.transform = `translateX(${window.innerWidth}px) rotate(720deg)`;
        });
        setTimeout(() => { wave.remove(); document.querySelectorAll('.frutiger-btn').forEach(b => b.style.transform = ''); }, 3500);
    }},
    { label: "📠 Internet Discada", action: () => {
        document.body.style.pointerEvents = 'none'; document.body.style.filter = 'grayscale(100%)';
        const modal = document.createElement('div'); modal.textContent = 'Conectando ao iG...';
        modal.style.cssText = 'position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:#ccc; border:2px outset #fff; padding:20px; font-family:monospace; font-size:24px; z-index:9999; color:black; font-weight:bold;';
        document.body.appendChild(modal);
        playSynth(400, 'sawtooth', 0.5); setTimeout(()=>playSynth(800, 'square', 1), 600); setTimeout(()=>playNoise(3, 0.2), 1600);
        setTimeout(() => { document.body.style.pointerEvents = ''; document.body.style.filter = ''; modal.remove(); }, 5000);
    }},
    { label: "✂️ Tesoura CSS", action: () => {
        playSynth(1500, 'sawtooth', 0.1); setTimeout(() => playSynth(1500, 'sawtooth', 0.1), 300);
        document.body.style.transition = 'clip-path 1s';
        document.body.style.clipPath = 'polygon(0 0, 100% 0, 100% 50%, 0 50%)';
        setTimeout(() => { document.body.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)'; }, 3000);
    }},
    { label: "💣 C4 Plantada", action: () => {
        showModal("Bomba", "A bomba foi plantada. (Cuidado!)");
        let c = 4; 
        const i = setInterval(() => { 
            c--; 
            if(c>0) { playSynth(800, 'sine', 0.1); DOM.mText.textContent = `A bomba foi plantada. Tempo: ${c}s`; }
            else {
                clearInterval(i); if(DOM.modal) DOM.modal.classList.add('hidden');
                const overlay = document.createElement('div');
                overlay.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:white; z-index:999999; pointer-events:none;';
                document.body.appendChild(overlay);
                playSynth(10000, 'sine', 3, 0.8);
                setTimeout(() => location.reload(), 2500);
            }
        }, 1000);
    }},
    { label: "🧤 Estalo do Thanos", action: () => {
        playNoise(3, 0.8); document.body.style.filter = 'sepia(50%) hue-rotate(20deg)';
        const gauntlet = document.createElement('div');
        gauntlet.innerHTML = '🧤✨'; 
        gauntlet.style.cssText = 'position:fixed; bottom:20px; right:20px; font-size:150px; z-index:9999; animation: float-up 1s ease-out; pointer-events:none; text-shadow: 0 0 50px gold;';
        document.body.appendChild(gauntlet);
        const btns = Array.from(document.querySelectorAll('.frutiger-btn:not(.chaos)'));
        const toKill = btns.sort(() => 0.5 - Math.random()).slice(0, Math.floor(btns.length / 2));
        setTimeout(() => {
            playNoise(2, 1);
            document.body.style.background = 'white'; setTimeout(()=>document.body.style.background='', 100);
            toKill.forEach(b => {
                b.style.transition = 'all 2s ease-in';
                b.style.filter = 'blur(10px) sepia(100%)';
                b.style.opacity = '0';
                b.style.transform = 'translateY(-20px) scale(1.2)';
                setTimeout(() => b.remove(), 2000);
            });
        }, 1500);
        setTimeout(() => { gauntlet.remove(); document.body.style.filter = ''; }, 4000);
    }},
    { label: "🗣️ Discurso do Presidente", action: () => {
        const lulaQuotes = [
            "Nunca antes na história desse país um botão foi tão clicado.",
            "A gente vai botar o pobre no orçamento e o rico no imposto de renda.",
            "O botão, companheiro, é a maior conquista da classe trabalhadora.",
            "Vai ter picanha e cerveja no final de semana."
        ];
        const phrase = lulaQuotes[randomInt(0, lulaQuotes.length - 1)];
        if('speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
                const msg = new SpeechSynthesisUtterance(phrase);
                msg.lang = 'pt-BR'; msg.rate = 0.9; msg.pitch = 0.8;
                window.speechSynthesis.speak(msg);
            } catch(e) {}
        }
        const img = document.createElement('img');
        img.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Presidente_Luiz_In%C3%A1cio_Lula_da_Silva_%282023%29.jpg/200px-Presidente_Luiz_In%C3%A1cio_Lula_da_Silva_%282023%29.jpg';
        img.style.cssText = 'position:fixed; bottom:-200px; left:20px; z-index:10000; transition: bottom 1s; border-radius:10px; border:3px solid gold; pointer-events:none;';
        document.body.appendChild(img);
        setTimeout(() => img.style.bottom = '20px', 100);
        showModal("Discurso Oficial", `🎙️ "${phrase}"`);
        setTimeout(() => { img.style.bottom = '-300px'; setTimeout(()=>img.remove(), 1000); }, 6000);
    }},
    { label: "💊 Matrix: A Escolha", action: () => {
        showModal("A Matrix", "Você toma a pílula azul... a história acaba, você acorda na sua cama e acredita no que quiser acreditar.<br>Você toma a pílula vermelha... você fica no País das Maravilhas, e eu te mostro até onde vai a toca do coelho.<br><br><button class='frutiger-btn' style='background:blue; color:white;' onclick='location.reload()'>Azul</button> <button class='frutiger-btn' style='background:red; color:white;' onclick='document.body.style.background=\"black\"; document.body.style.color=\"#00FF00\"; document.body.classList.add(\"matrix-rain\"); document.querySelector(\"#modal\").classList.add(\"hidden\")'>Vermelha</button>");
    }},
    { label: "🚢 Titanic", action: () => {
        playSynth(600, 'sine', 3, 0.3); setTimeout(() => playSynth(650, 'sine', 2, 0.3), 3000);
        document.body.style.transition = 'transform 10s linear';
        document.body.style.transform = 'rotate(25deg) translateY(50vh)';
        const img = document.createElement('img');
        img.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/RMS_Titanic_3.jpg/300px-RMS_Titanic_3.jpg';
        img.style.cssText = 'position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); opacity:0.5; z-index:-1; pointer-events:none;';
        document.body.appendChild(img);
        setTimeout(() => { document.body.style.transform = ''; document.body.style.transition = ''; img.remove(); }, 10000);
    }},
    { label: "🐴 O Poderoso Chefão", action: () => {
        playSynth(150, 'triangle', 2, 0.5);
        document.body.style.background = 'radial-gradient(circle, #333, #000)';
        showModal("Don Corleone", `<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Marlon_Brando_publicity_for_The_Wild_One.jpg/200px-Marlon_Brando_publicity_for_The_Wild_One.jpg" style="border-radius:50%; width:100px; float:left; margin-right:20px;"> "Vou fazer uma oferta que ele não pode recusar."<br><br> (O botão exigiu que você clique em OK e não reclame.)`);
        setTimeout(() => { document.body.style.background = ''; }, 5000);
    }},
    { label: "🪐 O Último Giro da Roda", action: () => {
        if(window.startKarmaRPG) {
            window.startKarmaRPG();
        } else {
            showModal("Erro", "O módulo de RPG não foi carregado.");
        }
    }}
];

// --- MODO CAOS TOTAL (O Botão Vermelho) ---
const ChaosButton = {
    label: "🔥 MODO CAOS TOTAL 🔥",
    action: (e) => {
        if(State.chaosMode) return; State.chaosMode = true; document.body.style.pointerEvents = 'none';
        showModal("⚠ ALERTA CRÍTICO ⚠", "INICIANDO COLAPSO DO SISTEMA EM 3..."); setTimeout(() => { if(DOM.modal) DOM.modal.classList.add('hidden'); }, 2000);
        let c = 0; const loop = setInterval(() => {
            const idx = randomInt(0, actions.length-1);
            const lbl = actions[idx].label;
            if(lbl.includes("Apagar") || lbl.includes("Amnésia") || lbl.includes("Zumbi") || lbl.includes("C4") || lbl.includes("Roda") || lbl.includes("BSOD") || lbl.includes("Discada")) return;
            try { 
                State.setAction(lbl); 
                actions[idx].action({target: DOM.grid ? DOM.grid.children[idx] : null, clientX: window.innerWidth/2, clientY: window.innerHeight/2}); 
            } catch(err){ console.error("Caos suprimiu erro:", err); }
            c++; if(c > 25) { clearInterval(loop); State.chaosMode = false; document.body.style.pointerEvents = 'auto'; setTimeout(() => showModal("Fim do Caos", "O sistema sobreviveu aos 90 botões."), 3000); }
        }, 300);
    }
};
