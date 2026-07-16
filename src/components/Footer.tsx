import { Database, ShieldCheck, Mail, Phone, ExternalLink } from 'lucide-react';
import logoImg from '../assets/images/gs_industria_logo_1784171623148.jpg';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 border-t border-slate-950 relative overflow-hidden text-left">
      {/* Subtle bottom glows */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Footer Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-800 pb-12">
          
          {/* Brand Info (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2.5 group text-left focus:outline-hidden"
              id="btn-footer-logo-top"
            >
              <div className="group-hover:opacity-90 transition-opacity flex items-center justify-center">
                <img 
                  src={logoImg} 
                  alt="GS Indústria Logo" 
                  className="w-10 h-10 object-contain rounded-lg border border-slate-800 bg-white p-0.5 shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-tight text-white block leading-tight">
                  GS <span className="text-blue-400 font-medium text-xs tracking-widest uppercase ml-1">Indústria</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400 block -mt-0.5 uppercase tracking-wider">
                  Gestão de Dados & Software
                </span>
              </div>
            </button>

            <p className="text-xs text-slate-400 font-sans font-light leading-relaxed max-w-sm">
              Especialistas em engenharia de dados, construção de plataformas de software robustas 
              e BI unificado. Ajudamos empresas a estruturar processos analíticos eficientes e seguros.
            </p>

            {/* System Live Status */}
            <div className="inline-flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              <span className="text-[10px] font-mono text-slate-300">
                Sistemas GS: <strong className="text-emerald-400 font-bold">100% OPERACIONAIS</strong>
              </span>
            </div>
          </div>

          {/* Quick links (3 Cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
              Sitemap
            </h4>
            <ul className="space-y-2.5 text-xs font-sans font-light">
              {[
                { id: 'home', label: 'Início / Apresentação' },
                { id: 'services', label: 'Especialidades & Serviços' },
                { id: 'simulator', label: 'Console do Simulador' },
                { id: 'calculator', label: 'Simulador de Orçamento' },
                { id: 'contact', label: 'Fale Conosco' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToId(link.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                    id={`footer-link-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance & Security (4 Cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
              Segurança & Conformidade
            </h4>
            
            <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
              Nossa operação de software e engenharia segue rigorosamente as diretrizes da 
              <strong> LGPD (Lei Geral de Proteção de Dados - Lei nº 13.709/2018)</strong>, 
              garantindo que todas as pipelines contem com criptografia em trânsito e repouso.
            </p>

            <div className="flex gap-4 pt-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>ISO 27001 Ready</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>LGPD Compliant</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-mono text-slate-500">
            © {new Date().getFullYear()} GS Gestão de Dados & Software S/A. Todos os direitos reservados.
          </p>
          
          <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500">
            <a href="#contact" onClick={() => scrollToId('contact')} className="hover:text-slate-300">Termos de Uso</a>
            <span>•</span>
            <a href="#contact" onClick={() => scrollToId('contact')} className="hover:text-slate-300">Políticas de Privacidade</a>
            <span>•</span>
            <div className="flex items-center gap-0.5">
              <span>Host</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
