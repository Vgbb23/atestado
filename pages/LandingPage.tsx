
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const faqs = [
    { q: "O atestado tem validade nacional?", a: "Sim. Nossos atestados são assinados com certificado digital ICP-Brasil, sendo aceitos em todas as empresas e órgãos públicos conforme a Lei Federal nº 14.519/2022." },
    { q: "Como recebo meu documento?", a: "Assim que finalizada a consulta e validação médica, o atestado é enviado automaticamente para o seu WhatsApp e E-mail cadastrados em formato PDF." },
    { q: "Preciso de agendamento?", a: "Não. Nosso atendimento é imediato. Você inicia a triagem agora e recebe o suporte médico em minutos." },
    { q: "Os médicos são registrados?", a: "Sim, todos os nossos médicos possuem registro ativo no Conselho Regional de Medicina (CRM) e são especialistas em telemedicina." }
  ];

  return (
    <div className="flex flex-col items-center overflow-x-hidden bg-white">
      {/* Hero Section */}
      <section className="relative w-full pt-10 md:pt-20 pb-16 md:pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline ABOVE image */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-100">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            Pronto Atendimento Digital 24h
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight mb-6">
            Consulta Online <br/>
            <span className="text-blue-600">& Atestado Médico</span> <br/>
            Sem Sair de Casa.
          </h1>
          
          <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium mb-10">
            Esqueça as filas. Receba seu atestado médico legal assinado digitalmente no seu celular em poucos minutos. Válido em todo o Brasil.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button 
              onClick={() => navigate('/cadastro')}
              className="w-full sm:w-auto bg-blue-600 text-white px-12 py-6 rounded-[2.5rem] font-black text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 active:scale-95 flex items-center justify-center gap-3"
            >
              Iniciar Consulta Agora
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>

          {/* Hero Image BELOW text */}
          <div className="relative max-w-5xl mx-auto">
            <div className="relative z-10 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop" 
                className="w-full h-[300px] md:h-[500px] object-cover"
                alt="Médico atendendo online"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 right-4 md:right-10 z-20 bg-white p-5 rounded-[2rem] shadow-2xl border border-slate-50 animate-bounce-slow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-100">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                </div>
                <div className="text-left">
                  <p className="font-black text-slate-800 text-xs">Assinatura ICP-Brasil</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Validade Nacional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="w-full py-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Pacientes Satisfeitos", val: "50k+" },
            { label: "Médicos CRM Ativos", val: "120+" },
            { label: "Atendimento em até", val: "10min" },
            { label: "Nota dos Clientes", val: "4.9/5" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl md:text-3xl font-black text-slate-900">{stat.val}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features/Steps */}
      <section id="como-funciona" className="w-full py-20 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">Como Funciona</h2>
            <p className="text-slate-500 font-medium">O processo é simples, rápido e 100% digital.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { t: "1. Cadastro e Triagem", d: "Informe seus dados e descreva seus sintomas em nossa plataforma segura.", icon: "📋" },
              { t: "2. Análise Médica", d: "Nossos médicos analisam seu caso e emitem o diagnóstico digital.", icon: "🩺" },
              { t: "3. Receba o Atestado", d: "O documento assinado chega no seu WhatsApp e E-mail instantaneamente.", icon: "📱" },
            ].map((step, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 group hover:bg-blue-600 transition-all">
                <div className="text-5xl mb-6">{step.icon}</div>
                <h4 className="text-xl font-black text-slate-900 mb-3 group-hover:text-white transition-colors">{step.t}</h4>
                <p className="text-slate-500 text-sm font-medium leading-relaxed group-hover:text-blue-100 transition-colors">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Info */}
      <section id="seguranca" className="w-full py-20 bg-slate-900 px-4 rounded-[3rem] md:rounded-[5rem] mb-12 max-w-[95%] mx-auto">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-black mb-8">Segurança Médica Garantida</h2>
          <p className="text-slate-400 text-lg mb-12 font-medium">
            Seguimos rigorosamente as normas do Conselho Federal de Medicina (CFM) e a Lei Federal de Telemedicina. Seus dados estão protegidos pela LGPD.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <div className="bg-white/10 px-6 py-3 rounded-full border border-white/10 text-xs font-black uppercase tracking-widest">Assinatura ICP-Brasil</div>
             <div className="bg-white/10 px-6 py-3 rounded-full border border-white/10 text-xs font-black uppercase tracking-widest">QR Code de Autenticidade</div>
             <div className="bg-white/10 px-6 py-3 rounded-full border border-white/10 text-xs font-black uppercase tracking-widest">Válido para Empresas e Faculdades</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full py-20 bg-white px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-slate-50 rounded-[2.5rem] border border-slate-100 overflow-hidden cursor-pointer">
                <summary className="flex items-center justify-between p-6 md:p-8 font-black text-slate-800 list-none text-base md:text-lg">
                  {f.q}
                  <span className="p-2 bg-white rounded-full group-open:rotate-180 transition-transform shadow-sm">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </summary>
                <div className="px-8 pb-8 pt-0 text-slate-500 font-medium leading-relaxed">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Replaced fixed mobile footer with a normal CTA section */}
      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[4rem] p-12 md:p-20 text-center text-white shadow-2xl">
          <h2 className="text-4xl md:text-6xl font-black mb-6">Pronto para ser atendido?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto font-medium">
            Inicie seu processo agora mesmo. Atendimento 24h por dia, 7 dias por semana.
          </p>
          <button 
            onClick={() => navigate('/cadastro')}
            className="bg-white text-blue-600 px-16 py-7 rounded-[2rem] font-black text-2xl hover:bg-slate-50 transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            Iniciar Agora
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
