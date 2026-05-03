// Brand tokens
export const C = {
  navy: "#0F1B2D", mid: "#1A2B42", light: "#1E3A5F", teal: "#2DD4BF",
  slate: "#64748B", muted: "#94A3B8", white: "#FFFFFF",
  success: "#22C55E", warn: "#F59E0B", error: "#EF4444", info: "#3B82F6",
  bg2: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.08)",
  tealBg: "rgba(45,212,191,0.06)", tealBorder: "rgba(45,212,191,0.2)",
};

export const DIM = ["Visão de Negócio", "Geração de Demanda", "Qualificação e Pipeline", "Conversão e Fechamento", "Métricas e Inteligência", "Operação e Escalabilidade"];
export const DIM_Q = [
  "Você enxerga o escritório como negócio escalável?",
  "Como atrai potenciais clientes?",
  "Como decide em quem investir tempo?",
  "Tem processo para converter oportunidade em contrato?",
  "Toma decisões com dados ou sensação?",
  "A operação funciona sem o sócio?",
];
export const SL = ["", "Inexistente", "Intuitivo", "Básico", "Estruturado", "Otimizado"];
export const SD = ["", "Não tem nada.", "Improviso.", "Parcial ou inconsistente.", "Definido e regular.", "Medido e melhorado com dados."];
export const ROUNDS = ["sem1", "sem12", "sem24"];
export const RL = { sem1: "Semana 1", sem12: "Semana 12", sem24: "Semana 24" };
export const BENCH = { e2e: { lo: 2.5, hi: 10 }, lq: { lo: 30, hi: 55 }, qo: { lo: 30, hi: 60 }, os: { lo: 25, hi: 40 }, roas: 3 };

// Formatters
export const fR = v => v == null ? "—" : `R$ ${Math.round(v).toLocaleString("pt-BR")}`;
export const fP = v => v == null ? "—" : `${v.toFixed(1)}%`;
export const fN = v => v == null ? "—" : v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
export const gn = (d, id) => { const v = d[id]; return (v === "" || v == null || d[id + "_dk"]) ? null : parseFloat(v); };
export const has = (d, id) => d[id] != null && d[id] !== "" && !d[id + "_dk"];
