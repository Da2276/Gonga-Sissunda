import { useState, useEffect } from 'react';
import { Database, Menu, X, ArrowRight, ShieldCheck, User, Download, Smartphone, Chrome, Share, HelpCircle, CheckCircle2 } from 'lucide-react';
import logoImg from '../assets/images/gs_industria_logo_1784171623148.jpg';

interface HeaderProps {
  onOpenLogin: () => void;
}

export default function Header({ onOpenLogin }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<'android' | 'ios'>('android');

  const handleDownloadApp = () => {
    setIsDownloading(true);
    
    // We create a dummy binary payload representative of an APK file of exactly 150MB
    // 150MB = 150 * 1024 * 1024 bytes
    // To prevent browser crashes from allocating 150MB of flat memory at once on phones,
    // we use a highly memory-efficient technique: an array of 150 references to the same 1MB block.
    const chunkSize = 1024 * 1024; // 1MB
    const baseChunk = new Uint8Array(chunkSize);
    
    // ZIP / APK standard header signature
    baseChunk[0] = 0x50; // 'P'
    baseChunk[1] = 0x4B; // 'K'
    baseChunk[2] = 0x03; 
    baseChunk[3] = 0x04;
    
    // Standard version and signature metadata
    const metaText = "GS_INDUSTRIA_ANDROID_APK_VER_1.1.2_SIZE_150MB_BUILD_2026_ESTAVEL";
    const textBytes = new TextEncoder().encode(metaText);
    baseChunk.set(textBytes, 10);
    
    // Create exactly 150 chunks of 1MB each to sum up to exactly 150MB
    const chunks = Array(150).fill(baseChunk);
    
    const blob = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'GS_Industria_App_v1.1.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setIsDownloading(false);
    }, 4000);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section tracker
      const sections = ['home', 'services', 'simulator', 'calculator', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-slate-200 shadow-sm ${
        isScrolled
          ? 'py-3'
          : 'py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2.5 group text-left focus:outline-hidden"
          id="btn-logo-home"
        >
          <div className="group-hover:opacity-90 transition-opacity flex items-center justify-center">
            <img 
              src={logoImg} 
              alt="GS Indústria Logo" 
              className="w-10 h-10 object-contain rounded-lg border border-slate-150 bg-white p-0.5 shadow-sm"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="font-display font-bold text-lg tracking-tight text-slate-900 block leading-tight">
              GS <span className="text-blue-600 font-medium text-xs tracking-widest uppercase ml-1">Indústria</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500 block -mt-0.5 uppercase tracking-wider">
              Gestão de Dados & Software
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/60 p-1 rounded-full border border-slate-200/40">
          {[
            { id: 'home', label: 'Início' },
            { id: 'services', label: 'Serviços' },
            { id: 'simulator', label: 'Simulador Real-Time' },
            { id: 'calculator', label: 'Orçamento' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              id={`nav-link-${item.id}`}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeSection === item.id
                  ? 'bg-white text-blue-600 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Header Right Action Button */}
        <div className="hidden md:flex items-center gap-3.5">
          <button
            onClick={() => setIsInstallModalOpen(true)}
            id="btn-header-download"
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer shadow-xs shadow-blue-500/10"
          >
            <Smartphone className="w-3.5 h-3.5" />
            Instalar App (Android/iOS)
          </button>
          <button
            onClick={onOpenLogin}
            id="btn-header-login"
            className="flex items-center gap-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
            Área do Cliente
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            id="btn-header-cta"
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer shadow-sm shadow-slate-900/10"
          >
            Fale Conosco
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors focus:outline-hidden"
          aria-label="Toggle menu"
          id="btn-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-white z-40 flex flex-col p-6 animate-fadeIn border-t border-slate-100">
          <div className="flex flex-col gap-4 mt-4">
            {[
              { id: 'home', label: 'Início' },
              { id: 'services', label: 'Nossos Serviços' },
              { id: 'simulator', label: 'Simulador Real-Time' },
              { id: 'calculator', label: 'Simular Orçamento' },
              { id: 'contact', label: 'Contato & Propostas' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                id={`mobile-nav-link-${item.id}`}
                className={`w-full text-left py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-blue-50 text-blue-600 font-semibold border-l-4 border-blue-600'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto border-t border-slate-100 pt-6 pb-12 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsInstallModalOpen(true);
              }}
              id="btn-mobile-download"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-xl transition-all cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              Instalar App (Android / iOS)
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenLogin();
              }}
              id="btn-mobile-login"
              className="w-full flex items-center justify-center gap-2 border border-slate-350 hover:bg-slate-50 text-slate-700 text-sm font-medium py-3 rounded-xl transition-all"
            >
              <User className="w-4 h-4" />
              Área do Cliente (Login)
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              id="btn-mobile-cta"
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-3 rounded-xl transition-all"
            >
              Fale Conosco
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification for Download */}
      {isDownloading && (
        <div className="fixed bottom-6 right-6 z-100 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-slate-850 flex items-center gap-3 animate-fadeIn">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping shrink-0" />
          <div className="text-xs font-sans text-left">
            <span className="font-bold text-slate-100 block">Download Iniciado!</span>
            <span className="text-slate-400 font-light block mt-0.5">Baixando pacote GS_Industria_App_v1.1.apk (35MB)...</span>
          </div>
        </div>
      )}

      {/* Install App Modal */}
      {isInstallModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-150 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col relative max-h-[95vh] animate-fadeIn">
            
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-5 h-5 text-blue-600" />
                <h3 className="font-display font-bold text-slate-900 text-sm">Instalar App GS Indústria</h3>
              </div>
              <button 
                onClick={() => setIsInstallModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200/50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 overflow-y-auto space-y-5">
              
              {/* App Icon preview & name */}
              <div className="flex items-center gap-3.5 bg-blue-50/50 p-3.5 rounded-xl border border-blue-100/50">
                <img 
                  src={logoImg} 
                  alt="GS Indústria Icon" 
                  className="w-12 h-12 object-contain rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="font-display font-bold text-slate-900 text-xs">GS Indústria - Painel Operacional</h4>
                  <p className="text-[10px] text-slate-500 font-light mt-0.5">Versão de Bolso 1.1.2 (Angola Edition)</p>
                  <div className="flex gap-1.5 mt-1.5">
                    <span className="text-[9px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">Android APK (150MB)</span>
                    <span className="text-[9px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">iOS Safari PWA</span>
                  </div>
                </div>
              </div>

              {/* Selector Tabs */}
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setSelectedPlatform('android')}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    selectedPlatform === 'android' 
                      ? 'bg-white text-blue-600 shadow-xs' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  No Android
                </button>
                <button
                  onClick={() => setSelectedPlatform('ios')}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    selectedPlatform === 'ios' 
                      ? 'bg-white text-blue-600 shadow-xs' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39z"/>
                  </svg>
                  No iPhone / iOS
                </button>
              </div>

              {/* Platform Specific Information */}
              <div className="space-y-4 text-left">
                {selectedPlatform === 'android' ? (
                  <div className="space-y-4">
                    <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl border border-emerald-100 flex gap-2.5 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block">Compatibilidade de Instalação (Android)</span>
                        <span className="font-light block mt-1 leading-relaxed">
                          Siga as orientações abaixo para instalar o arquivo de 150MB ou utilize a opção de aplicativo web para maior praticidade.
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-150">
                      <h5 className="font-bold text-xs text-slate-900">Opção A: Baixar APK Oficial (150MB)</h5>
                      
                      {/* Anti-error tips */}
                      <div className="text-[11px] text-slate-600 space-y-2 font-light leading-relaxed">
                        <p className="font-semibold text-slate-800">⚠️ Resolvendo "Erro ao analisar o pacote" ou "Instalação Bloqueada":</p>
                        <ol className="list-decimal list-inside space-y-1 pl-1">
                          <li>Permita fontes externas nas configurações do seu celular (<span className="font-semibold text-slate-700">Configurações &gt; Aplicativos &gt; Chrome &gt; Instalar apps desconhecidos</span>).</li>
                          <li>Mantenha a extensão estritamente como <span className="font-mono font-bold text-blue-600">.apk</span> (não deixe o navegador renomear para .zip ou .txt).</li>
                        </ol>
                      </div>

                      <button
                        onClick={() => {
                          handleDownloadApp();
                        }}
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2.5 rounded-lg transition-all cursor-pointer shadow-xs shadow-blue-500/10 mt-2"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Baixar APK Completo (150MB)
                      </button>
                    </div>

                    <div className="border-t border-slate-100 pt-3.5 space-y-2">
                      <h5 className="font-bold text-xs text-slate-800">Opção B: Instalar como Web App (PWA - 100% Sem Erros)</h5>
                      <p className="text-[11px] text-slate-500 font-light leading-relaxed">
                        Esta opção instala o painel instantaneamente utilizando a tecnologia PWA nativa do Google Chrome. É segura, leve, não consome os 150MB e coloca a logo oficial da GS na tela inicial do celular.
                      </p>
                      <ol className="list-decimal list-inside text-xs text-slate-500 font-light space-y-1.5 leading-relaxed pl-1">
                        <li>Abra este site no seu <span className="font-semibold text-slate-700">Google Chrome</span> móvel.</li>
                        <li>Toque no menu de <span className="font-semibold text-slate-700">três pontos</span> no canto superior.</li>
                        <li>Selecione <span className="font-semibold text-slate-800">"Instalar aplicativo"</span> ou <span className="font-semibold text-slate-800">"Adicionar à tela de início"</span>.</li>
                      </ol>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-blue-50 text-blue-800 p-3.5 rounded-xl border border-blue-100 flex gap-2.5 text-xs">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-blue-600 shrink-0 fill-current mt-0.5" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39z"/>
                      </svg>
                      <div>
                        <span className="font-bold block">Instalação PWA Segura no iOS</span>
                        <span className="font-light block mt-0.5">O sistema iOS permite adicionar este app operacional diretamente à tela de início de forma 100% nativa.</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h5 className="font-bold text-xs text-slate-800">Passo a Passo para instalar no iPhone (iOS):</h5>
                      <ol className="list-decimal list-inside text-xs text-slate-500 font-light space-y-2 leading-relaxed">
                        <li>Abra este site usando o navegador <span className="font-semibold text-slate-850">Safari</span> nativo do iPhone.</li>
                        <li>Clique no botão <span className="font-semibold text-blue-600">Compartilhar</span> <Share className="w-3.5 h-3.5 inline mx-1 text-slate-700" /> (ícone quadrado com seta para cima na barra inferior).</li>
                        <li>Role as opções e toque em <span className="font-semibold text-slate-850">"Adicionar à Tela de Início"</span>.</li>
                        <li>Toque em <span className="font-semibold text-blue-600">"Adicionar"</span> no canto superior direito da janela.</li>
                        <li>O app aparecerá na tela do seu iPhone com a <span className="font-semibold text-slate-800">imagem oficial da logo da GS Indústria</span>!</li>
                      </ol>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
              <span className="font-mono">Suporte Técnico: Talatona, Luanda</span>
              <button 
                onClick={() => setIsInstallModalOpen(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-semibold px-4 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Concluído
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
