import { motion } from 'motion/react';
import { Play, Calculator, ArrowDown, Database, Server, Cpu, ShieldAlert } from 'lucide-react';
import { COMPANY_STATS } from '../data';

export default function Hero() {
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial from-slate-50 to-white">
      {/* Background grid design */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
      
      {/* Soft color highlights */}
      <div className="absolute top-0 left-1/4 -z-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
      <div className="absolute top-20 right-1/4 -z-10 w-96 h-96 bg-indigo-300/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Copywriting */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-50/80 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-medium"
            >
              <Cpu className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>Soberania de Dados & Engenharia de Software</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-slate-900 leading-[1.08]"
              >
                A inteligência para <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  seus dados
                </span>. <br />
                O software para <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">
                  sua escala
                </span>.
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-xl font-sans font-light leading-relaxed"
              >
                A <strong>GS</strong> unifica, limpa e governa suas fontes de dados em tempo real, 
                enquanto projeta softwares de alto desempenho focados na melhor experiência operacional e inteligência de negócios.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={() => scrollToId('calculator')}
                id="btn-hero-calc"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-6 py-3.5 rounded-xl transition-all shadow-md shadow-blue-600/10 cursor-pointer hover:translate-y-[-1px]"
              >
                <Calculator className="w-4 h-4" />
                Simular Orçamento
              </button>
              
              <button
                onClick={() => scrollToId('simulator')}
                id="btn-hero-sim"
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/80 font-medium text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer hover:translate-y-[-1px]"
              >
                <Play className="w-4 h-4 text-blue-600 fill-blue-600/20" />
                Ver Simulador Ao Vivo
              </button>
            </motion.div>

            {/* Minor features / Trust */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-6 pt-4 border-t border-slate-200/50 w-fit"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden flex items-center justify-center text-[10px] font-bold text-slate-700"
                  >
                    {i === 4 ? '+100' : <div className="w-full h-full bg-slate-300 animate-pulse" />}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 font-sans font-light">
                Utilizado por empresas de tecnologia, <br /> logísticas e varejos em todo o país.
              </p>
            </motion.div>
          </div>

          {/* Interactive Tech Mockup Card (Hero Visual) */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full max-w-[450px] bg-slate-900 text-white p-6 rounded-2xl shadow-2xl shadow-blue-900/10 border border-slate-800 relative overflow-hidden"
              id="hero-tech-card"
            >
              {/* Card glossy reflection */}
              <div className="absolute inset-0 bg-linear-gradient(to_bottom_right,rgba(255,255,255,0.05),transparent_60%)" />
              
              {/* Header inside mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5 relative">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-light ml-2">gs-data-orchestrator.v2</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-900/50 px-2 py-0.5 rounded-sm">
                  ● ACTIVE
                </span>
              </div>

              {/* Grid content */}
              <div className="space-y-4 font-mono text-xs text-slate-300">
                
                {/* Node 1 */}
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Database className="w-4 h-4 text-blue-400" />
                    <div>
                      <div className="text-[11px] font-bold text-white">Ingestion Lake</div>
                      <div className="text-[9px] text-slate-500">6 endpoints connected</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-400 font-bold">14,204/s</div>
                    <div className="text-[8px] text-slate-500">0.02ms latency</div>
                  </div>
                </div>

                {/* Animated pipeline stream */}
                <div className="flex justify-center my-1">
                  <div className="h-6 w-[2px] bg-linear-gradient(to_bottom,rgb(96,165,250),transparent) animate-pulse" />
                </div>

                {/* Node 2 */}
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-indigo-400" />
                    <div>
                      <div className="text-[11px] font-bold text-white">ETL Spark Engine</div>
                      <div className="text-[9px] text-slate-500">Anonymization, LGPD Masking</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-indigo-400 font-bold">99.8% ACC</div>
                    <div className="text-[8px] text-slate-500">Auto-cleansed</div>
                  </div>
                </div>

                {/* Animated pipeline stream */}
                <div className="flex justify-center my-1">
                  <div className="h-6 w-[2px] bg-linear-gradient(to_bottom,rgb(129,140,248),transparent) animate-pulse" />
                </div>

                {/* Node 3 */}
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Server className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-[11px] font-bold text-white">Analytics Sandbox</div>
                      <div className="text-[9px] text-slate-500">Synced with PowerBI/NextJS</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-400 font-bold">OK</div>
                    <div className="text-[8px] text-slate-500">Uptime 99.999%</div>
                  </div>
                </div>

              </div>

              {/* Mini Console Log */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                <div className="text-[9px] font-mono text-slate-400 truncate">
                  [sys-info] pipelines syncing across PostgreSQL + AWS S3
                </div>
              </div>
            </motion.div>

            {/* Back absolute floating graphic decorative widgets */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-slate-200 rounded-xl p-3 shadow-lg max-w-[150px] hidden sm:block animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Load Avg</div>
              <div className="text-lg font-bold text-slate-900">12.4%</div>
              <div className="text-[8px] text-emerald-500 font-mono mt-0.5">Optimal status</div>
            </div>

            <div className="absolute -top-6 -right-6 bg-blue-600 text-white rounded-xl p-3 shadow-xl max-w-[150px] hidden sm:block animate-bounce" style={{ animationDuration: '6s' }}>
              <div className="text-[10px] font-mono text-blue-200 uppercase">Monthly ROI</div>
              <div className="text-lg font-bold">3.2x</div>
              <div className="text-[8px] text-blue-100 font-mono mt-0.5">Average impact</div>
            </div>
          </div>

        </div>

        {/* Company Quick Numbers / Achievements */}
        <div className="mt-20 pt-10 border-t border-slate-200/60">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {COMPANY_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="space-y-1 text-center md:text-left"
              >
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-blue-600 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-800 font-sans">
                  {stat.label}
                </div>
                <div className="text-[10px] text-slate-500 font-sans font-light">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating scroll guide */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => scrollToId('services')}
            className="flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition-colors focus:outline-hidden"
            id="btn-scroll-services"
          >
            <span>Conheça os Serviços</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-slate-400" />
          </button>
        </div>

      </div>
    </section>
  );
}
