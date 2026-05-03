import { gn, has } from "./config";

export function calcAll(d) {
  const n = id => gn(d, id);
  const m = {};

  // D1
  const hon3 = n("1_8"), pess = n("1_10"), tick = n("1_11"), ctr3 = n("1_12"), txE = n("1_13");
  const proc = n("1_15"), procT = n("1_16");
  m.recMensal = hon3 != null ? hon3 / 3 : null;
  m.recProj = tick != null && ctr3 != null && txE != null ? tick * ctr3 * (txE / 100) : null;
  m.fatPC = m.recMensal != null && pess ? m.recMensal / pess : null;
  m.procPP = proc != null && pess ? proc / pess : null;
  m.concTese = proc != null && procT != null && proc > 0 ? (procT / proc) * 100 : null;

  // D2 general
  const leads = n("2_4"), invTotal = n("2_10");
  m.cplGeral = invTotal != null && leads ? invTotal / leads : null;

  // Indicação
  const lInd = n("2_7"), cInd3 = n("2_8i"), tickInd = n("2_9i") || tick, invInd = n("2_10i");
  m.ind = { leads: lInd, contr: cInd3 != null ? cInd3 / 3 : null, tick: tickInd, pct: lInd != null && leads ? (lInd / leads) * 100 : null };
  m.ind.cpl = invInd != null && lInd ? invInd / lInd : null;
  m.ind.cac = invInd != null && cInd3 ? invInd / (cInd3 / 3) : null;
  m.ind.receita = cInd3 != null && tickInd ? (cInd3 / 3) * tickInd : null;
  m.ind.roi = m.ind.receita != null && invInd ? (m.ind.receita - invInd) / (invInd || 1) : null;

  // Tráfego
  const invTP = n("2_14t"), lTP = n("2_15t"), cTP = n("2_16t"), vTP = n("2_17t");
  m.tp = { leads: lTP, inv: invTP, contr: cTP, receita: vTP };
  m.tp.cpl = invTP != null && lTP ? invTP / lTP : null;
  m.tp.cac = invTP != null && cTP ? invTP / cTP : null;
  m.tp.roas = vTP != null && invTP ? vTP / invTP : null;
  m.tp.txConv = cTP != null && lTP ? (cTP / lTP) * 100 : null;
  m.tp.tick = cTP && vTP ? vTP / cTP : null;
  m.tp.roi = vTP != null && invTP ? (vTP - invTP) / invTP : null;

  // Eventos
  const freqMap = { Semanal: 4, Mensal: 1, Trimestral: 0.33, "Esporádico": 0.25 };
  const evPM = freqMap[d["2_18e"]] || 0;
  const custoEv = n("2_19e"), ctEv = n("2_20e"), ctrEv3 = n("2_21e"), recEv3 = n("2_22e");
  m.ev = { invMes: custoEv != null ? custoEv * evPM : null, leadsMes: ctEv != null ? ctEv * evPM : null, contr: ctrEv3 != null ? ctrEv3 / 3 : null, receita: recEv3 != null ? recEv3 / 3 : null };
  m.ev.cpl = m.ev.invMes != null && m.ev.leadsMes ? m.ev.invMes / m.ev.leadsMes : null;
  m.ev.cac = m.ev.invMes != null && m.ev.contr ? m.ev.invMes / m.ev.contr : null;
  m.ev.roi = m.ev.receita != null && m.ev.invMes ? (m.ev.receita - m.ev.invMes) / m.ev.invMes : null;
  m.ev.tick = m.ev.contr && m.ev.receita ? m.ev.receita / m.ev.contr : null;

  // Orgânico
  m.org = { leads: n("2_26o"), contr: n("2_26oc") };
  m.org.txConv = m.org.contr != null && m.org.leads ? (m.org.contr / m.org.leads) * 100 : null;

  // Prospecção
  const abord = n("2_30p"), resp = n("2_31p"), invP = n("2_31pa"), ctrP3 = n("2_31pb");
  m.prosp = { abordSem: abord, resp, contr: ctrP3 != null ? ctrP3 / 3 : null, inv: invP };
  m.prosp.txResp = abord && resp ? (resp / abord) * 100 : null;
  m.prosp.cac = invP != null && m.prosp.contr ? invP / m.prosp.contr : null;
  m.prosp.roi = m.prosp.contr != null && tick && invP ? ((m.prosp.contr * tick) - invP) / (invP || 1) : null;

  // Parcerias
  const invPar = n("2_33r"), lPar = n("2_34r"), cPar3 = n("2_35r"), recPar3 = n("2_36r");
  m.par = { leads: lPar, inv: invPar, contr: cPar3 != null ? cPar3 / 3 : null, receita: recPar3 != null ? recPar3 / 3 : null };
  m.par.cpl = invPar != null && lPar ? invPar / lPar : null;
  m.par.cac = invPar != null && m.par.contr ? invPar / m.par.contr : null;
  m.par.roi = m.par.receita != null && invPar ? (m.par.receita - invPar) / invPar : null;
  m.par.tick = m.par.contr && m.par.receita ? m.par.receita / m.par.contr : null;

  // D3
  const diag = n("3_13"), propM = n("3_14");
  m.txLeadDiag = diag != null && leads ? (diag / leads) * 100 : null;
  m.txDiagProp = propM != null && diag ? (propM / diag) * 100 : null;

  // D4
  const c3 = n("4_10"), p3 = n("4_11"), ciclo = n("4_12");
  m.txPropContr = c3 != null && p3 ? (c3 / p3) * 100 : null;
  m.ciclo = ciclo;
  m.convGeral = c3 != null && leads ? ((c3 / 3) / leads) * 100 : null;
  m.cac = invTotal != null && c3 ? invTotal / (c3 / 3) : null;
  m.tick = tick;

  // D5
  const m1 = n("5_6a"), m2 = n("5_6b"), m3 = n("5_6c");
  m.tend = [m3, m2, m1].filter(v => v != null);
  const pN = n("5_7n");
  m.mix = pN != null ? { novos: pN, cart: 100 - pN } : null;

  // D6
  const custoOp = n("6_10");
  m.margem = m.recMensal != null && custoOp != null ? ((m.recMensal - custoOp) / m.recMensal) * 100 : null;
  const orcE = n("6_8"), orcM = n("6_9");
  m.capT = orcE != null && orcM != null && m.recMensal ? ((orcE + orcM) / m.recMensal) * 100 : null;

  // Consciousness
  const dkF = ["1_8","1_12","1_13","1_14","1_15","1_16","2_4","2_7","2_8i","2_10i","2_15t","2_16t","2_17t","2_20e","2_21e","2_22e","2_26o","2_26oc","2_31p","2_31pa","2_31pb","2_34r","2_35r","2_36r","3_13","3_14","3_15","4_12","5_6a","5_6b","5_6c","5_7n","6_10"];
  let tot = 0, ans = 0;
  dkF.forEach(f => { tot++; if (has(d, f)) ans++; });
  m.consc = tot > 0 ? (ans / tot) * 100 : 0;
  m.naoSei = tot - ans;

  // Money on table
  const contrMes = c3 != null ? c3 / 3 : null;
  if (contrMes != null && leads && tick) {
    const convAt = (contrMes / leads) * 100;
    const cBench = leads * (10 / 100); // BENCH.e2e.hi = 10
    m.mesa = {
      convAtual: convAt, contrAtual: contrMes, contrBench: cBench,
      eficiencia: (cBench - contrMes) * tick,
      escalaLeads: leads * 3, contrEscala: (leads * 3) * (convAt / 100),
      escala: ((leads * 3) * (convAt / 100) - contrMes) * tick,
      total: Math.max(0, (cBench - contrMes) * tick) + Math.max(0, ((leads * 3) * (convAt / 100) - contrMes) * tick),
    };
  }

  // Roadmap actions from "não sei"
  m.acoes = [];
  const aM = [
    ["2_4", "Registrar volume de leads/mês por canal"],
    ["2_8i", "Rastrear contratos de indicação"],
    ["2_17t", "Mapear valor contratos de tráfego (ROAS)"],
    ["2_22e", "Registrar receita de eventos (ROI)"],
    ["2_31pb", "Mapear contratos de prospecção ativa"],
    ["2_36r", "Registrar receita de parcerias"],
    ["3_13", "Medir leads que chegam a diagnóstico"],
    ["3_14", "Acompanhar propostas enviadas/mês"],
    ["4_12", "Medir tempo médio até assinatura"],
    ["5_6a", "Registrar honorários contratados mês a mês"],
    ["6_10", "Levantar custo operacional mensal"],
  ];
  if ((d["4_13m"] || []).includes("Não acompanho")) m.acoes.push("Registrar motivo de cada proposta não fechada");
  aM.forEach(([f, a]) => { if (!has(d, f)) m.acoes.push(a); });

  return m;
}

export function sugScore(dim, d) {
  const v = id => d[id];
  if (dim === 0) { let s = 2; if (v("1_3") === "Não temos metas definidas") s = 1; if (v("1_3")?.includes("numéricas")) s = 3; if (v("1_4")?.includes("faturamento, custos")) s = Math.max(s, 4); return s; }
  if (dim === 1) { const ch = v("2_1") || []; let s = ch.length <= 1 ? 1 : ch.length <= 2 ? 2 : 3; if (v("2_2r")?.includes("pessoa") || v("2_2r")?.includes("Terceirizado")) s = Math.max(s, 4); return s; }
  if (dim === 2) { let s = 2; if (v("3_1s")?.includes("automático") || v("3_1s")?.includes("5 min")) s = 3; if (v("3_5")?.includes("Claros") && v("3_8")?.includes("configurado")) s = 4; if (v("3_8")?.includes("WhatsApp")) s = 1; return s; }
  if (dim === 3) { let s = 2; if (v("4_1c")?.includes("dedicada")) s = 3; if (v("4_4")?.includes("etapas") && v("4_5")?.includes("padrão")) s = 4; return s; }
  if (dim === 4) { let s = 2; if (v("5_1") === "Não acompanhamos") s = 1; if (v("5_1")?.includes("revisamos") && v("5_3")?.includes("atualizado")) s = 4; return s; }
  if (dim === 5) { let s = 2; const q = v("6_1") || []; if (q.length === 1 && q[0]?.includes("sócio") && v("6_2")?.includes("Para tudo")) s = 1; if (v("6_3")?.includes("Playbooks") && v("6_4")?.includes("pipeline")) s = 4; return s; }
  return 2;
}
