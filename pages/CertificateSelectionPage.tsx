
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CertificateOption, UserData, DiagnosisResult } from '../types';
import { CERTIFICATE_OPTIONS } from '../constants';
import CertificateCanvas from '../components/CertificateCanvas';

interface CertificateSelectionPageProps {
  onSelectCertificate: (opt: CertificateOption) => void;
  userData: UserData | null;
  diagnosis: DiagnosisResult | null;
}

const CertificateSelectionPage: React.FC<CertificateSelectionPageProps> = ({ 
  onSelectCertificate,
  userData,
  diagnosis
}) => {
  const navigate = useNavigate();

  if (!userData || !diagnosis) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto py-8 md:py-16 px-4 pb-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Finalize seu Atestado</h2>
        
        {/* Banner de instrução limpo: apenas texto azul, sem caixa e sem emojis */}
        <div className="relative py-4">
          <p className="text-blue-600 font-black text-sm md:text-lg uppercase tracking-[0.25em] leading-relaxed">
            Escolha o período abaixo para <br className="hidden md:block"/> finalizar o seu atestado
          </p>
          <div className="w-12 h-1 bg-blue-100 mx-auto mt-4 rounded-full"></div>
        </div>
      </div>

      {/* Preview do Documento com a Imagem Fornecida */}
      <div className="mb-16">
        <CertificateCanvas 
          userData={userData}
          diagnosis={diagnosis}
          previewMode={true}
        />
        <div className="flex justify-center mt-6">
          <div className="bg-blue-50 border border-blue-100 px-6 py-2 rounded-full">
            <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em]">
               Os dados serão confirmados após a escolha do período
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        {CERTIFICATE_OPTIONS.map((opt) => (
          <div 
            key={opt.days}
            className="bg-white rounded-[2rem] p-5 md:p-8 shadow-lg border-2 border-slate-50 flex flex-col hover:border-blue-600 transition-all hover:-translate-y-2 group relative overflow-hidden active:scale-95 cursor-pointer"
            onClick={() => {
              onSelectCertificate(opt);
              navigate('/pagamento');
            }}
          >
            <div className="absolute top-0 right-0 w-16 h-16 md:w-24 md:h-24 -mr-4 -mt-4 bg-blue-50 rounded-full group-hover:bg-blue-600 transition-colors opacity-40"></div>
            
            <div className="relative z-10 mb-6 md:mb-8">
              <span className="text-2xl md:text-4xl mb-3 block">
                {opt.days >= 10 ? '💊' : '💤'}
              </span>
              <h4 className="text-sm md:text-xl font-black text-slate-900 leading-tight">{opt.label}</h4>
              <p className="text-slate-400 text-[9px] md:text-xs font-bold mt-1 uppercase tracking-wider">Afastamento Total</p>
            </div>

            <div className="mt-auto relative z-10">
              <div className="flex items-baseline gap-1 text-blue-600 mb-4 md:mb-6">
                <span className="text-[10px] md:text-sm font-black uppercase">R$</span>
                <span className="text-xl md:text-4xl font-black">{opt.price.toFixed(2).replace('.', ',')}</span>
              </div>
              
              <button
                className="w-full bg-slate-900 text-white py-3 md:py-4 rounded-2xl font-black text-[10px] md:text-sm group-hover:bg-blue-600 transition-all shadow-md group-hover:shadow-blue-200"
              >
                Selecionar {opt.days}D
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white text-center shadow-2xl">
         <h3 className="text-xl md:text-3xl font-black mb-4">Pronto para Envio Imediato</h3>
         <p className="text-slate-400 text-sm md:text-lg mb-8 font-medium max-w-xl mx-auto">
            Após a confirmação do pagamento, seu atestado com validade jurídica será enviado via WhatsApp e E-mail.
         </p>
         <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest">ICP-Brasil</div>
            <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest">QR Code Seguro</div>
            <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest">Lei nº 14.519/22</div>
         </div>
      </div>

      <button 
        onClick={() => navigate('/diagnostico')}
        className="mt-12 text-slate-400 text-xs font-black uppercase tracking-widest hover:text-slate-600 mx-auto block transition-colors"
      >
        ← Alterar Diagnóstico
      </button>
    </div>
  );
};

export default CertificateSelectionPage;
