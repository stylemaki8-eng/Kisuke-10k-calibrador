// Integração Interface + Engine
function updateEngineState() {
    // Vincula o estado do painel às funções da Engine
    KayyEngine.settings.precision = state.precision ? 1.0 : 0.8;
    KayyEngine.settings.noRecoil = state.norecoil;
    KayyEngine.settings.ignoreDowned = state.ignore_knocked;
    
    console.log("Configurações atualizadas na Engine.");
}

// Sobrescrevendo a função inject para incluir a lógica real
async function inject() {
    const btn = document.getElementById('mainBtn');
    btn.innerText = "CALIBRANDO...";
    btn.disabled = true;

    // Simulação de sincronização de memória
    await new Promise(r => setTimeout(r, 1500));
    
    updateEngineState();
    
    // Aplica o "Glow" de precisão
    if (state.precision) {
        console.log("Modo Precision-kayy-100k aplicado: Mira grudada.");
    }

    btn.innerText = "CONCLUÍDO!";
    
    setTimeout(() => {
        alert("KAYY PREMIUM GLOW:\n- Precision Full (Head/Neck)\n- No Recoil Estabilizado\n- Ignorar Derrubados Ativo");
        btn.innerText = "INJETAR AGORA";
        btn.disabled = false;
        window.location.href = "freefire://";
    }, 1000);
}

// Inicializa o Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(() => console.log("Sistema de persistência OK."))
        .catch(err => console.log("Falha no SW: ", err));
}
