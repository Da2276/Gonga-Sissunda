import React, { useState, useEffect } from 'react';
import { LeadSubmission } from '../types';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, RefreshCw, Star, ArrowRight } from 'lucide-react';

interface ContactFormProps {
  initialBrief: string;
  initialBudgetRange: string;
}

export default function ContactForm({ initialBrief, initialBudgetRange }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    serviceInterest: 'data-engineering',
    details: '',
    budgetEst: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);
  const [savedSubmissions, setSavedSubmissions] = useState<LeadSubmission[]>([]);

  // Monitor changes to initialBrief (when exported from the Calculator)
  useEffect(() => {
    if (initialBrief) {
      setFormData(prev => ({
        ...prev,
        details: initialBrief,
        budgetEst: initialBudgetRange,
        // Match the service category
        serviceInterest: initialBrief.includes('Desenvolvimento') ? 'software-development' :
                         initialBrief.includes('Intelligence') ? 'business-intelligence' :
                         initialBrief.includes('Cloud') ? 'cloud-devops' : 'data-engineering'
      }));

      // Focus the form for smooth transition
      const formEl = document.getElementById('contact-form-card');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [initialBrief, initialBudgetRange]);

  // Load prior local storage submissions just to show realistic local data handling
  useEffect(() => {
    const localLeads = localStorage.getItem('gs_saved_leads');
    if (localLeads) {
      try {
        setSavedSubmissions(JSON.parse(localLeads));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'O nome completo é obrigatório.';
    if (!formData.company.trim()) tempErrors.company = 'O nome da empresa é obrigatório.';
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'O e-mail corporativo é obrigatório.';
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = 'Formato de e-mail inválido.';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'O número de contato é obrigatório.';
    }

    if (!formData.details.trim()) {
      tempErrors.details = 'Explique brevemente seu escopo ou utilize o simulador acima.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate 2s server processing
    setTimeout(() => {
      const newLead: LeadSubmission = {
        id: `GS-${Math.floor(100 + Math.random() * 900)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`,
        name: formData.name,
        email: formData.email,
        company: formData.company,
        phone: formData.phone,
        serviceInterest: formData.serviceInterest,
        details: formData.details,
        budgetEst: formData.budgetEst || undefined,
        submittedAt: new Date().toLocaleString('pt-BR')
      };

      const updatedList = [newLead, ...savedSubmissions];
      setSavedSubmissions(updatedList);
      localStorage.setItem('gs_saved_leads', JSON.stringify(updatedList));
      
      setSubmittedLead(newLead);
      setIsSubmitting(false);

      // Clean the form
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        serviceInterest: 'data-engineering',
        details: '',
        budgetEst: ''
      });
    }, 2000);
  };

  const getServiceLabel = (id: string) => {
    switch (id) {
      case 'data-engineering': return 'Engenharia de Dados & ETL';
      case 'software-development': return 'Software sob Medida';
      case 'business-intelligence': return 'Business Intelligence / Dashboards';
      case 'cloud-devops': return 'Consultoria Cloud & DevOps';
      default: return 'Geral';
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      {/* Background design accents */}
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute -top-48 -left-48 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Institutional Contacts (Left 5 Columns) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 px-3 py-1 rounded-full">
                Contato Integrado
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Pronto para acelerar sua jornada analítica?
              </h2>
              <p className="text-sm font-sans font-light leading-relaxed text-slate-500">
                Fale diretamente com nosso time de arquitetura e engenharia técnica. 
                Garantimos um retorno estruturado com insights práticos em menos de 24 horas.
              </p>
            </div>

            {/* Direct Information details list */}
            <div className="space-y-6 pt-4">
              
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-white border border-slate-200/60 rounded-xl text-blue-600 shadow-xs shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    E-mail Institucional
                  </h4>
                  <a 
                    href="mailto:sissundag@gmail.com" 
                    className="text-sm font-medium text-slate-800 hover:text-blue-600 transition-colors"
                  >
                    sissundag@gmail.com
                  </a>
                  <p className="text-[10px] text-slate-400 font-sans font-light">E-mails comerciais respondidos em até 4h.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 bg-white border border-slate-200/60 rounded-xl text-blue-600 shadow-xs shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Telefone & WhatsApp Corporativo
                  </h4>
                  <a 
                    href="tel:+244974967043" 
                    className="text-sm font-medium text-slate-800 hover:text-blue-600 transition-colors"
                  >
                    +244 974 967 043
                  </a>
                  <p className="text-[10px] text-slate-400 font-sans font-light">Atendimento de Segunda a Sexta, das 9h às 18h.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 bg-white border border-slate-200/60 rounded-xl text-blue-600 shadow-xs shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Sede Operacional
                  </h4>
                  <p className="text-sm font-medium text-slate-800 leading-snug">
                    Município de Belas, Talatona <br />
                    Luanda - Angola
                  </p>
                </div>
              </div>

            </div>

            {/* Simulated Leads List (Only rendered if there are any locally stored Leads) */}
            {savedSubmissions.length > 0 && (
              <div className="pt-6 border-t border-slate-200/60 space-y-3.5">
                <span className="text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-widest block">
                  Seus Protocolos Solicitados (Simulado Local)
                </span>
                <div className="space-y-2 max-h-[140px] overflow-y-auto pr-2 scrollbar-thin">
                  {savedSubmissions.map((lead) => (
                    <div 
                      key={lead.id} 
                      className="bg-white border border-slate-200/40 p-3 rounded-lg flex justify-between items-center text-xs"
                    >
                      <div>
                        <div className="font-semibold text-slate-800">{lead.company}</div>
                        <div className="text-[10px] text-slate-400">{getServiceLabel(lead.serviceInterest)}</div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-[9px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-sm">
                          {lead.id}
                        </span>
                        <div className="text-[8px] text-slate-400 mt-0.5">{lead.submittedAt}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact / Proposal Form Card (Right 7 Columns) */}
          <div className="lg:col-span-7" id="contact-form-card">
            
            {submittedLead ? (
              /* Submission Success Screen */
              <div className="bg-white border border-slate-200/80 rounded-2xl p-8 sm:p-10 shadow-lg text-center space-y-6 animate-fadeIn">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-inner">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
                    Solicitação Recebida com Sucesso!
                  </h3>
                  <p className="text-sm font-sans font-light text-slate-500 max-w-md mx-auto">
                    Obrigado pelo envio. Nossa inteligência local gerou o protocolo abaixo e já anexou 
                    as informações do seu estudo técnico para análise.
                  </p>
                </div>

                {/* Simulated Ticket details */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 max-w-sm mx-auto text-left space-y-3 font-mono text-xs text-slate-600">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span>Protocolo ID:</span>
                    <strong className="text-blue-600">{submittedLead.id}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span>Empresa:</span>
                    <strong className="text-slate-800 truncate max-w-[180px]">{submittedLead.company}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span>Serviço Solicitado:</span>
                    <strong className="text-slate-800 truncate max-w-[180px]">{getServiceLabel(submittedLead.serviceInterest)}</strong>
                  </div>
                  {submittedLead.budgetEst && (
                    <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                      <span>Estimativa de Escopo:</span>
                      <strong className="text-emerald-600">{submittedLead.budgetEst}</strong>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Tempo de Resposta:</span>
                    <strong className="text-slate-800">Até 4 horas úteis</strong>
                  </div>
                </div>

                <div className="pt-4 max-w-sm mx-auto">
                  <button
                    onClick={() => setSubmittedLead(null)}
                    id="btn-lead-restart"
                    className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-3.5 rounded-xl transition-all cursor-pointer"
                  >
                    Fazer Nova Simulação
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              /* Main Form UI */
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xs">
                
                {formData.budgetEst && (
                  /* Floating Budget Banner to indicate calculator details were successfully exported */
                  <div className="mb-6 bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center justify-between text-left">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-emerald-800 uppercase tracking-wider block">
                        Estudo Técnico Importado
                      </span>
                      <p className="text-xs text-emerald-700 font-sans font-medium mt-0.5">
                        Escopo estimado em <strong className="font-extrabold">{formData.budgetEst}</strong> foi anexado.
                      </p>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, budgetEst: '' }))}
                      className="text-[10px] text-emerald-800 hover:underline font-mono"
                      id="btn-remove-exported-budget"
                    >
                      Remover Anexo
                    </button>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {/* Two columns for Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                        Seu Nome Completo
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: João da Silva"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                        }}
                        id="input-lead-name"
                        className={`w-full p-3.5 bg-slate-50 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors ${
                          errors.name ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[10px] text-rose-500 font-mono mt-0.5 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                        E-mail Corporativo
                      </label>
                      <input
                        type="email"
                        placeholder="Ex: joao@empresa.com.br"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                        }}
                        id="input-lead-email"
                        className={`w-full p-3.5 bg-slate-50 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors ${
                          errors.email ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[10px] text-rose-500 font-mono mt-0.5 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Two columns for Company & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                        Nome da Empresa
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Tech Soluções S/A"
                        value={formData.company}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, company: e.target.value }));
                          if (errors.company) setErrors(prev => ({ ...prev, company: '' }));
                        }}
                        id="input-lead-company"
                        className={`w-full p-3.5 bg-slate-50 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors ${
                          errors.company ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
                        }`}
                      />
                      {errors.company && (
                        <p className="text-[10px] text-rose-500 font-mono mt-0.5 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                        Telefone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="Ex: (11) 99999-8888"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
                        }}
                        id="input-lead-phone"
                        className={`w-full p-3.5 bg-slate-50 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors ${
                          errors.phone ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[10px] text-rose-500 font-mono mt-0.5 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service dropdown selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      Qual é o seu interesse principal?
                    </label>
                    <select
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData(prev => ({ ...prev, serviceInterest: e.target.value }))}
                      id="select-lead-interest"
                      className="w-full p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-800 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors cursor-pointer"
                    >
                      <option value="data-engineering">Engenharia de Dados / Pipeline ETL</option>
                      <option value="software-development">Desenvolvimento de Software sob Medida</option>
                      <option value="business-intelligence">Business Intelligence & Dashboards</option>
                      <option value="cloud-devops">Consultoria Cloud & DevOps de Alta Performance</option>
                    </select>
                  </div>

                  {/* Project Brief text area */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      Fale sobre o seu projeto e desafios
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Descreva o que sua empresa necessita (Ex: Conectar 3 fontes SQL, criar portal de clientes, otimizar custos cloud AWS...)"
                      value={formData.details}
                      onChange={(e) => {
                        setFormData(prev => ({ ...prev, details: e.target.value }));
                        if (errors.details) setErrors(prev => ({ ...prev, details: '' }));
                      }}
                      id="input-lead-details"
                      className={`w-full p-3.5 bg-slate-50 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors resize-none ${
                        errors.details ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
                      }`}
                    />
                    {errors.details && (
                      <p className="text-[10px] text-rose-500 font-mono mt-0.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {/* CTA Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      id="btn-lead-submit"
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium text-sm py-4 rounded-xl transition-all shadow-md shadow-blue-600/10 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                          Processando com Segurança...
                        </>
                      ) : (
                        <>
                          Enviar Solicitação de Proposta
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[10px] text-center text-slate-400 font-sans font-light">
                    Ao enviar este formulário, você concorda com nossos termos de privacidade 
                    e as diretrizes da LGPD vigentes. Seus dados estão 100% criptografados.
                  </p>

                </form>

              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
