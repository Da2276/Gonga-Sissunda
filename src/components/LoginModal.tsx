import React, { useState, useEffect, FormEvent } from 'react';
import { 
  X, Lock, Mail, Shield, LogIn, LogOut, CheckCircle, Activity, 
  Terminal, Key, FileText, Send, RefreshCw, Smartphone, MapPin
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'status' | 'api' | 'docs' | 'support'>('status');
  
  // Simulated states for dashboard
  const [apiKey, setApiKey] = useState('gs_live_974967_a7b8c2');
  const [isGeneratingKey, setIsGeneratingKey] = useState(false);
  const [supportSent, setSupportSent] = useState(false);
  const [supportMsg, setSupportMsg] = useState('');
  const [copied, setCopied] = useState(false);

  // Focus modal trap or close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Por favor, introduza o seu e-mail.');
      return;
    }
    if (!password) {
      setError('Por favor, introduza a palavra-passe.');
      return;
    }

    setLoading(true);
    
    // Simulate login loading
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
    }, 1200);
  };

  const generateNewKey = () => {
    setIsGeneratingKey(true);
    setTimeout(() => {
      const randStr = Math.random().toString(36).substring(2, 8);
      setApiKey(`gs_live_974967_${randStr}`);
      setIsGeneratingKey(false);
    }, 1000);
  };

  const copyKeyToClipboard = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendSupport = (e: FormEvent) => {
    e.preventDefault();
    if (!supportMsg.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSupportSent(true);
      setSupportMsg('');
      setTimeout(() => setSupportSent(false), 4000);
    }, 1000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div 
        id="login-modal-container"
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden relative z-10 animate-scaleIn transition-all duration-300"
      >
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" />
            <span className="font-display font-bold tracking-tight text-sm">
              {isLoggedIn ? 'Painel do Cliente GS' : 'Área Restrita GS Gestão'}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-800/80"
            id="btn-close-login"
            aria-label="Fechar login"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6">
          {!isLoggedIn ? (
            /* Login Form */
            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div className="text-center space-y-1 mb-2">
                <h3 className="font-display font-extrabold text-xl text-slate-900">
                  Acessar Sistema
                </h3>
                <p className="text-xs text-slate-500 font-sans font-light">
                  Introduza suas credenciais para visualizar suas pipelines e dados corporativos.
                </p>
              </div>

              {error && (
                <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-600 font-medium flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                  E-mail Corporativo
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    placeholder="exemplo@empresa.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    id="login-email-input"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                  Palavra-Passe / Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    id="login-password-input"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
                  />
                </div>
              </div>

              {/* Demo Hint */}
              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl text-[11px] text-blue-700 font-sans leading-relaxed">
                <strong>Acesso de Demonstração:</strong> Utilize o seu e-mail corporativo ou <strong>sissundag@gmail.com</strong> com qualquer senha para testar o painel operacional.
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  id="btn-login-submit"
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-medium text-sm py-3.5 rounded-xl transition-all cursor-pointer shadow-md shadow-slate-900/10"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Verificando Credenciais...
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      Autenticar com Segurança
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Logged In Dashboard View */
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="text-left">
                  <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Autenticado via SSL
                  </span>
                  <div className="text-sm font-bold text-slate-800 leading-tight">
                    {email || 'sissundag@gmail.com'}
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    Sede: Belas, Talatona (Luanda, Angola)
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  id="btn-logout"
                  className="inline-flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-all font-medium self-start sm:self-center cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sair
                </button>
              </div>

              {/* Subnavigation inside Portal */}
              <div className="flex border-b border-slate-100 p-0.5 bg-slate-100/50 rounded-lg">
                {[
                  { id: 'status', label: 'Monitor' },
                  { id: 'api', label: 'Chaves API' },
                  { id: 'docs', label: 'Contratos' },
                  { id: 'support', label: 'Suporte' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    id={`btn-dashboard-tab-${tab.id}`}
                    className={`flex-1 py-2 text-center text-xs font-medium rounded-md transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-white text-blue-600 shadow-xs font-semibold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Status Monitor */}
              {activeTab === 'status' && (
                <div className="space-y-4 text-left animate-fadeIn">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                      <div className="text-slate-400 text-[10px] font-mono uppercase">Infraestrutura</div>
                      <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-emerald-500" />
                        100% Ativa
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                      <div className="text-slate-400 text-[10px] font-mono uppercase">Acordo de SLA</div>
                      <div className="text-xs font-bold text-slate-800">Crítico (24/7 Ativo)</div>
                    </div>
                  </div>

                  <div className="p-4 border border-slate-100 bg-blue-50/20 rounded-xl space-y-2">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-blue-600" />
                      <h4 className="text-xs font-bold text-slate-800">Serviços Contratados ativos</h4>
                    </div>
                    <div className="space-y-1.5 text-xs text-slate-600 font-sans font-light">
                      <div className="flex justify-between items-center bg-white p-2 rounded border border-slate-100">
                        <span>• Data Pipeline ETL Central (Talatona)</span>
                        <span className="text-[10px] text-emerald-600 font-mono font-bold uppercase">Executando</span>
                      </div>
                      <div className="flex justify-between items-center bg-white p-2 rounded border border-slate-100">
                        <span>• Banco de Dados PostgreSQL & Cloud backups</span>
                        <span className="text-[10px] text-emerald-600 font-mono font-bold uppercase">Sincronizado</span>
                      </div>
                      <div className="flex justify-between items-center bg-white p-2 rounded border border-slate-100">
                        <span>• Portal LGPD Mascaramento</span>
                        <span className="text-[10px] text-emerald-600 font-mono font-bold uppercase">Ativo</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: API Keys Management */}
              {activeTab === 'api' && (
                <div className="space-y-4 text-left animate-fadeIn">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-800">Chaves de Acesso à API GS</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans font-light">
                      Utilize essas chaves seguras para integrar suas pipelines externas de dados com o console de visualização central da GS Indústria.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-xl font-mono text-xs flex items-center justify-between border border-slate-850">
                    <div className="text-blue-400 select-all overflow-x-auto truncate mr-2 pr-1">
                      {apiKey}
                    </div>
                    <button
                      onClick={copyKeyToClipboard}
                      id="btn-copy-api-key"
                      className="bg-slate-800 hover:bg-slate-700 text-white font-medium text-[10px] px-2.5 py-1 rounded transition-colors shrink-0 cursor-pointer"
                    >
                      {copied ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>

                  <button
                    onClick={generateNewKey}
                    disabled={isGeneratingKey}
                    id="btn-regenerate-api-key"
                    className="w-full flex items-center justify-center gap-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium py-2.5 rounded-lg transition-all cursor-pointer"
                  >
                    <Key className={`w-3.5 h-3.5 ${isGeneratingKey ? 'animate-spin' : ''}`} />
                    {isGeneratingKey ? 'Gerando Nova Chave...' : 'Regerar Nova Chave de Produção'}
                  </button>
                </div>
              )}

              {/* Tab 3: Contracts & PDF Reports */}
              {activeTab === 'docs' && (
                <div className="space-y-3 text-left animate-fadeIn">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-800">Contratos & Relatórios</h4>
                    <p className="text-[11px] text-slate-500 font-sans font-light">
                      Documentos institucionais ativos vinculados ao seu e-mail.
                    </p>
                  </div>

                  <div className="space-y-2">
                    {[
                      { name: 'Contrato_Prestacao_Servicos_GS_Talatona.pdf', size: '2.4 MB', date: 'Julho 2026' },
                      { name: 'Relatorio_Auditoria_LGPD_Seguranca_V1.pdf', size: '1.1 MB', date: 'Junho 2026' },
                      { name: 'Infraestrutura_Como_Codigo_Mapeamento.pdf', size: '4.8 MB', date: 'Maio 2026' },
                    ].map((doc, idx) => (
                      <div 
                        key={idx}
                        className="p-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-100 rounded-xl flex items-center justify-between transition-colors text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText className="w-4 h-4 text-blue-500 shrink-0" />
                          <div className="truncate text-left">
                            <span className="font-medium text-slate-800 block truncate">{doc.name}</span>
                            <span className="text-[10px] text-slate-400 font-sans font-light block">{doc.date} • {doc.size}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => alert(`Iniciando download seguro de ${doc.name}...`)}
                          id={`btn-download-doc-${idx}`}
                          className="text-[10px] text-blue-600 font-bold hover:underline shrink-0 pl-2 cursor-pointer"
                        >
                          Baixar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: NOC Support Tickets */}
              {activeTab === 'support' && (
                <div className="space-y-4 text-left animate-fadeIn">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-800">Fale com o Plantão Técnico GS</h4>
                    <p className="text-[11px] text-slate-500 font-sans font-light">
                      Abra um ticket urgente direto para a nossa equipe de DevOps e Engenharia em Luanda.
                    </p>
                  </div>

                  {supportSent ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs rounded-xl flex items-start gap-2.5">
                      <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block font-bold">Ticket de Suporte Enviado com Sucesso!</strong>
                        <span className="font-sans font-light">Nossos engenheiros de plantão responderão diretamente no seu e-mail institucional em menos de 15 minutos.</span>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSendSupport} className="space-y-2">
                      <textarea
                        rows={3}
                        value={supportMsg}
                        onChange={(e) => setSupportMsg(e.target.value)}
                        placeholder="Descreva a urgência técnica ou dúvida sobre sua pipeline de dados..."
                        id="support-msg-textarea"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors resize-none"
                      />
                      <button
                        type="submit"
                        disabled={loading || !supportMsg.trim()}
                        id="btn-send-support"
                        className="w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-medium text-xs py-2.5 rounded-lg transition-colors cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Enviar Chamado Urgente
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
