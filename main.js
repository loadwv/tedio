// ==========================================
// MAIN.JS - INICIALIZAÇÃO
// ==========================================

const renderGrid = () => {
    if(!DOM.grid) return;
    DOM.grid.innerHTML = '';
    actions.forEach(act => {
        const btn = document.createElement('button'); btn.className = 'frutiger-btn'; btn.innerHTML = act.label;
        try { if(act.init) act.init(btn); } catch(e) { console.error("Erro no init", act.label, e); }
        btn.addEventListener('click', (e) => { 
            if(State.chaosMode) return; 
            State.updateClicks(); 
            State.setAction(act.label); 
            createRipple(e, btn); 
            try { act.action(e); } catch(err) { console.error(`Erro isolado no botão ${act.label}:`, err); }
        });
        DOM.grid.appendChild(btn);
    });
    const btnChaos = document.createElement('button'); btnChaos.className = 'frutiger-btn chaos'; btnChaos.style.background = 'linear-gradient(120deg, #ff4081 0%, #d50000 100%)';
    btnChaos.textContent = ChaosButton.label; btnChaos.addEventListener('click', (e) => { State.updateClicks(); createRipple(e, btnChaos); ChaosButton.action(e); });
    DOM.grid.appendChild(btnChaos);
};

// Start
document.addEventListener('DOMContentLoaded', renderGrid);
document.body.addEventListener('click', () => { if(Audio.state === 'suspended') Audio.resume(); }, { once: true });
