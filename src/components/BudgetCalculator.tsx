import { useState, useEffect } from 'react';
import { SERVICES_DATA } from '../data';
import { CalculationInput, EstimationResult } from '../types';
import { 
  Calculator, CheckCircle, ArrowRight, ClipboardCheck, Info, Sparkles, 
  Settings, Server, Users, Calendar, AlertCircle
} from 'lucide-react';

interface BudgetCalculatorProps {
  onExportToContact: (brief: string, budgetRange: string) => void;
}

export default function BudgetCalculator({ onExportToContact }: BudgetCalculatorProps) {
  const [inputs, setInputs] = useState<CalculationInput>({
    serviceType: 'data',
    dataVolume: 'medium',
    systemsCount: 3,
    urgency: 'standard',
    slaRequired: 'basic'
  });

  const [estimation, setEstimation] = useState<EstimationResult>({
    minPrice: 0,
    maxPrice: 0,
    minDuration: 0,
    maxDuration: 0,
    recommendedTeam: [],
    keyDeliverables: []
  });

  const [copied, setCopied] = useState(false);

  // Recalculate price ranges and timelines based on selected inputs
  useEffect(() => {
    let basePrice = 8000;
    let baseWeeks = 8;
    
    // 1. Service Type Multipliers & Base Values (in Angolan Kwanzas - Kz)
    if (inputs.serviceType === 'data') {
      basePrice = 10000;
      baseWeeks = 10;
    } else if (inputs.serviceType === 'software') {
      basePrice = 12500;
      baseWeeks = 12;
    } else if (inputs.serviceType === 'bi') {
      basePrice = 8500;
      baseWeeks = 6;
    } else if (inputs.serviceType === 'consulting') {
      basePrice = 9000;
      baseWeeks = 8;
    }

    // 2. Data Volume / Project Scale Multiplier
    let scaleMultiplier = 1.0;
    if (inputs.dataVolume === 'low') scaleMultiplier = 0.8;
    else if (inputs.dataVolume === 'medium') scaleMultiplier = 1.2;
    else if (inputs.dataVolume === 'high') scaleMultiplier = 1.8;
    else if (inputs.dataVolume === 'ultra') scaleMultiplier = 2.8;

    // 3. Systems Count Integration flat fees (in Kz)
    const integrationFee = (inputs.systemsCount - 1) * 500;

    // 4. Urgency Multipliers and timelines adjustment
    let urgencyMultiplier = 1.0;
    let weeksMultiplier = 1.0;
    if (inputs.urgency === 'flexible') {
      urgencyMultiplier = 0.9; // 10% discount for slower delivery
      weeksMultiplier = 1.35;  // 35% more time
    } else if (inputs.urgency === 'express') {
      urgencyMultiplier = 1.35; // 35% premium for expedited delivery
      weeksMultiplier = 0.65;   // 35% less time
    }

    // Calculate Final Estimates
    const totalBaseEst = (basePrice * scaleMultiplier) + integrationFee;
    const finalMinPrice = Math.round((totalBaseEst * urgencyMultiplier) * 0.92);
    const finalMaxPrice = Math.round((totalBaseEst * urgencyMultiplier) * 1.15);

    const calculatedMinWeeks = Math.max(3, Math.round(baseWeeks * weeksMultiplier * 0.85));
    const calculatedMaxWeeks = Math.max(4, Math.round(baseWeeks * weeksMultiplier * 1.15));

    // Dynamic Team recommendation based on project complexity
    const recommendedTeam: string[] = [];
    if (inputs.serviceType === 'data') {
      recommendedTeam.push('1 Arquiteto de Soluções de Dados (Parcial)');
      recommendedTeam.push('1 a 2 Engenheiros de Dados Seniores');
      if (inputs.dataVolume === 'high' || inputs.dataVolume === 'ultra') {
        recommendedTeam.push('1 DevOps / SRE Especialista em Cloud');
      }
      recommendedTeam.push('1 Analista de Qualidade & Testes (QA)');
    } else if (inputs.serviceType === 'software') {
      recommendedTeam.push('1 Product Manager & UX Designer (Parcial)');
      recommendedTeam.push('1 Arquiteto de Software Core');
      recommendedTeam.push('1 a 2 Desenvolvedores Fullstack (React/Node)');
      recommendedTeam.push('1 Engenheiro de QA & Testes');
    } else if (inputs.serviceType === 'bi') {
      recommendedTeam.push('1 Consultor de BI Sênior (Líder)');
      recommendedTeam.push('1 Desenvolvedor ETL / SQL Analytics');
      recommendedTeam.push('1 Designer UI de Dashboards (Parcial)');
    } else {
      recommendedTeam.push('1 Arquiteto de Cloud / SRE Especialista');
      recommendedTeam.push('1 Engenheiro de Automação CI/CD');
    }

    // Dynamic Deliverables Checklist
    const keyDeliverables: string[] = [];
    if (inputs.serviceType === 'data') {
      keyDeliverables.push('Infraestrutura de Data Lake configurada na Nuvem');
      keyDeliverables.push('Pipelines de ETL/Streaming automatizados & documentados');
      keyDeliverables.push('Mecanismo LGPD de mascaramento e criptografia de dados');
      keyDeliverables.push('Painel de Monitoramento active de Pipelines no Airflow');
    } else if (inputs.serviceType === 'software') {
      keyDeliverables.push('Protótipo interativo de UI/UX aprovado');
      keyDeliverables.push('Aplicação Web React com design responsivo');
      keyDeliverables.push('API RESTful modular com documentação Swagger/OpenAPI');
      keyDeliverables.push('Sistemas integrados de Autenticação JWT e RBAC');
    } else if (inputs.serviceType === 'bi') {
      keyDeliverables.push('Modelagem analítica das tabelas de negócio (Data Marts)');
      keyDeliverables.push('Dashboards interativos executivos homologados');
      keyDeliverables.push('Relatórios automáticos agendados via Slack/E-mail');
      keyDeliverables.push('Treinamento e documentação de uso para os colaboradores');
    } else {
      keyDeliverables.push('Scripts Terraform de Infraestrutura como Código (IaC)');
      keyDeliverables.push('Pipelines de deploy contínuo (CI/CD) automáticos');
      keyDeliverables.push('Relatório de auditoria e otimização de custos de nuvem');
      keyDeliverables.push('Plano estratégico de contingência e Disaster Recovery');
    }

    setEstimation({
      minPrice: finalMinPrice,
      maxPrice: finalMaxPrice,
      minDuration: calculatedMinWeeks,
      maxDuration: calculatedMaxWeeks,
      recommendedTeam,
      keyDeliverables
    });
  }, [inputs]);

  const formatKz = (value: number) => {
    return value.toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + ' Kz';
  };

  const getServiceLabel = (type: string) => {
    switch (type) {
      case 'data': return 'Engenharia de Dados & ETL';
      case 'software': return 'Desenvolvimento de Software';
      case 'bi': return 'Business Intelligence & Dashboards';
      case 'consulting': return 'Cloud & DevOps / Consultoria';
      default: return 'Geral';
    }
  };

  const copyEstimateToClipboard = () => {
    const summary = `
===== SIMULAÇÃO DE PROPOSTA - GS Gestão de Dados =====
Serviço Escolhido: ${getServiceLabel(inputs.serviceType)}
Escopo/Volume: ${inputs.dataVolume.toUpperCase()}
Sistemas a Integrar: ${inputs.systemsCount}
Urguência de Entrega: ${inputs.urgency.toUpperCase()}
SLA Requerido: ${inputs.slaRequired.toUpperCase()}

--- Estimativas Finais ---
Investimento Estimado: ${formatKz(estimation.minPrice)} a ${formatKz(estimation.maxPrice)}
Prazo Estimado de Entrega: ${estimation.minDuration} a ${estimation.maxDuration} semanas
Suporte SLA Recomendado: ${inputs.slaRequired === 'basic' ? 'Comercial Padrão' : inputs.slaRequired === 'business' ? 'Avançado 16/7' : 'Crítico 24/7 Dedicado'}

Simulação realizada de forma inteligente no site da GS.
===================================================
    `.trim();

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const exportToProposalForm = () => {
    const budgetRange = `${formatKz(estimation.minPrice)} a ${formatKz(estimation.maxPrice)}`;
    const brief = `Gostaria de formalizar uma proposta com base na simulação realizada no site.
Serviço: ${getServiceLabel(inputs.serviceType)}
Escopo: ${inputs.dataVolume.toUpperCase()}
Sistemas a serem integrados: ${inputs.systemsCount}
Prazo pretendido: ${estimation.minDuration} a ${estimation.maxDuration} semanas
Suporte SLA: ${inputs.slaRequired.toUpperCase()}`;

    onExportToContact(brief, budgetRange);
  };

  return (
    <section id="calculator" className="py-20 md:py-28 bg-white border-y border-slate-200/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Headers */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 px-3 py-1 rounded-full">
            Transparência & Escopo
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Simulador de Orçamento de Projetos
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-light leading-relaxed">
            Monte o escopo ideal para a necessidade da sua empresa e receba na hora um estudo 
            prévio de investimento, cronograma sugerido e equipe técnica necessária.
          </p>
        </div>

        {/* Calculator Grid UI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Inputs Panel (Left 7 Columns) */}
          <div className="lg:col-span-7 bg-slate-50/50 border border-slate-200/60 p-6 sm:p-8 rounded-2xl space-y-6">
            
            <div className="flex items-center gap-2 pb-4 border-b border-slate-200/50">
              <Settings className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-bold text-base text-slate-900">
                Parâmetros do Escopo Técnico
              </h3>
            </div>

            {/* Parameter 1: Service Selection */}
            <div className="space-y-3 text-left">
              <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                1. Tipo de Solução Principal
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'data', label: 'Engenharia de Dados / ETL', desc: 'Pipelines e orquestrações' },
                  { id: 'software', label: 'Software Customizado / SaaS', desc: 'Sistemas e aplicações Web' },
                  { id: 'bi', label: 'Business Intelligence & BI', desc: 'Dashboards e relatórios' },
                  { id: 'consulting', label: 'DevOps & Arquitetura Cloud', desc: 'Migrações e otimizações' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setInputs(prev => ({ ...prev, serviceType: s.id as any }))}
                    id={`btn-calc-type-${s.id}`}
                    className={`p-4 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                      inputs.serviceType === s.id
                        ? 'bg-white border-blue-600 shadow-xs ring-1 ring-blue-600'
                        : 'bg-white/40 hover:bg-white border-slate-200/80'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-800">{s.label}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Parameter 2: Scale of Project */}
            <div className="space-y-3 text-left">
              <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                2. Volume de Dados ou Complexidade do Escopo
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'low', label: 'Inicial', desc: 'Até 5 GB / MVP' },
                  { id: 'medium', label: 'Moderado', desc: 'Até 250 GB' },
                  { id: 'high', label: 'Avançado', desc: 'Até 2 TB / SaaS' },
                  { id: 'ultra', label: 'Big Data', desc: 'Petabytes' },
                ].map((scale) => (
                  <button
                    key={scale.id}
                    onClick={() => setInputs(prev => ({ ...prev, dataVolume: scale.id as any }))}
                    id={`btn-calc-scale-${scale.id}`}
                    className={`p-3 rounded-lg border text-center transition-all duration-150 cursor-pointer ${
                      inputs.dataVolume === scale.id
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/10'
                        : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200/80'
                    }`}
                  >
                    <div className="text-xs font-bold">{scale.label}</div>
                    <div className={`text-[9px] mt-0.5 ${inputs.dataVolume === scale.id ? 'text-blue-100' : 'text-slate-400'}`}>
                      {scale.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Two column grid for sliders or extra parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              {/* Parameter 3: Systems Integrations */}
              <div className="space-y-3 text-left">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                    3. Conexões / Integrações (ERP/APIs)
                  </label>
                  <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-sm">
                    {inputs.systemsCount} {inputs.systemsCount === 1 ? 'sistema' : 'sistemas'}
                  </span>
                </div>
                
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={inputs.systemsCount}
                  onChange={(e) => setInputs(prev => ({ ...prev, systemsCount: parseInt(e.target.value) }))}
                  id="input-calc-systems"
                  className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
                
                <div className="flex justify-between text-[9px] font-mono text-slate-400">
                  <span>1 Sistema Core</span>
                  <span>6 Conexões</span>
                  <span>12 Conexões max</span>
                </div>
              </div>

              {/* Parameter 4: Urgency */}
              <div className="space-y-3 text-left">
                <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                  4. Urgência de Entrega
                </label>
                <div className="flex gap-1.5 p-1 bg-slate-200/50 rounded-lg">
                  {[
                    { id: 'flexible', label: 'Flexível', desc: 'Preço ótimo' },
                    { id: 'standard', label: 'Padrão', desc: 'Tempo ideal' },
                    { id: 'express', label: 'Acelerado', desc: 'Equipe total' },
                  ].map((u) => (
                    <button
                      key={u.id}
                      onClick={() => setInputs(prev => ({ ...prev, urgency: u.id as any }))}
                      id={`btn-calc-urgency-${u.id}`}
                      className={`flex-1 text-center py-2 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        inputs.urgency === u.id
                          ? 'bg-white text-slate-950 shadow-xs font-semibold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Parameter 5: Monthly SLA Support */}
            <div className="space-y-3 text-left pt-2">
              <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                5. SLA de Suporte Proativo Desejado (Pós-entrega)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'basic', label: 'Básico (Horário Comercial)', desc: 'Tempo de resposta em até 8 horas úteis.' },
                  { id: 'business', label: 'Avançado (16/7 - Crítico)', desc: 'Suporte de plantão, resposta em até 2 horas.' },
                  { id: 'enterprise', label: 'Dedicado (24/7 Completo)', desc: 'Arquiteto dedicado no Slack, resposta em 15min.' },
                ].map((sla) => (
                  <button
                    key={sla.id}
                    onClick={() => setInputs(prev => ({ ...prev, slaRequired: sla.id as any }))}
                    id={`btn-calc-sla-${sla.id}`}
                    className={`p-3.5 rounded-xl border text-left transition-all duration-150 cursor-pointer flex flex-col justify-between h-full ${
                      inputs.slaRequired === sla.id
                        ? 'bg-white border-blue-600 shadow-xs ring-1 ring-blue-600'
                        : 'bg-white/40 hover:bg-white border-slate-200/80'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-800">{sla.label}</div>
                    <div className="text-[9px] text-slate-400 mt-1 leading-relaxed">{sla.desc}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Summary Box (Right 5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-950 relative overflow-hidden shadow-2xl">
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-linear-gradient(to_bottom_right,rgba(255,255,255,0.02),transparent_70%)" />
            
            <div className="space-y-6 relative">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Estimativa de Projeto GS
                </span>
                <Sparkles className="w-4 h-4 text-blue-400" />
              </div>

              {/* Price Range Breakdown */}
              <div className="space-y-1.5 text-left">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Investimento Médio Estimado:
                </span>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight leading-tight">
                  {formatKz(estimation.minPrice)} <span className="text-slate-500 font-light text-sm">a</span> {formatKz(estimation.maxPrice)}
                </div>
                <p className="text-[10px] text-slate-400 leading-normal font-sans font-light">
                  *Valores aproximados para orçamento preliminar (escopo fechado ou horas alocadas).
                </p>
              </div>

              {/* Delivery Duration Estimate */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-5 text-left">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-[10px] font-mono uppercase">Cronograma</span>
                  </div>
                  <div className="text-base font-bold text-slate-200">
                    {estimation.minDuration} a {estimation.maxDuration} semanas
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-[10px] font-mono uppercase">Time Alocado</span>
                  </div>
                  <div className="text-xs font-sans text-slate-200 leading-snug">
                    {estimation.recommendedTeam.length} especialistas dedicados
                  </div>
                </div>
              </div>

              {/* Team specific checklist */}
              <div className="space-y-2.5 text-left pt-2 border-t border-slate-800">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Entregáveis Tecnológicos Principais:
                </span>
                <ul className="space-y-2">
                  {estimation.keyDeliverables.map((del, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-300 font-sans font-light">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Interactive Actions footer */}
            <div className="mt-8 pt-5 border-t border-slate-800 space-y-3 relative z-10">
              <button
                onClick={exportToProposalForm}
                id="btn-calc-export"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/10 cursor-pointer"
              >
                Vincular este Estudo ao Contato
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-1 gap-2">
                <button
                  onClick={copyEstimateToClipboard}
                  id="btn-calc-copy"
                  className="w-full flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-[11px] py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  {copied ? 'Copiado para Área de Transferência!' : 'Copiar Resumo em Texto'}
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
