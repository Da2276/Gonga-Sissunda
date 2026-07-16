import { useState, useEffect, useRef } from 'react';
import { PipelineLog } from '../types';
import { 
  Play, Pause, RefreshCw, AlertCircle, Database, Cpu, Server, 
  Terminal, ShieldCheck, ChevronRight, Activity, TrendingUp, HelpCircle
} from 'lucide-react';

export default function DataSimulator() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [scenario, setScenario] = useState<'normal' | 'spike' | 'anomaly' | 'migration'>('normal');
  const [throughput, setThroughput] = useState(4820);
  const [latency, setLatency] = useState(12);
  const [cpu, setCpu] = useState(24);
  const [recordCount, setRecordCount] = useState(1420840);
  const [logs, setLogs] = useState<PipelineLog[]>([]);
  const logsContainerRef = useRef<HTMLDivElement>(null);

  // Initialize logs on start
  useEffect(() => {
    setLogs([
      { id: '1', timestamp: getTimestamp(), level: 'success', source: 'SYSTEM', message: 'GS Core Data Pipeline Engine initialized.' },
      { id: '2', timestamp: getTimestamp(), level: 'info', source: 'GATEWAY', message: 'Listening on port 3000 (Vite / Express proxy)' },
      { id: '3', timestamp: getTimestamp(), level: 'info', source: 'ETL-DB', message: 'PostgreSQL Connection established. Isolation level: READ_COMMITTED' },
      { id: '4', timestamp: getTimestamp(), level: 'success', source: 'SYNC', message: 'Connected to AWS S3 & Snowflake Analytical Sandbox.' }
    ]);
  }, []);

  const getTimestamp = () => {
    const d = new Date();
    return d.toLocaleTimeString('pt-BR', { hour12: false }) + '.' + String(d.getMilliseconds()).padStart(3, '0');
  };

  // Autoscroll console logs (only inside the terminal container, preventing page scroll hijacking)
  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Adjust parameters dynamically based on selected scenario
  useEffect(() => {
    if (scenario === 'normal') {
      setThroughput(4820);
      setLatency(12);
      setCpu(24);
      addLog('info', 'SYSTEM', 'Retornando ao fluxo padrão. Processamento nominal estável.');
    } else if (scenario === 'spike') {
      setThroughput(14680);
      setLatency(68);
      setCpu(84);
      addLog('warn', 'GATEWAY', 'Pico de requisições detectado! Iniciando escalonamento horizontal de nós...');
    } else if (scenario === 'anomaly') {
      setThroughput(1120);
      setLatency(45);
      setCpu(38);
      addLog('error', 'ETL-PARSER', 'ALERTA: Formato de carga inválido originado da API Vendas_Legacy. Isolando pacotes correlatos.');
    } else if (scenario === 'migration') {
      setThroughput(3200);
      setLatency(28);
      setCpu(55);
      addLog('info', 'SYNC', 'Iniciando sincronização de backup quente. Redirecionando tráfego de leitura para réplica passiva.');
    }
  }, [scenario]);

  const addLog = (level: 'info' | 'warn' | 'success' | 'error', source: string, message: string) => {
    const newLog: PipelineLog = {
      id: String(Date.now() + Math.random()),
      timestamp: getTimestamp(),
      level,
      source,
      message
    };
    setLogs(prev => [...prev.slice(-30), newLog]); // Keep last 30 logs
  };

  // Periodic updates
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // Fluctuating values
      setRecordCount(prev => prev + Math.floor(throughput / 2));
      
      const jitter = Math.floor(Math.random() * 6) - 3;
      const throughputJitter = Math.floor(Math.random() * 400) - 200;
      
      if (scenario === 'normal') {
        setThroughput(prev => Math.max(3800, Math.min(6000, prev + throughputJitter)));
        setLatency(prev => Math.max(8, Math.min(18, prev + (jitter > 0 ? 1 : -1))));
        setCpu(prev => Math.max(20, Math.min(30, prev + (jitter > 0 ? 1 : -1))));
        
        const r = Math.random();
        if (r < 0.25) {
          addLog('info', 'ETL-PIPELINE', `Ingestão contínua: ${Math.floor(throughput / 4)} registros agregados.`);
        } else if (r < 0.4) {
          addLog('success', 'SYNC', 'Aplicações de CRM sincronizadas perfeitamente.');
        } else if (r < 0.5) {
          addLog('info', 'DATA-CHECK', 'Auditoria estática: 100% dos dados LGPD de hoje foram mascarados.');
        }
      } else if (scenario === 'spike') {
        setThroughput(prev => Math.max(13000, Math.min(16000, prev + throughputJitter)));
        setLatency(prev => Math.max(50, Math.min(85, prev + (jitter > 0 ? 2 : -2))));
        setCpu(prev => Math.max(78, Math.min(92, prev + (jitter > 0 ? 1 : -1))));
        
        const r = Math.random();
        if (r < 0.3) {
          addLog('warn', 'KUBERNETES', 'Alocação de CPU acima de 80% no cluster principal. Ativando réplica #4.');
        } else if (r < 0.5) {
          addLog('info', 'GATEWAY', `Processando pico: ${Math.floor(throughput / 3)} requisições/s tratadas com sucesso.`);
        }
      } else if (scenario === 'anomaly') {
        setThroughput(prev => Math.max(800, Math.min(1500, prev + (throughputJitter / 2))));
        setLatency(prev => Math.max(40, Math.min(55, prev + (jitter > 0 ? 1 : -1))));
        setCpu(prev => Math.max(30, Math.min(45, prev + (jitter > 0 ? 1 : -1))));
        
        const r = Math.random();
        if (r < 0.3) {
          addLog('error', 'QUARANTINE', 'Camada de filtragem isolou 14 registros corrompidos com assinaturas inválidas.');
        } else if (r < 0.5) {
          addLog('warn', 'ETL-PARSER', 'Regra LGPD: Chave estrangeira nula ignorada na pipeline Sales_Raw.');
        }
      } else if (scenario === 'migration') {
        setThroughput(prev => Math.max(2800, Math.min(3600, prev + (throughputJitter / 2))));
        setLatency(prev => Math.max(22, Math.min(34, prev + (jitter > 0 ? 1 : -1))));
        setCpu(prev => Math.max(50, Math.min(60, prev + (jitter > 0 ? 1 : -1))));
        
        const r = Math.random();
        if (r < 0.3) {
          addLog('info', 'BACKUP-DAEMON', 'Replicação instantânea em andamento... 64% concluído.');
        } else if (r < 0.5) {
          addLog('success', 'HOT-ROUTER', 'Desvio de tráfego secundário executado sem perdas na sessão.');
        }
      }

    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying, throughput, latency, cpu, scenario]);

  const handleClearLogs = () => {
    setLogs([
      { id: '1', timestamp: getTimestamp(), level: 'info', source: 'CONSOLE', message: 'Logs de simulação limpos pelo usuário.' }
    ]);
  };

  return (
    <section id="simulator" className="py-20 md:py-28 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Headers */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 px-3 py-1 rounded-full">
            Tecnologia em Ação
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Console de Dados e Pipelines
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-light leading-relaxed">
            Experimente o nosso simulador interativo de infraestrutura. Altere os cenários operacionais 
            para ver como nossas engenharia de dados e software blindam sua empresa em tempo real.
          </p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls & Metrics Panel (Left 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Simulation Controller */}
            <div className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm text-slate-800 flex items-center gap-2">
                  <Activity className="w-4.5 h-4.5 text-blue-600" />
                  Controles da Simulação
                </h3>
                
                {/* Play/Pause control */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  id="btn-simulator-play-toggle"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    isPlaying 
                      ? 'bg-amber-50 text-amber-700 hover:bg-amber-100' 
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-amber-700/20" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-emerald-700/20" />
                      Iniciar
                    </>
                  )}
                </button>
              </div>

              {/* Scenarios selection list */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">
                  Selecione o Cenário Operacional:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'normal', label: 'Fluxo Nominal', color: 'border-blue-200 hover:bg-blue-50/50', activeColor: 'bg-blue-600 text-white border-blue-600' },
                    { id: 'spike', label: 'Pico de Vendas', color: 'border-amber-200 hover:bg-amber-50/50', activeColor: 'bg-amber-500 text-white border-amber-500' },
                    { id: 'anomaly', label: 'Dado Corrompido', color: 'border-rose-200 hover:bg-rose-50/50', activeColor: 'bg-rose-600 text-white border-rose-600' },
                    { id: 'migration', label: 'Hot Migration', color: 'border-indigo-200 hover:bg-indigo-50/50', activeColor: 'bg-indigo-600 text-white border-indigo-600' },
                  ].map((scen) => (
                    <button
                      key={scen.id}
                      onClick={() => setScenario(scen.id as any)}
                      id={`btn-scen-${scen.id}`}
                      className={`text-xs font-medium border p-3 rounded-xl transition-all cursor-pointer text-left ${
                        scenario === scen.id ? scen.activeColor : `bg-white text-slate-700 ${scen.color}`
                      }`}
                    >
                      {scen.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders Info alerts */}
              <div className="border-t border-slate-100 pt-4 space-y-3.5 text-xs text-slate-500 font-sans font-light">
                <p>
                  As pipelines da <strong>GS</strong> usam buffers assíncronos e orquestração via Kubernetes, 
                  permitindo que flutuações severas como <em>Pico de Vendas</em> sejam dissipadas sem travar a aplicação.
                </p>
                <div className="flex gap-2 items-center bg-blue-50/50 border border-blue-100 p-3 rounded-xl text-blue-700">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-blue-600" />
                  <span className="text-[10px] font-mono leading-tight">
                    Segurança ativa: Desvios automatizados contra injeções SQL e payloads maliciosos configurados.
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic Live Stats Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Stat Card 1 */}
              <div className="bg-white border border-slate-200/60 p-4 rounded-xl flex flex-col justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Registros Processados (Hoje)
                </span>
                <div className="mt-2 text-xl font-display font-bold text-slate-900 tracking-tight">
                  {recordCount.toLocaleString('pt-BR')}
                </div>
                <div className="text-[9px] text-slate-400 mt-1 font-sans">
                  Sincronizado há 1.5s com o DW
                </div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-white border border-slate-200/60 p-4 rounded-xl flex flex-col justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Velocidade de Ingestão
                </span>
                <div className="mt-2 text-xl font-display font-bold text-slate-900 tracking-tight flex items-baseline gap-1">
                  {throughput.toLocaleString('pt-BR')}
                  <span className="text-xs font-sans text-slate-400 font-light">rec/s</span>
                </div>
                <div className="text-[9px] text-slate-400 mt-1 flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${scenario === 'spike' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'}`} />
                  Buffer ativo em 4 nós
                </div>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-white border border-slate-200/60 p-4 rounded-xl flex flex-col justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Latência Média de Loop
                </span>
                <div className="mt-2 text-xl font-display font-bold text-slate-900 tracking-tight flex items-baseline gap-1">
                  {latency}
                  <span className="text-xs font-sans text-slate-400 font-light">ms</span>
                </div>
                <div className="text-[9px] text-slate-400 mt-1 font-sans">
                  {latency < 20 ? 'Excelente (Ultra-fast)' : latency < 50 ? 'Estável sob carga' : 'Alerta: Throttle Ativo'}
                </div>
              </div>

              {/* Stat Card 4 */}
              <div className="bg-white border border-slate-200/60 p-4 rounded-xl flex flex-col justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Uso da CPU (Cluster)
                </span>
                <div className="mt-2 space-y-2">
                  <div className="text-xl font-display font-bold text-slate-900 tracking-tight">
                    {cpu}%
                  </div>
                  {/* Small progress bar */}
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        cpu < 40 ? 'bg-emerald-500' : cpu < 70 ? 'bg-indigo-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${cpu}%` }}
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Interactive Pipeline Node Visuals & Logs Console (Right 7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Visual Node Network */}
            <div className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">
                  Visualização da Arquitetura de Dados
                </span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-blue-600 inline-block animate-ping" />
                    <span>Injetando dados</span>
                  </div>
                </div>
              </div>

              {/* Nodes Map Grid */}
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-950 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 py-10">
                <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(30,41,59,0.5),transparent)" />
                
                {/* Node 1: Sources */}
                <div className={`relative z-10 bg-slate-950 border p-4 rounded-xl text-center w-full sm:w-[120px] transition-all duration-300 ${
                  scenario === 'anomaly' ? 'border-rose-500/80 shadow-md shadow-rose-950/40' : 'border-slate-800'
                }`}>
                  <Database className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-[11px] font-mono font-bold text-white">Fontes ERP/API</div>
                  <div className="text-[9px] font-mono text-slate-500 mt-1">Ingestão</div>
                </div>

                {/* Arrow Connector 1 */}
                <div className="hidden sm:block shrink-0 relative w-12 h-2 text-slate-700">
                  <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-800" />
                  {/* Moving dots */}
                  {isPlaying && (
                    <div className="absolute top-0 w-2 h-2 rounded-full bg-blue-400 animate-slideX" />
                  )}
                </div>

                {/* Node 2: ETL Pipeline */}
                <div className={`relative z-10 bg-slate-950 border p-4 rounded-xl text-center w-full sm:w-[130px] transition-all duration-300 ${
                  scenario === 'spike' ? 'border-amber-500/80 shadow-md shadow-amber-950/40' : 'border-slate-800'
                }`}>
                  <Cpu className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                  <div className="text-[11px] font-mono font-bold text-white">ETL & Cleanse</div>
                  <div className="text-[9px] font-mono text-slate-500 mt-1">Airflow & Python</div>
                </div>

                {/* Arrow Connector 2 */}
                <div className="hidden sm:block shrink-0 relative w-12 h-2 text-slate-700">
                  <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-800" />
                  {/* Moving dots */}
                  {isPlaying && (
                    <div className="absolute top-0 w-2 h-2 rounded-full bg-indigo-400 animate-slideX" style={{ animationDelay: '0.4s' }} />
                  )}
                </div>

                {/* Node 3: DW/BI Analytics */}
                <div className="relative z-10 bg-slate-950 border border-slate-800 p-4 rounded-xl text-center w-full sm:w-[120px]">
                  <Server className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <div className="text-[11px] font-mono font-bold text-white">Warehouse / BI</div>
                  <div className="text-[9px] font-mono text-slate-500 mt-1">Consumo Finais</div>
                </div>

              </div>
            </div>

            {/* Logging Terminal Terminal Console */}
            <div className="bg-slate-950 rounded-2xl border border-slate-900 shadow-xl overflow-hidden flex flex-col flex-1 min-h-[250px]">
              
              {/* Terminal Header */}
              <div className="bg-slate-900 border-b border-slate-950 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4.5 h-4.5 text-slate-400" />
                  <span className="text-[11px] font-mono text-slate-300 font-medium">Console de Logs em Tempo Real</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleClearLogs}
                    className="text-[9px] font-mono text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-sm border border-slate-800"
                    id="btn-simulator-clear-logs"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Limpar Logs
                  </button>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block animate-pulse" />
                </div>
              </div>

              {/* Terminal Logs Content */}
              <div 
                ref={logsContainerRef}
                className="p-4 flex-1 overflow-y-auto font-mono text-[10px] space-y-1.5 h-[180px] max-h-[180px] scrollbar-thin text-left"
              >
                {logs.map((log) => {
                  let badgeColor = 'text-blue-400 bg-blue-950/40 border-blue-900/50';
                  if (log.level === 'warn') badgeColor = 'text-amber-400 bg-amber-950/40 border-amber-900/50';
                  if (log.level === 'error') badgeColor = 'text-rose-400 bg-rose-950/40 border-rose-900/50';
                  if (log.level === 'success') badgeColor = 'text-emerald-400 bg-emerald-950/40 border-emerald-900/50';

                  return (
                    <div key={log.id} className="flex flex-col sm:flex-row sm:items-start gap-1.5 text-slate-300 py-0.5 border-b border-slate-900/40">
                      <span className="text-slate-500 shrink-0 font-light select-none">
                        [{log.timestamp}]
                      </span>
                      <span className={`px-1.5 py-0.2 rounded-xs border text-[8px] font-bold tracking-wider shrink-0 uppercase text-center ${badgeColor}`}>
                        {log.source}
                      </span>
                      <span className="font-light leading-relaxed truncate-3-lines">
                        {log.message}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

        </div>

      </div>
      
      {/* Dynamic Slide CSS animation to mimic traveling data */}
      <style>{`
        @keyframes slideX {
          0% { left: 0%; opacity: 0.1; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0.1; }
        }
        .animate-slideX {
          position: absolute;
          animation: slideX 1.6s linear infinite;
        }
      `}</style>
    </section>
  );
}
