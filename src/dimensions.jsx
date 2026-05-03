import { C, DIM, DIM_Q, BENCH, RL, ROUNDS, SL, SD, fR, fP, fN, gn, has } from "./config";
import { Card, Label, Heading, Sep, Metric, Insight, Opt, MultiOpt, NumIn, ScoreBar, Question, TextArea, FunnelViz, Btn } from "./ui";
import { sugScore } from "./metrics";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, BarChart, Bar, XAxis, YAxis, Cell } from "recharts";

export function RenderContext({ meta, setMeta, mentee }) {
  return <>
    <Label>Contexto · {mentee?.nome}</Label>
    <Heading>Dados do Escritório</Heading>
    {[["nome","Escritório"],["resp","Respondente"],["cidade","Cidade/Estado"],["anos","Anos de existência"],["teseP","Tese principal"]].map(([k,l])=>(
      <div key={k} style={{marginBottom:12}}>
        <p style={{fontSize:"0.78rem",color:C.muted,marginBottom:4}}>{l}</p>
        <input value={meta[k]||""} onChange={e=>setMeta(p=>({...p,[k]:e.target.value}))} style={{background:C.bg2,border:`1px solid ${C.border}`,borderRadius:8,padding:"0.55rem 0.8rem",color:C.white,fontSize:"0.88rem",width:"100%",outline:"none",fontFamily:"inherit"}} />
      </div>
    ))}
    <div style={{marginBottom:12}}>
      <p style={{fontSize:"0.78rem",color:C.muted,marginBottom:4}}>Descreva suas teses escaláveis</p>
      <TextArea value={meta.teses} onChange={v=>setMeta(p=>({...p,teses:v}))} />
    </div>
  </>;
}

export function RenderD1({ d, set, scores, setS, m }) {
  return <>
    <Label>Dimensão 1 de 6</Label><Heading sub={DIM_Q[0]}>{DIM[0]}</Heading>
    <Label color={C.slate}>Visão Estratégica</Label>
    <Question q="Qual tese é a mais rentável?">{["Sim, com dados concretos","Sim, por percepção","Não — tudo é faturamento único"].map(o=><Opt key={o} label={o} active={d["1_1"]===o} onClick={()=>set("1_1",o)} />)}</Question>
    <Question q="Metas de crescimento para os próximos 12 meses?">{["Sim, com metas numéricas específicas","Sim, mas genéricas","Não temos metas definidas"].map(o=><Opt key={o} label={o} active={d["1_3"]===o} onClick={()=>set("1_3",o)} />)}</Question>
    <Question q="Cálculo de viabilidade econômica das teses?">{["Sim, tenho documentado","Já pensei, nunca calculei","Nunca fiz"].map(o=><Opt key={o} label={o} active={d["1_3a"]===o} onClick={()=>set("1_3a",o)} />)}</Question>
    <Question q="Trata teses como unidades de negócio separadas?">{["Sim — faturamento, custos e indicadores separados","Parcialmente — separo faturamento, não custos","Não — tudo é 'o escritório'"].map(o=><Opt key={o} label={o} active={d["1_4"]===o} onClick={()=>set("1_4",o)} />)}</Question>
    <Sep /><Label color={C.slate}>Conhecimento do ICP</Label>
    <Question q="Consegue descrever o cliente ideal em uma frase?">{["Sim com critérios objetivos","Sim de forma genérica","Não tenho clareza"].map(o=><Opt key={o} label={o} active={d["1_5"]===o} onClick={()=>set("1_5",o)} />)}</Question>
    <Question q="Sabe onde esse público está?">{["Sim, sei nomear lugares","Tenho ideia geral","Não sei"].map(o=><Opt key={o} label={o} active={d["1_6"]===o} onClick={()=>set("1_6",o)} />)}</Question>
    <Question q="Quando o lead chega, já sabe que tem problema jurídico?">{["Já sabe e procura solução","Sabe do problema, não do direito","Não sabe que tem problema"].map(o=><Opt key={o} label={o} active={d["1_7c"]===o} onClick={()=>set("1_7c",o)} />)}</Question>
    <Sep /><Label color={C.slate}>Números do Escritório</Label>
    <NumIn label="Honorários contratados 3 meses (total)" prefix="R$" value={d["1_8"]} dk={d["1_8_dk"]} onVal={v=>set("1_8",v)} onDk={v=>set("1_8_dk",v)} hasDk />
    <NumIn label="Sócios" value={d["1_9"]} onVal={v=>set("1_9",v)} />
    <NumIn label="Total de pessoas (sócios + equipe)" value={d["1_10"]} onVal={v=>set("1_10",v)} />
    <NumIn label="Tese principal: ticket médio" prefix="R$" value={d["1_11"]} onVal={v=>set("1_11",v)} />
    <NumIn label="Tese principal: contratos (3 meses)" value={d["1_12"]} dk={d["1_12_dk"]} onVal={v=>set("1_12",v)} onDk={v=>set("1_12_dk",v)} hasDk />
    <NumIn label="Taxa de êxito (%)" value={d["1_13"]} dk={d["1_13_dk"]} onVal={v=>set("1_13",v)} onDk={v=>set("1_13_dk",v)} suffix="%" hasDk />
    <NumIn label="Prazo até recebimento" value={d["1_14"]} dk={d["1_14_dk"]} onVal={v=>set("1_14",v)} onDk={v=>set("1_14_dk",v)} suffix="meses" hasDk />
    <NumIn label="Processos ativos (total)" value={d["1_15"]} dk={d["1_15_dk"]} onVal={v=>set("1_15",v)} onDk={v=>set("1_15_dk",v)} hasDk />
    <NumIn label="Desses, da tese principal?" value={d["1_16"]} dk={d["1_16_dk"]} onVal={v=>set("1_16",v)} onDk={v=>set("1_16_dk",v)} hasDk />
    <Sep /><Question q="Como enxerga o futuro do escritório?"><TextArea value={d["1_open"]} onChange={v=>set("1_open",v)} /></Question>
    <Sep />
    <Card glow><Label>Mini-Diagnóstico · Visão</Label>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10,marginBottom:12}}>
        <Metric label="Receita/mês" value={fR(m.recMensal)} sub="contratada" />
        <Metric label="Per capita" value={fR(m.fatPC)} />
        {m.procPP!=null&&<Metric label="Proc./pessoa" value={fN(m.procPP)} />}
      </div>
      {d["1_5"]&&<Insight icon="🎯" type={d["1_5"]==="Sim com critérios objetivos"?"success":"warn"}>ICP: {d["1_5"]==="Sim com critérios objetivos"?"Definido com critérios.":"Genérico ou não definido — canais e abordagem ficam imprecisas."}</Insight>}
      {d["1_7c"]&&<Insight icon="🧠" type="info">{d["1_7c"]?.includes("procura")?"Lead quente — captura de demanda. Ciclos curtos.":d["1_7c"]?.includes("direito")?"Lead precisa ser educado. Ciclo mais longo.":"Lead frio. Criação de demanda."}</Insight>}
    </Card>
    <ScoreBar score={scores[0]} suggested={sugScore(0,d)} onChange={v=>setS(0,v)} />
  </>;
}

export function RenderD2({ d, set, scores, setS, m }) {
  const channels = d["2_1"] || [];
  const hasInd = channels.includes("Indicação"), hasTP = channels.includes("Tráfego pago"), hasEv = channels.includes("Eventos e networking"), hasOrg = channels.includes("Conteúdo orgânico"), hasProsp = channels.includes("Prospecção ativa"), hasPar = channels.includes("Parcerias");
  const tpAtivo = d["2_11t"] && !d["2_11t"]?.includes("parei");
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };

  return <>
    <Label>Dimensão 2 de 6</Label><Heading sub={DIM_Q[1]}>{DIM[1]}</Heading>
    <Question q="Quais canais usa?">{["Indicação","Tráfego pago","Prospecção ativa","Conteúdo orgânico","Eventos e networking","Parcerias"].map(o=><MultiOpt key={o} label={o} active={channels.includes(o)} onClick={()=>toggle("2_1",o)} />)}</Question>
    <Question q="Quem traz novos clientes?">{["Só sócio(s)","Advogados sem processo","Alguém ajuda sem processo","Pessoa/equipe com metas","Terceirizado"].map(o=><Opt key={o} label={o} active={d["2_2r"]===o} onClick={()=>set("2_2r",o)} />)}</Question>
    <Question q="Diferencia atração de conversão?">{["Sim, processos separados","Entendo, na prática junto","Tudo é 'venda'"].map(o=><Opt key={o} label={o} active={d["2_3d"]===o} onClick={()=>set("2_3d",o)} />)}</Question>
    <NumIn label="Total de leads/mês (todas as fontes)" value={d["2_4"]} dk={d["2_4_dk"]} onVal={v=>set("2_4",v)} onDk={v=>set("2_4_dk",v)} hasDk />
    <NumIn label="Investimento total em aquisição/mês" prefix="R$" value={d["2_10"]} dk={d["2_10_dk"]} onVal={v=>set("2_10",v)} onDk={v=>set("2_10_dk",v)} hasDk />

    {hasInd&&<><Sep/><Label color={C.warn}>Indicação</Label>
      <Question q="Fontes identificáveis?">{["Fontes recorrentes","Algumas conheço","Sem padrão"].map(o=><Opt key={o} label={o} active={d["2_5i"]===o} onClick={()=>set("2_5i",o)}/>)}</Question>
      <Question q="Cultiva fontes?">{["Sim, estruturado","De vez em quando","Simplesmente acontecem"].map(o=><Opt key={o} label={o} active={d["2_6i"]===o} onClick={()=>set("2_6i",o)}/>)}</Question>
      <NumIn label="Leads indicação/mês" value={d["2_7"]} dk={d["2_7_dk"]} onVal={v=>set("2_7",v)} onDk={v=>set("2_7_dk",v)} hasDk/>
      <NumIn label="Contratos indicação (3m)" value={d["2_8i"]} dk={d["2_8i_dk"]} onVal={v=>set("2_8i",v)} onDk={v=>set("2_8i_dk",v)} hasDk/>
      <NumIn label="Ticket indicação (se diferente)" prefix="R$" value={d["2_9i"]} onVal={v=>set("2_9i",v)}/>
      <NumIn label="Gasto/mês em fontes" prefix="R$" value={d["2_10i"]} dk={d["2_10i_dk"]} onVal={v=>set("2_10i",v)} onDk={v=>set("2_10i_dk",v)} hasDk/>
      <Card><Label>Indicação</Label>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:8,marginBottom:8}}>
          {m.ind.pct!=null&&<Metric label="% leads" value={fP(m.ind.pct)} color={m.ind.pct>70?C.warn:C.teal}/>}
          {m.ind.roi!=null&&<Metric label="ROI" value={`${m.ind.roi.toFixed(1)}x`} color={m.ind.roi>=2?C.success:C.warn}/>}
        </div>
        {m.ind.pct>70&&<Insight icon="⚠️" type="warn">Alta concentração ({fP(m.ind.pct)}). Não escalável.</Insight>}
        {!has(d,"2_8i")&&<Insight icon="📋" type="info">Contratos de indicação não mapeados — rastrear para calcular ROI real.</Insight>}
      </Card>
    </>}

    {hasTP&&<><Sep/><Label color={C.info}>Tráfego Pago</Label>
      <Question q="Situação atual">{["Rodo continuamente","Rodo esporádico","Já tentei mas parei"].map(o=><Opt key={o} label={o} active={d["2_11t"]===o} onClick={()=>set("2_11t",o)}/>)}</Question>
      {d["2_11t"]?.includes("parei")&&<Question q="Por que?">{["Leads não serviam","Caro demais","Não sabia otimizar","Outro"].map(o=><Opt key={o} label={o} active={d["2_12t"]===o} onClick={()=>set("2_12t",o)}/>)}</Question>}
      {tpAtivo&&<>
        <NumIn label="Investimento/mês" prefix="R$" value={d["2_14t"]} onVal={v=>set("2_14t",v)}/>
        <NumIn label="Leads de tráfego/mês" value={d["2_15t"]} dk={d["2_15t_dk"]} onVal={v=>set("2_15t",v)} onDk={v=>set("2_15t_dk",v)} hasDk/>
        <NumIn label="Contratos de tráfego/mês" value={d["2_16t"]} dk={d["2_16t_dk"]} onVal={v=>set("2_16t",v)} onDk={v=>set("2_16t_dk",v)} hasDk/>
        <NumIn label="Valor contratos tráfego/mês" prefix="R$" value={d["2_17t"]} dk={d["2_17t_dk"]} onVal={v=>set("2_17t",v)} onDk={v=>set("2_17t_dk",v)} hasDk/>
      </>}
      <Card><Label>Tráfego</Label>
        {d["2_11t"]?.includes("parei")?<Insight icon="🔍" type="info">{d["2_12t"]?.includes("não serviam")?"Leads 'que não serviam' = problema de qualificação, não do tráfego.":"Reavaliar com processo comercial estruturado."}</Insight>
        :<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:8}}>
          {m.tp.roas!=null&&<Metric label="ROAS" value={`${m.tp.roas.toFixed(1)}x`} color={m.tp.roas>=3?C.success:C.warn} sub={`bench: ≥${BENCH.roas}x`}/>}
          {m.tp.roi!=null&&<Metric label="ROI" value={`${m.tp.roi.toFixed(1)}x`} color={m.tp.roi>=2?C.success:C.warn}/>}
        </div>}
        {!has(d,"2_17t")&&tpAtivo&&<Insight icon="📋" type="info">Valor dos contratos de tráfego não mapeado — impossível calcular ROAS.</Insight>}
      </Card>
    </>}

    {hasEv&&<><Sep/><Label color={C.success}>Eventos</Label>
      <Question q="Frequência">{["Semanal","Mensal","Trimestral","Esporádico"].map(o=><Opt key={o} label={o} active={d["2_18e"]===o} onClick={()=>set("2_18e",o)}/>)}</Question>
      <NumIn label="Gasto/evento" prefix="R$" value={d["2_19e"]} onVal={v=>set("2_19e",v)}/>
      <NumIn label="Contatos/evento" value={d["2_20e"]} dk={d["2_20e_dk"]} onVal={v=>set("2_20e",v)} onDk={v=>set("2_20e_dk",v)} hasDk/>
      <NumIn label="Contratos eventos (3m)" value={d["2_21e"]} dk={d["2_21e_dk"]} onVal={v=>set("2_21e",v)} onDk={v=>set("2_21e_dk",v)} hasDk/>
      <NumIn label="Valor contratos eventos (3m)" prefix="R$" value={d["2_22e"]} dk={d["2_22e_dk"]} onVal={v=>set("2_22e",v)} onDk={v=>set("2_22e_dk",v)} hasDk/>
      <Question q="Pós-evento?">{["Cadência estruturada","Follow-up informal","Lista/planilha","Nada"].map(o=><Opt key={o} label={o} active={d["2_23e"]===o} onClick={()=>set("2_23e",o)}/>)}</Question>
      {m.ev.roi!=null&&<Card><Label>Eventos</Label><Metric label="ROI" value={`${m.ev.roi.toFixed(1)}x`} color={m.ev.roi>=2?C.success:C.warn}/></Card>}
    </>}

    {hasOrg&&<><Sep/><Label color={C.success}>Orgânico</Label>
      <Question q="Frequência">{["Diário","Semanal","Esporádico","Raramente"].map(o=><Opt key={o} label={o} active={d["2_24o"]===o} onClick={()=>set("2_24o",o)}/>)}</Question>
      <Question q="Gera leads?">{["Sim, regularmente","Às vezes","Não sei/nunca"].map(o=><Opt key={o} label={o} active={d["2_25og"]===o} onClick={()=>set("2_25og",o)}/>)}</Question>
      {d["2_25og"]&&!d["2_25og"]?.includes("nunca")&&<><NumIn label="Leads orgânicos/mês" value={d["2_26o"]} dk={d["2_26o_dk"]} onVal={v=>set("2_26o",v)} onDk={v=>set("2_26o_dk",v)} hasDk/><NumIn label="Contratos orgânicos/mês" value={d["2_26oc"]} dk={d["2_26oc_dk"]} onVal={v=>set("2_26oc",v)} onDk={v=>set("2_26oc_dk",v)} hasDk/></>}
    </>}

    {hasProsp&&<><Sep/><Label color={C.info}>Prospecção Ativa</Label>
      <Question q="Frequência">{["Diário com meta","Vezes/semana","Quando sobra tempo"].map(o=><Opt key={o} label={o} active={d["2_28p"]===o} onClick={()=>set("2_28p",o)}/>)}</Question>
      <Question q="Scripts?">{["Sim, uso consistente","Tenho algo","Não"].map(o=><Opt key={o} label={o} active={d["2_29p"]===o} onClick={()=>set("2_29p",o)}/>)}</Question>
      <NumIn label="Abordagens/semana" value={d["2_30p"]} onVal={v=>set("2_30p",v)}/>
      <NumIn label="Respostas positivas/sem" value={d["2_31p"]} dk={d["2_31p_dk"]} onVal={v=>set("2_31p",v)} onDk={v=>set("2_31p_dk",v)} hasDk/>
      <NumIn label="Custo ferramentas/mês" prefix="R$" value={d["2_31pa"]} dk={d["2_31pa_dk"]} onVal={v=>set("2_31pa",v)} onDk={v=>set("2_31pa_dk",v)} hasDk/>
      <NumIn label="Contratos prospecção (3m)" value={d["2_31pb"]} dk={d["2_31pb_dk"]} onVal={v=>set("2_31pb",v)} onDk={v=>set("2_31pb_dk",v)} hasDk/>
    </>}

    {hasPar&&<><Sep/><Label color={C.success}>Parcerias</Label>
      <NumIn label="Investimento/mês" prefix="R$" value={d["2_33r"]} dk={d["2_33r_dk"]} onVal={v=>set("2_33r",v)} onDk={v=>set("2_33r_dk",v)} hasDk/>
      <NumIn label="Leads parcerias/mês" value={d["2_34r"]} dk={d["2_34r_dk"]} onVal={v=>set("2_34r",v)} onDk={v=>set("2_34r_dk",v)} hasDk/>
      <NumIn label="Contratos parcerias (3m)" value={d["2_35r"]} dk={d["2_35r_dk"]} onVal={v=>set("2_35r",v)} onDk={v=>set("2_35r_dk",v)} hasDk/>
      <NumIn label="Valor contratos parcerias (3m)" prefix="R$" value={d["2_36r"]} dk={d["2_36r_dk"]} onVal={v=>set("2_36r",v)} onDk={v=>set("2_36r_dk",v)} hasDk/>
      <Question q="Ticket parcerias vs outros?">{["Mesmo","Tende menor","Tende maior"].map(o=><Opt key={o} label={o} active={d["2_36rt"]===o} onClick={()=>set("2_36rt",o)}/>)}</Question>
    </>}

    <Sep/><Question q="Como um cliente chega até o escritório hoje?"><TextArea value={d["2_open"]} onChange={v=>set("2_open",v)}/></Question>
    <Card glow><Label>Consolidado · Demanda</Label>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10}}>
        <Metric label="Leads/mês" value={has(d,"2_4")?fN(gn(d,"2_4")):"—"}/><Metric label="Canais" value={channels.length}/>
        {m.cplGeral!=null&&<Metric label="CPL" value={fR(m.cplGeral)}/>}
      </div>
    </Card>
    <ScoreBar score={scores[1]} suggested={sugScore(1,d)} onChange={v=>setS(1,v)}/>
  </>;
}

export function RenderD3({ d, set, scores, setS, m }) {
  const hasCRM = d["3_8"]?.includes("CRM");
  return <>
    <Label>Dimensão 3 de 6</Label><Heading sub={DIM_Q[2]}>{DIM[2]}</Heading>
    <Label color={C.slate}>Prospecção Pré-Reunião</Label>
    <Question q="Tempo até primeiro contato?">{["Processo automático","Menos de 5 minutos","Mesmo dia, horas","Pode levar 1+ dia","Sem padrão"].map(o=><Opt key={o} label={o} active={d["3_1s"]===o} onClick={()=>set("3_1s",o)}/>)}</Question>
    <Question q="Lead não responde, o que acontece?">{["Sequência definida","1-2 tentativas sem padrão","Registrada, quando lembra tenta","Geralmente desiste"].map(o=><Opt key={o} label={o} active={d["3_2c"]===o} onClick={()=>set("3_2c",o)}/>)}</Question>
    <Question q="Tentativas antes de desistir?">{["1-2","3-5","6+","Sem padrão"].map(o=><Opt key={o} label={o} active={d["3_3t"]===o} onClick={()=>set("3_3t",o)}/>)}</Question>
    <Question q="Quem filtra antes do sócio?">{["Automação/formulário","Outra pessoa","Sócio é primeiro de todos"].map(o=><Opt key={o} label={o} active={d["3_4f"]===o} onClick={()=>set("3_4f",o)}/>)}</Question>
    <Sep/><Label color={C.slate}>Qualificação</Label>
    <Question q="Critérios para avaliar lead?">{["Claros e documentados","Noção geral","Atende todo mundo"].map(o=><Opt key={o} label={o} active={d["3_5"]===o} onClick={()=>set("3_5",o)}/>)}</Question>
    <Question q="Diferencia elegibilidade de viabilidade?">{["Sim, filtros diferentes","Faz jurídica, não comercial","Sem distinção"].map(o=><Opt key={o} label={o} active={d["3_6e"]===o} onClick={()=>set("3_6e",o)}/>)}</Question>
    <Question q="Etapas definidas?">{["Sim com critérios de passagem","Gerais sem critérios","Cada caso diferente"].map(o=><Opt key={o} label={o} active={d["3_7et"]===o} onClick={()=>set("3_7et",o)}/>)}</Question>
    <Sep/><Label color={C.slate}>Pipeline</Label>
    <Question q="Usa CRM?">{["CRM configurado e usado","CRM inconsistente","Planilha","WhatsApp e memória"].map(o=><Opt key={o} label={o} active={d["3_8"]===o} onClick={()=>set("3_8",o)}/>)}</Question>
    {hasCRM&&<><Question q="Pipeline reflete etapas reais?">{["Sim","Parcialmente","Desconfigurado"].map(o=><Opt key={o} label={o} active={d["3_9crm"]===o} onClick={()=>set("3_9crm",o)}/>)}</Question><Question q="Registra interações?">{["Sim, rotina","Às vezes","Raramente"].map(o=><Opt key={o} label={o} active={d["3_10crm"]===o} onClick={()=>set("3_10crm",o)}/>)}</Question></>}
    <Question q="Sabe quantas oportunidades ativas?">{["Sim, tempo real","Mais ou menos","Sem visão"].map(o=><Opt key={o} label={o} active={d["3_11v"]===o} onClick={()=>set("3_11v",o)}/>)}</Question>
    <Sep/><NumIn label="Leads que chegaram a diagnóstico/mês" value={d["3_13"]} dk={d["3_13_dk"]} onVal={v=>set("3_13",v)} onDk={v=>set("3_13_dk",v)} hasDk/>
    <NumIn label="Propostas enviadas/mês" value={d["3_14"]} dk={d["3_14_dk"]} onVal={v=>set("3_14",v)} onDk={v=>set("3_14_dk",v)} hasDk/>
    <NumIn label="% leads sem perfil" value={d["3_15"]} dk={d["3_15_dk"]} onVal={v=>set("3_15",v)} onDk={v=>set("3_15_dk",v)} suffix="%" hasDk/>
    <Question q="Passo a passo quando chega lead:"><TextArea value={d["3_open"]} onChange={v=>set("3_open",v)}/></Question>
    <Card glow><Label>Mini-Diagnóstico · Qualificação</Label>
      {d["3_1s"]&&<Insight icon="⏱️" type={d["3_1s"]?.includes("5 min")||d["3_1s"]?.includes("automático")?"success":"warn"}>{d["3_1s"]?.includes("5 min")||d["3_1s"]?.includes("automático")?"Tempo ideal. Leads em <5min têm 21x mais chance de conversão. 78% compram de quem responde primeiro.":d["3_1s"]?.includes("horas")?"Horas de delay. Probabilidade cai 100x entre 5min e 30min. 78% compram do primeiro a responder.":"1+ dia. 78% dos clientes compram de quem responde primeiro — não do melhor, do mais rápido."}</Insight>}
      {d["3_2c"]?.includes("desiste")&&<Insight icon="🔄" type="warn">Desiste na primeira. 80% dos fechamentos acontecem após o 5º contato.</Insight>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10}}>
        <Metric label="Lead→Diagnóstico" value={fP(m.txLeadDiag)} sub={`bench: ${BENCH.lq.lo}-${BENCH.lq.hi}%`}/>
        <Metric label="Diagnóstico→Proposta" value={fP(m.txDiagProp)} sub={`bench: ${BENCH.qo.lo}-${BENCH.qo.hi}%`}/>
      </div>
    </Card>
    <ScoreBar score={scores[2]} suggested={sugScore(2,d)} onChange={v=>setS(2,v)}/>
  </>;
}

export function RenderD4({ d, set, scores, setS, m }) {
  const hasReuniao = d["4_1c"]?.includes("dedicada");
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };
  return <>
    <Label>Dimensão 4 de 6</Label><Heading sub={DIM_Q[3]}>{DIM[3]}</Heading>
    <Question q="Como acontece a conversa?">{["Reunião dedicada (agendada)","WhatsApp/telefone conforme avança","Às vezes agendo, às vezes mensagem","Não tem momento específico"].map(o=><Opt key={o} label={o} active={d["4_1c"]===o} onClick={()=>set("4_1c",o)}/>)}</Question>
    {hasReuniao&&<><Question q="Por onde?">{["Presencial","Videocall","Telefone","WhatsApp"].map(o=><MultiOpt key={o} label={o} active={(d["4_2ch"]||[]).includes(o)} onClick={()=>toggle("4_2ch",o)}/>)}</Question><Question q="Como agenda?">{["Link (Calendly)","Alguém agenda","Sócio agenda","Quando dá"].map(o=><Opt key={o} label={o} active={d["4_3ag"]===o} onClick={()=>set("4_3ag",o)}/>)}</Question></>}
    {!hasReuniao&&d["4_1c"]&&<Insight icon="💡" type="warn">Sem reunião dedicada. Estruturar momento de diagnóstico aumenta fechamento.</Insight>}
    <Sep/>
    <Question q="Roteiro de diagnóstico?">{["Roteiro com etapas claras","Ideia geral","Improvisado"].map(o=><Opt key={o} label={o} active={d["4_4"]===o} onClick={()=>set("4_4",o)}/>)}</Question>
    <Question q="Proposta padronizada?">{["Modelo padrão","Base, cada uma diferente","Do zero"].map(o=><Opt key={o} label={o} active={d["4_5"]===o} onClick={()=>set("4_5",o)}/>)}</Question>
    <Question q="Pitch claro em 2 min?">{["Sim, consistente","Depende do dia","Sem discurso"].map(o=><Opt key={o} label={o} active={d["4_6p"]===o} onClick={()=>set("4_6p",o)}/>)}</Question>
    <Question q="Objeções mapeadas?">{["Com respostas prontas","Sabe quais, sem respostas","Não pensou"].map(o=><Opt key={o} label={o} active={d["4_7o"]===o} onClick={()=>set("4_7o",o)}/>)}</Question>
    <Question q="Follow-up pós-proposta?">{["Cadência definida","Sem estrutura","Registrada, quando lembra","Não faz"].map(o=><Opt key={o} label={o} active={d["4_8"]===o} onClick={()=>set("4_8",o)}/>)}</Question>
    <Question q="Fecha na 1ª conversa?">{[">70%","30-70%","<30%"].map(o=><Opt key={o} label={o} active={d["4_9f"]===o} onClick={()=>set("4_9f",o)}/>)}</Question>
    <Sep/>
    <NumIn label="Contratos (3 meses)" value={d["4_10"]} onVal={v=>set("4_10",v)}/>
    <NumIn label="Propostas (3 meses)" value={d["4_11"]} onVal={v=>set("4_11",v)}/>
    <NumIn label="Tempo até assinatura" value={d["4_12"]} dk={d["4_12_dk"]} onVal={v=>set("4_12",v)} onDk={v=>set("4_12_dk",v)} suffix="dias" hasDk/>
    <Question q="Motivos de perda (até 3)">{["Preço","Sem resposta","Já tem advogado","Não entendeu valor","Timing","Concorrência","Não acompanho"].map(o=><MultiOpt key={o} label={o} active={(d["4_13m"]||[]).includes(o)} onClick={()=>toggle("4_13m",o)}/>)}</Question>
    <Question q="Último que não fechou — o que houve?"><TextArea value={d["4_open"]} onChange={v=>set("4_open",v)}/></Question>
    <Card glow><Label>Mini-Diagnóstico · Conversão</Label>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10,marginBottom:12}}>
        <Metric label="Prop→Contrato" value={fP(m.txPropContr)} sub={`bench: ${BENCH.os.lo}-${BENCH.os.hi}%`}/>
        {m.convGeral!=null&&<Metric label="End-to-end" value={fP(m.convGeral)} sub={`bench: ${BENCH.e2e.lo}-${BENCH.e2e.hi}%`} color={m.convGeral>=BENCH.e2e.hi?C.success:m.convGeral>=BENCH.e2e.lo?C.warn:C.error}/>}
        <Metric label="Ciclo" value={m.ciclo!=null?`${fN(m.ciclo)}d`:"—"}/>
      </div>
      {(d["4_13m"]||[]).includes("Não acompanho")&&<Insight icon="📋" type="warn">Motivos de perda não mapeados — cada "não" sem registro é lição perdida.</Insight>}
    </Card>
    <ScoreBar score={scores[3]} suggested={sugScore(3,d)} onChange={v=>setS(3,v)}/>
  </>;
}

export function RenderD5({ d, set, scores, setS, m }) {
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };
  return <>
    <Label>Dimensão 5 de 6</Label><Heading sub={DIM_Q[4]}>{DIM[4]}</Heading>
    <Question q="Acompanha métricas?">{["Revisamos semanal/mensalmente","De vez em quando","Não acompanhamos"].map(o=><Opt key={o} label={o} active={d["5_1"]===o} onClick={()=>set("5_1",o)}/>)}</Question>
    <Question q="Quais sabe HOJE?">{["Honorários/mês","Contratos/mês","Leads/mês","Investimento","Conversão","Tempo fechamento"].map(o=><MultiOpt key={o} label={o} active={(d["5_2"]||[]).includes(o)} onClick={()=>toggle("5_2",o)}/>)}</Question>
    <Question q="Dashboard?">{["Atualizado","Desatualizado","Não temos"].map(o=><Opt key={o} label={o} active={d["5_3"]===o} onClick={()=>set("5_3",o)}/>)}</Question>
    <Question q="Decisões baseadas em?">{["Dados concretos","Intuição","Recomendação","Vai acontecendo"].map(o=><Opt key={o} label={o} active={d["5_4"]===o} onClick={()=>set("5_4",o)}/>)}</Question>
    <Question q="Análise periódica?">{["Rotina semanal/mensal","De vez em quando","Não faz"].map(o=><Opt key={o} label={o} active={d["5_5"]===o} onClick={()=>set("5_5",o)}/>)}</Question>
    <Sep/>
    <NumIn label="Honorários — mês atual" prefix="R$" value={d["5_6a"]} dk={d["5_6a_dk"]} onVal={v=>set("5_6a",v)} onDk={v=>set("5_6a_dk",v)} hasDk/>
    <NumIn label="Mês anterior" prefix="R$" value={d["5_6b"]} dk={d["5_6b_dk"]} onVal={v=>set("5_6b",v)} onDk={v=>set("5_6b_dk",v)} hasDk/>
    <NumIn label="2 meses atrás" prefix="R$" value={d["5_6c"]} dk={d["5_6c_dk"]} onVal={v=>set("5_6c",v)} onDk={v=>set("5_6c_dk",v)} hasDk/>
    <NumIn label="% novos clientes" value={d["5_7n"]} dk={d["5_7n_dk"]} onVal={v=>set("5_7n",v)} onDk={v=>set("5_7n_dk",v)} suffix="%" hasDk/>
    <Question q="Como sabe se está bem ou mal?"><TextArea value={d["5_open"]} onChange={v=>set("5_open",v)}/></Question>
    <Card glow><Label>Consciência de Dados</Label>
      <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:12}}>
        <div style={{width:64,height:64,borderRadius:"50%",border:`3px solid ${m.consc>=70?C.success:m.consc>=40?C.warn:C.error}`,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"1.1rem"}}>{m.consc.toFixed(0)}%</span></div>
        <div><p style={{fontWeight:600}}>Dos indicadores numéricos, {m.consc.toFixed(0)}% respondidos.</p><p style={{fontSize:"0.78rem",color:C.muted}}>Cada "não sei" que virar dado é visibilidade ganha.</p></div>
      </div>
      {m.tend.length>=2&&<ResponsiveContainer width="100%" height={90}><BarChart data={m.tend.map((v,i)=>({m:["2m","Ant","Atual"][i],v}))}><XAxis dataKey="m" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/><YAxis tick={{fill:C.slate,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/><Bar dataKey="v" radius={[4,4,0,0]}>{m.tend.map((_,i)=><Cell key={i} fill={i===m.tend.length-1?C.teal:C.light}/>)}</Bar></BarChart></ResponsiveContainer>}
    </Card>
    <ScoreBar score={scores[4]} suggested={sugScore(4,d)} onChange={v=>setS(4,v)}/>
  </>;
}

export function RenderD6({ d, set, scores, setS, m }) {
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };
  return <>
    <Label>Dimensão 6 de 6</Label><Heading sub={DIM_Q[5]}>{DIM[5]}</Heading>
    <Question q="Quem atua no comercial?">{["Apenas sócio(s)","Advogados sem processo","Alguém dedicado","Terceirizado"].map(o=><MultiOpt key={o} label={o} active={(d["6_1"]||[]).includes(o)} onClick={()=>toggle("6_1",o)}/>)}</Question>
    <Question q="Sócio 2 semanas fora?">{["Para tudo","Sem qualidade","Menos eficiência","Normal"].map(o=><Opt key={o} label={o} active={d["6_2"]===o} onClick={()=>set("6_2",o)}/>)}</Question>
    <Question q="Processos documentados?">{["Playbooks","Parcialmente","Na cabeça"].map(o=><Opt key={o} label={o} active={d["6_3"]===o} onClick={()=>set("6_3",o)}/>)}</Question>
    <Question q="Rotinas de gestão?">{["Pipeline semanal, metas","Reuniões sob demanda","Não temos"].map(o=><Opt key={o} label={o} active={d["6_4"]===o} onClick={()=>set("6_4",o)}/>)}</Question>
    <Question q="Automação?">{["Automações CRM, templates","Ferramentas sem automação","Não usa"].map(o=><Opt key={o} label={o} active={d["6_5"]===o} onClick={()=>set("6_5",o)}/>)}</Question>
    <Question q="Busca ativa ou espera?">{["Ativo — busca proativa regular","Misto — ações pontuais","Passivo — espera chegar"].map(o=><Opt key={o} label={o} active={d["6_6"]===o} onClick={()=>set("6_6",o)}/>)}</Question>
    <Question q="Se leads dobrassem, capacidade comercial?">{["Sim","Parcialmente","No limite","Não sei"].map(o=><Opt key={o} label={o} active={d["6_7"]===o} onClick={()=>set("6_7",o)}/>)}</Question>
    <Sep/>
    <NumIn label="Orçamento estrutura" prefix="R$" suffix="/mês" value={d["6_8"]} dk={d["6_8_dk"]} onVal={v=>set("6_8",v)} onDk={v=>set("6_8_dk",v)} hasDk/>
    <NumIn label="Orçamento marketing" prefix="R$" suffix="/mês" value={d["6_9"]} dk={d["6_9_dk"]} onVal={v=>set("6_9",v)} onDk={v=>set("6_9_dk",v)} hasDk/>
    <NumIn label="Custo operacional mensal" prefix="R$" value={d["6_10"]} dk={d["6_10_dk"]} onVal={v=>set("6_10",v)} onDk={v=>set("6_10_dk",v)} hasDk/>
    <Question q="Mudaria uma coisa na operação?"><TextArea value={d["6_open"]} onChange={v=>set("6_open",v)}/></Question>
    <Card glow><Label>Mini-Diagnóstico · Operação</Label>
      {d["6_2"]&&<Insight icon={d["6_2"]?.includes("Para")?"🚨":"💡"} type={d["6_2"]?.includes("Para")?"warn":"info"}>{d["6_2"]?.includes("Para")?"Sócio sai, para tudo.":d["6_2"]?.includes("Menos")?"Continua com menos eficiência.":"Funciona sem sócio."}</Insight>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10}}>
        {m.margem!=null&&<Metric label="Margem" value={fP(m.margem)} color={m.margem>=30?C.success:m.margem>=10?C.warn:C.error}/>}
        {m.capT!=null&&<Metric label="Cap. investimento" value={fP(m.capT)} sub="% faturamento"/>}
      </div>
    </Card>
    <ScoreBar score={scores[5]} suggested={sugScore(5,d)} onChange={v=>setS(5,v)}/>
  </>;
}

export function RenderConsolidado({ d, scores, m, activeRound, roundsData, mesaStep, setMesaStep, saveDiag, onBack }) {
  const sorted = DIM.map((name, i) => ({ name, score: scores[i], i })).sort((a, b) => a.score - b.score);
  const avg = scores.reduce((a, b) => a + b, 0) / 6;
  const compRounds = Object.keys(roundsData).filter(r => r !== activeRound && roundsData[r]);
  const comp = compRounds.map(r => ({ r, s: roundsData[r].scores }));
  const leads = gn(d, "2_4");
  const channels = d["2_1"] || [];
  const hasInd = channels.includes("Indicação"), hasTP = channels.includes("Tráfego pago") && d["2_11t"] && !d["2_11t"]?.includes("parei");
  const hasEv = channels.includes("Eventos e networking"), hasProsp = channels.includes("Prospecção ativa"), hasPar = channels.includes("Parcerias");
  const funnel = [{ name: "Leads", vol: leads, rate: null }, { name: "Diagnóstico", vol: gn(d, "3_13"), rate: m.txLeadDiag }, { name: "Proposta", vol: gn(d, "3_14"), rate: m.txDiagProp }, { name: "Contrato", vol: gn(d, "4_10") != null ? gn(d, "4_10") / 3 : null, rate: m.txPropContr }];
  const benchF = [{ rate: null }, { rate: BENCH.lq.hi }, { rate: BENCH.qo.hi }, { rate: BENCH.os.hi }];

  return <>
    <div style={{ textAlign: "center", marginBottom: 24 }}>
      <Label>Resultado Completo</Label>
      <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.8rem", fontWeight: 700 }}>Raio-X da Operação</h1>
      <p style={{ color: C.muted, fontSize: "0.85rem" }}>{RL[activeRound]} · {new Date().toLocaleDateString("pt-BR")}</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12 }} className="no-print">
        <Btn primary onClick={saveDiag}>Salvar</Btn>
        <Btn onClick={() => window.print()}>PDF</Btn>
        <Btn onClick={onBack}>Voltar</Btn>
      </div>
    </div>

    <Card><Label>Radar de Maturidade</Label>
      <ResponsiveContainer width="100%" height={300}><RadarChart data={DIM.map((dim, i) => { const p = { dim: dim.split(" ")[0], atual: scores[i] }; comp.forEach(c => { p[RL[c.r]] = c.s[i]; }); return p; })}><PolarGrid stroke={C.border} /><PolarAngleAxis dataKey="dim" tick={{ fill: C.muted, fontSize: 10 }} /><PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fill: C.slate, fontSize: 9 }} /><Radar name={RL[activeRound]} dataKey="atual" stroke={C.teal} fill={C.teal} fillOpacity={0.2} strokeWidth={2} />{comp.map(c => <Radar key={c.r} name={RL[c.r]} dataKey={RL[c.r]} stroke={C.muted} fill="none" strokeWidth={1} strokeDasharray="5 5" />)}{comp.length > 0 && <Legend wrapperStyle={{ fontSize: 10 }} />}</RadarChart></ResponsiveContainer>
      <div style={{ textAlign: "center" }}><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2.2rem", fontWeight: 700, color: C.teal }}>{avg.toFixed(1)}</span><span style={{ color: C.muted }}> /5</span></div>
    </Card>

    <Card><Label>Funil · Benchmarks</Label><FunnelViz stages={funnel} benchStages={benchF} />{m.convGeral != null && <Insight icon="📊" type={m.convGeral >= BENCH.e2e.lo ? "success" : "warn"}>Conversão end-to-end: {fP(m.convGeral)}. Benchmark: {BENCH.e2e.lo}-{BENCH.e2e.hi}%.</Insight>}</Card>

    {m.mesa && <Card>
      <Label>Potencial Inexplorado</Label>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }} className="no-print">{["Onde você está", "O que é possível", "Potencial completo"].map((t, i) => <button key={i} onClick={() => setMesaStep(i)} style={{ flex: 1, padding: "0.5rem", borderRadius: 8, border: `1px solid ${mesaStep === i ? C.teal : C.border}`, background: mesaStep === i ? `${C.teal}12` : "transparent", color: mesaStep === i ? C.teal : C.muted, fontSize: "0.73rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{t}</button>)}</div>
      {mesaStep === 0 && <div style={{ animation: "fadeIn 0.5s" }}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}><Metric label="Leads/mês" value={fN(leads)} big /><Metric label="Conversão" value={fP(m.mesa.convAtual)} color={C.warn} big /><Metric label="Contratos/mês" value={fN(m.mesa.contrAtual)} big /></div><div style={{ textAlign: "center", padding: "1rem", background: C.navy, borderRadius: 10 }}><p style={{ color: C.slate, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Receita contratada mensal</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2rem", fontWeight: 700 }}>{fR(m.mesa.contrAtual * m.tick)}</p></div></div>}
      {mesaStep === 1 && <div style={{ animation: "fadeIn 0.5s" }}><p style={{ color: C.muted, fontSize: "0.82rem", marginBottom: 12 }}>Otimizando para o benchmark:</p><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><Card glow style={{ textAlign: "center", marginBottom: 0 }}><p style={{ fontSize: "0.65rem", fontWeight: 700, color: C.slate, letterSpacing: "0.1em", textTransform: "uppercase" }}>Eficiência</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.5rem", fontWeight: 700, color: C.teal }}>+{fR(Math.max(0, m.mesa.eficiencia))}</p><p style={{ fontSize: "0.7rem", color: C.muted }}>/mês mesmos leads</p></Card><Card glow style={{ textAlign: "center", marginBottom: 0 }}><p style={{ fontSize: "0.65rem", fontWeight: 700, color: C.slate, letterSpacing: "0.1em", textTransform: "uppercase" }}>Escala</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.5rem", fontWeight: 700, color: C.teal }}>+{fR(Math.max(0, m.mesa.escala))}</p><p style={{ fontSize: "0.7rem", color: C.muted }}>volume 3x</p></Card></div></div>}
      {mesaStep === 2 && <div style={{ animation: "fadeIn 0.5s", textAlign: "center" }}><div style={{ padding: "2rem", background: `linear-gradient(135deg,${C.mid},${C.tealBg})`, borderRadius: 16, marginBottom: 16 }}><p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: C.teal, marginBottom: 8 }}>Potencial mensal</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2.8rem", fontWeight: 700, lineHeight: 1 }}>{fR(m.mesa.total)}</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.1rem", color: C.muted, marginTop: 8 }}>{fR(m.mesa.total * 12)} /ano</p></div><p style={{ fontSize: "0.82rem", color: C.muted, fontStyle: "italic" }}>Esse é o potencial que vamos construir juntos.</p></div>}
    </Card>}

    <Card><Label>Maiores Oportunidades</Label>{sorted.slice(0, 3).map((g, i) => { const c = g.score <= 2 ? C.error : g.score <= 3 ? C.warn : C.success; return <div key={g.i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "0.8rem 1rem", background: C.mid, borderRadius: 10, borderLeft: `3px solid ${c}`, marginBottom: 8 }}><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.5rem", color: C.teal }}>{i + 1}</span><div style={{ flex: 1 }}><p style={{ fontWeight: 600 }}>{g.name}</p><p style={{ fontSize: "0.75rem", color: C.muted }}>{SL[g.score]} ({g.score}/5)</p></div><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.3rem", color: c }}>{g.score}</span></div>; })}</Card>

    {m.acoes.length > 0 && <Card glow><Label>Ações Roadmap</Label>{m.acoes.map((a, i) => <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6 }}><span style={{ color: C.teal, fontWeight: 700 }}>→</span><p style={{ fontSize: "0.82rem", color: C.muted }}>{a}</p></div>)}</Card>}

    <Card><Label>ROI por Canal</Label>
      <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.78rem" }}><thead><tr style={{ borderBottom: `1px solid ${C.border}` }}>{["Canal", "CPL", "CAC", "ROI"].map(h => <th key={h} style={{ padding: "0.5rem", textAlign: "left", color: C.slate, fontWeight: 600 }}>{h}</th>)}</tr></thead><tbody>
        {[hasInd && ["Indicação", m.ind.cpl, m.ind.cac, m.ind.roi], hasTP && ["Tráfego", m.tp.cpl, m.tp.cac, m.tp.roi], hasEv && ["Eventos", m.ev.cpl, m.ev.cac, m.ev.roi], hasProsp && ["Prospecção", null, m.prosp.cac, m.prosp.roi], hasPar && ["Parcerias", m.par.cpl, m.par.cac, m.par.roi]].filter(Boolean).map(([nm, cpl, cac, roi]) => <tr key={nm} style={{ borderBottom: `1px solid ${C.border}` }}><td style={{ padding: "0.5rem", color: C.white, fontWeight: 500 }}>{nm}</td><td style={{ padding: "0.5rem", color: C.muted }}>{fR(cpl)}</td><td style={{ padding: "0.5rem", color: C.muted }}>{fR(cac)}</td><td style={{ padding: "0.5rem", color: roi != null ? (roi >= 2 ? C.success : roi >= 0 ? C.warn : C.error) : C.muted, fontWeight: 700 }}>{roi != null ? `${roi.toFixed(1)}x` : "—"}</td></tr>)}
      </tbody></table></div>
    </Card>

    <Card glow><Label>Consciência de Dados</Label>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}><div style={{ width: 60, height: 60, borderRadius: "50%", border: `3px solid ${m.consc >= 70 ? C.success : m.consc >= 40 ? C.warn : C.error}`, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700 }}>{m.consc.toFixed(0)}%</span></div><p style={{ fontSize: "0.82rem", color: C.muted }}>{m.naoSei > 0 ? `${m.naoSei} indicadores sem resposta.` : "Todos respondidos."}</p></div>
    </Card>

    {comp.length > 0 && <Card><Label>Evolução</Label>{comp.map(c => <div key={c.r} style={{ marginBottom: 12 }}><p style={{ fontWeight: 600, fontSize: "0.85rem", marginBottom: 6 }}>{RL[c.r]} → {RL[activeRound]}</p>{DIM.map((nm, i) => { const diff = scores[i] - c.s[i]; return diff !== 0 ? <span key={i} style={{ display: "inline-block", margin: "0 4px 4px 0", fontSize: "0.72rem", padding: "2px 8px", borderRadius: 4, background: diff > 0 ? `${C.success}15` : `${C.error}15`, color: diff > 0 ? C.success : C.error }}>{nm.split(" ")[0]} {diff > 0 ? `+${diff}` : diff}</span> : null; })}</div>)}</Card>}
  </>;
}
