
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Logo = ({ light = false }: { light?: boolean }) => (
  <div className="flex items-center gap-2 group">
    <div className={`w-10 h-10 ${light ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'} rounded-xl flex items-center justify-center font-black text-xl shadow-lg ${light ? '' : 'shadow-blue-100'} group-hover:rotate-12 transition-transform`}>
      ✚
    </div>
    <span className={`text-xl font-black ${light ? 'text-white' : 'text-slate-900'} tracking-tight`}>
      TeleDoc<span className="text-blue-500">Brasil</span>
    </span>
  </div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button onClick={() => scrollToSection('como-funciona')} className="hover:text-blue-600 transition-colors">Como Funciona</button>
            <button onClick={() => scrollToSection('seguranca')} className="hover:text-blue-600 transition-colors">Segurança</button>
            <button 
              onClick={() => navigate('/cadastro')}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
            >
              Iniciar Consulta
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-xl">
            <button onClick={() => { setIsMenuOpen(false); navigate('/'); }} className="w-full text-left py-2 font-medium text-slate-600 hover:text-blue-600 border-b border-slate-50">Início</button>
            <button onClick={() => scrollToSection('como-funciona')} className="w-full text-left py-2 font-medium text-slate-600 hover:text-blue-600 border-b border-slate-50">Como Funciona</button>
            <button onClick={() => scrollToSection('seguranca')} className="w-full text-left py-2 font-medium text-slate-600 hover:text-blue-600 border-b border-slate-50">Segurança</button>
            <button 
              onClick={() => { setIsMenuOpen(false); navigate('/cadastro'); }}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-md"
            >
              Iniciar Consulta Rápida
            </button>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <Logo light />
            </div>
            <p className="mt-2 text-sm leading-relaxed max-w-md">
              Líder em telemedicina no Brasil. Conectamos você a médicos especialistas para consultas imediatas e emissão de documentos com validade jurídica nacional.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Institucional</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => navigate('/')} className="hover:text-blue-400 transition-colors">Quem Somos</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Termos de Uso</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Privacidade</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Suporte</h4>
            <ul className="space-y-4 text-sm">
              <li><button className="hover:text-blue-400 transition-colors">Validar Documento</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Fale Conosco</button></li>
              <li className="pt-2">
                <p className="text-xs text-slate-500">atendimento@teledocbrasil.com.br</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800 text-[10px] md:text-xs text-slate-500 text-center space-y-2">
          <p>© 2024 TeleDoc Brasil. Todos os direitos reservados.</p>
          <p>Responsável Técnico: Dr. Carlos Eduardo de Almeida - CRM/SP 123456</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
