/** sessionStorage: o portão de abertura roda só na primeira visita da sessão. */
export const GATE_STORAGE_KEY = "gate-seen";

// Roda antes da pintura: se o portão já foi visto nesta sessão (ou o sistema
// pede menos movimento), marca o <html> para o CSS esconder o loader na hora.
export const gateScript = `try{if(sessionStorage.getItem(${JSON.stringify(GATE_STORAGE_KEY)})||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.gate="seen"}catch(e){}`;
