import { useState } from 'react';
import { SERVICES_DATA, CLIENT_TESTIMONIALS } from '../data';
import { Service } from '../types';
import { Database, CodeXml, TrendingUp, Cloud, HelpCircle, Check, ArrowRight, Star, Cpu, Lock } from 'lucide-react';

const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'Database': return <Database className={className} />;
    case 'CodeXml': return <CodeXml className={className} />;
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'Cloud': return <Cloud className={className} />;
    default: return <HelpCircle className={className} />;
  }
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service>(SERVICES_DATA[0]);

  return (
    <section id="services" className="py-20 md:py-28 bg-white border-y border-slate-200/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Headers */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 px-3 py-1 rounded-full">
            Especialidades da GS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Nossos Serviços & Competências
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-light leading-relaxed">
            Unimos engenharia de dados avançada a sistemas sob medida para dar clareza analítica 
            e musculatura tecnológica à sua operação corporativa.
          </p>
        </div>

        {/* Dynamic Service Deck Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Service Selector List (Left) */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-widest pl-2">
              Selecione uma categoria para explorar:
            </span>
            {SERVICES_DATA.map((service) => {
              const isSelected = selectedService.id === service.id;
              return (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  id={`btn-service-select-${service.id}`}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-200 cursor-pointer flex gap-4 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-950 shadow-lg shadow-slate-900/10 scale-[1.02]'
                      : 'bg-slate-50/50 hover:bg-slate-50 text-slate-800 border-slate-200/60'
                  }`}
                >
                  <div className={`p-3 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200/50 text-slate-700'
                  }`}>
                    <IconComponent name={service.icon} className="w-5 h-5" />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-sm tracking-tight leading-snug">
                      {service.title}
                    </h3>
                    <p className={`text-xs font-sans font-light line-clamp-2 leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}>
                      {service.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Detailed Feature Sheet (Right) */}
          <div className="lg:col-span-7" id="service-details-sheet">
            <div className="bg-slate-50/50 border border-slate-200/60 rounded-2xl p-6 sm:p-8 space-y-8 shadow-xs relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/10 rounded-full blur-2xl" />
              
              {/* Header inside sheet */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100/50 text-blue-600 rounded-xl">
                    <IconComponent name={selectedService.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-medium text-blue-600 uppercase tracking-wider block">
                      {selectedService.category === 'data' ? 'Infraestrutura de Dados' : 
                       selectedService.category === 'software' ? 'Engenharia de Software' :
                       selectedService.category === 'bi' ? 'Inteligência de Negócios' : 'Arquitetura & Governança'}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 tracking-tight">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Solução Ativa</span>
                </div>
              </div>

              {/* Main Detailed Copy */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                  Visão Geral do Serviço
                </h4>
                <p className="text-sm font-sans font-light leading-relaxed text-slate-600">
                  {selectedService.detailedDescription}
                </p>
              </div>

              {/* Benefits (Tickmarks) & Technical Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Benefits */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                    Principais Benefícios
                  </h4>
                  <ul className="space-y-2">
                    {selectedService.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-sans font-medium">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                    Entregáveis & Funcionalidades
                  </h4>
                  <ul className="space-y-2">
                    {selectedService.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-2" />
                        <span className="font-sans font-light">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technology Stack & Estimator Action */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                    Stack Tecnológica Homologada
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedService.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    const el = document.getElementById('calculator');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  id={`btn-quote-${selectedService.id}`}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4.5 py-2.5 rounded-lg transition-colors cursor-pointer shrink-0 shadow-sm"
                >
                  Simular Escopo Deste Serviço
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Customer Proof & Social Proof section */}
        <div className="mt-28 border-t border-slate-200/60 pt-16">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight">
              O que dizem os nossos parceiros
            </h3>
            <p className="text-xs text-slate-400 font-sans font-light">
              Garantindo segurança, velocidade e retorno financeiro mensurável.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-50/40 border border-slate-200/40 p-6 rounded-xl flex flex-col justify-between hover:border-slate-300/60 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs font-sans text-slate-600 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-200/50 flex justify-between items-end">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">{t.author}</h4>
                    <p className="text-[10px] text-slate-400">{t.role}</p>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-sm shrink-0">
                    {t.metrics}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
