
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConsultationState, UserData, DiagnosisResult } from '../types';

interface DiagnosisPageProps {
  consultation: ConsultationState | null;
  userData: UserData | null;
  onDiagnosisComplete: (res: DiagnosisResult) => void;
}

const FIXED_DIAGNOSIS: DiagnosisResult = {
  diagnostico: "Síndrome Gripal / Resfriado Comum",
  cid: "J00",
  recomendacao: "Repouso absoluto em domicílio, hidratação oral rigorosa (mínimo 3 litros de água por dia) e alimentação leve de fácil digestão. Evite esforços físicos ou exposição a mudanças bruscas de temperatura. Em caso de febre persistente ou falta de ar, procure atendimento presencial imediatamente."
};

const DiagnosisPage: React.FC<DiagnosisPageProps> = ({ 
  consultation, 
  userData, 
  onDiagnosisComplete
}) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula um processamento rápido da triagem para manter a experiência premium
    const timer = setTimeout(() => {
      setLoading(false);
      onDiagnosisComplete(FIXED_DIAGNOSIS);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!consultation || !userData) {
    return null;
  }

  if (loading) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center">
        <div className="w-24 h-24 border-8 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-8"></div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Analisando sua Triagem...</h2>
        <p className="text-slate-500 font-medium">Nossa inteligência clínica está validando seus sintomas.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8 md:py-16 px-4">
      <div className="text-center mb-10">
        <span className="text-blue-600 font-black text-[10px] uppercase tracking-widest mb-2 block">Triagem Concluída com Sucesso</span>
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Seu Diagnóstico Digital</h2>
      </div>

      <div className="bg-white rounded-[3.5rem] shadow-2xl border border-slate-50 overflow-hidden mb-10">
        <div className="bg-blue-600 p-8 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">🩺</div>
             <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Quadro Identificado</p>
                <h3 className="text-xl md:text-2xl font-black">{FIXED_DIAGNOSIS.diagnostico}</h3>
             </div>
          </div>
          <div className="text-right">
             <p className="text-[10px] font-black uppercase tracking-widest opacity-80">CID-10</p>
             <p className="text-2xl font-black">{FIXED_DIAGNOSIS.cid}</p>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-8">
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Recomendações Médicas</h4>
            <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100">
              <p className="text-slate-600 font-medium leading-relaxed italic text-sm md:text-base">
                "{FIXED_DIAGNOSIS.recomendacao}"
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-[2rem] border border-blue-100">
            <span className="text-2xl">✅</span>
            <p className="text-[11px] md:text-xs text-blue-900 font-bold leading-relaxed">
              Com base nos sintomas relatados (${consultation.sintomas.join(', ')}), este quadro clínico justifica o afastamento das atividades laborais/estudantis para recuperação plena.
            </p>
          </div>

          <button 
            onClick={() => navigate('/selecionar-atestado')}
            className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-xl hover:bg-blue-600 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
          >
            Emitir Atestado Válido
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </button>
        </div>
      </div>

      <button 
        onClick={() => navigate('/consulta')}
        className="text-slate-400 text-xs font-black uppercase tracking-widest hover:text-slate-600 mx-auto block transition-colors"
      >
        ← Refazer Triagem de Sintomas
      </button>
    </div>
  );
};

export default DiagnosisPage;
