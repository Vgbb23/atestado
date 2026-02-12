
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConsultationState } from '../types';

interface ConsultationPageProps {
  onComplete: (data: ConsultationState) => void;
}

const SYMPTOMS_LIST = [
  { id: 'febre', label: 'Febre', icon: '🌡️' },
  { id: 'tosse', label: 'Tosse', icon: '😫' },
  { id: 'dor_cabeca', label: 'Dor de Cabeça', icon: '🧠' },
  { id: 'dor_corpo', label: 'Dor no Corpo', icon: '🦴' },
  { id: 'coriza', label: 'Nariz Entupido', icon: '🤧' },
  { id: 'dor_garganta', label: 'Dor de Garganta', icon: '👄' },
  { id: 'cansaco', label: 'Cansaço', icon: '😴' },
  { id: 'diarreia', label: 'Diarreia', icon: '🚽' },
  { id: 'nausea', label: 'Vômito/Náusea', icon: '🤢' },
  { id: 'falta_ar', label: 'Falta de Ar', icon: '🫁' },
  { id: 'calafrios', label: 'Calafrios', icon: '🥶' },
  { id: 'indisposicao', label: 'Mal-estar', icon: '🤒' },
];

const ConsultationPage: React.FC<ConsultationPageProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<ConsultationState>({
    sintomas: [],
    sintomasExtras: '',
    duracao: '',
    severidade: 5,
    impacto: '',
    historico: '',
    outrasInformacoes: ''
  });

  const toggleSymptom = (symptom: string) => {
    setData(prev => ({
      ...prev,
      sintomas: prev.sintomas.includes(symptom)
        ? prev.sintomas.filter(s => s !== symptom)
        : [...prev.sintomas, symptom]
    }));
  };

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (step < 5) {
      setStep(step + 1);
    } else {
      onComplete(data);
      navigate('/diagnostico');
    }
  };

  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(step - 1);
  };

  return (
    <div className="max-w-2xl mx-auto py-6 md:py-12 px-4 pb-32 md:pb-12">
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-slate-100 h-2 w-full">
          <div 
            className="bg-blue-600 h-full transition-all duration-500" 
            style={{ width: `${(step / 5) * 100}%` }}
          ></div>
        </div>
        
        <div className="p-8 md:p-12">
          <div className="mb-8">
            <span className="text-blue-600 font-black text-[10px] uppercase tracking-widest mb-2 block">Triagem Médica • {step}/5</span>
            <h3 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">
              {step === 1 && "O que você está sentindo?"}
              {step === 2 && "Duração dos Sintomas"}
              {step === 3 && "Intensidade da Dor"}
              {step === 4 && "Impacto no Dia a Dia"}
              {step === 5 && "Histórico e Conclusão"}
            </h3>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {SYMPTOMS_LIST.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => toggleSymptom(s.label)}
                    className={`p-5 rounded-3xl border-2 transition-all flex flex-col items-center text-center gap-2 group active:scale-95 ${
                      data.sintomas.includes(s.label)
                        ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md ring-4 ring-blue-50'
                        : 'border-slate-50 bg-slate-50/50 text-slate-500 hover:border-slate-200'
                    }`}
                  >
                    <span className="text-3xl">{s.icon}</span>
                    <span className="text-xs font-black uppercase tracking-tight">{s.label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block px-1">Algo mais?</label>
                <input 
                  type="text"
                  placeholder="Descreva algum outro sintoma..."
                  className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-blue-50 focus:bg-white transition-all font-medium"
                  value={data.sintomasExtras}
                  onChange={(e) => setData({...data, sintomasExtras: e.target.value})}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10">
              <div>
                <h4 className="font-black text-slate-800 mb-6 text-sm uppercase tracking-widest">Há quanto tempo começaram?</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Hoje mesmo', 'Há 2 ou 3 dias', 'Há 4 ou 7 dias', 'Há mais de uma semana'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setData({...data, duracao: opt})}
                      className={`p-5 rounded-[2rem] border-2 transition-all font-black text-sm uppercase tracking-widest ${
                        data.duracao === opt 
                          ? 'border-blue-600 bg-blue-50 text-blue-700' 
                          : 'border-slate-50 bg-slate-50 text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-10">
              <div>
                <h4 className="font-black text-slate-800 mb-6 text-sm uppercase tracking-widest">Qual o nível do seu desconforto?</h4>
                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    className="w-full h-4 bg-slate-200 rounded-full appearance-none cursor-pointer accent-blue-600 mb-6"
                    value={data.severidade}
                    onChange={(e) => setData({...data, severidade: parseInt(e.target.value)})}
                  />
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                    <span className={data.severidade <= 3 ? 'text-green-500' : 'text-slate-400'}>Leve</span>
                    <span className={data.severidade > 3 && data.severidade <= 7 ? 'text-amber-500' : 'text-slate-400'}>Moderada</span>
                    <span className={data.severidade > 7 ? 'text-red-500' : 'text-slate-400'}>Intensa</span>
                  </div>
                  <div className="text-center">
                    <span className="text-6xl font-black text-slate-900">{data.severidade}</span>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-2">Escala de 1 a 10</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <p className="text-slate-500 font-medium text-sm leading-relaxed">
                Como esses sintomas estão afetando suas atividades diárias? (Trabalho, estudos, sono, etc)
              </p>
              <textarea 
                className="w-full px-8 py-8 rounded-[2.5rem] bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-blue-50 outline-none transition-all min-h-[150px] text-lg font-medium"
                placeholder="Ex: Não consigo me concentrar, sinto muita fraqueza para levantar..."
                value={data.impacto}
                onChange={(e) => setData({...data, impacto: e.target.value})}
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block px-1">Alergias ou Medicamentos Contínuos?</label>
                <textarea 
                  className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-blue-50 transition-all font-medium mb-6"
                  placeholder="Ex: Sou alérgico a dipirona e tomo remédio para pressão..."
                  value={data.historico}
                  onChange={(e) => setData({...data, historico: e.target.value})}
                />
              </div>
              
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block px-1">Observações Finais</label>
                <input 
                  type="text"
                  placeholder="Mais alguma coisa que deseja relatar ao médico?"
                  className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-blue-50 transition-all font-medium"
                  value={data.outrasInformacoes}
                  onChange={(e) => setData({...data, outrasInformacoes: e.target.value})}
                />
              </div>

              <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 flex gap-4">
                <span className="text-2xl">📋</span>
                <p className="text-[11px] text-blue-900 leading-snug font-bold">
                  Sua triagem será processada por nossa inteligência clínica para gerar o seu diagnóstico oficial.
                </p>
              </div>
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            {step > 1 && (
              <button 
                onClick={prevStep}
                className="w-full sm:flex-1 py-5 rounded-[2rem] font-black text-slate-400 border-2 border-slate-50 hover:bg-slate-50 transition-all active:scale-95"
              >
                Voltar
              </button>
            )}
            <button 
              onClick={nextStep}
              disabled={(step === 1 && data.sintomas.length === 0) || (step === 2 && !data.duracao)}
              className="w-full sm:flex-[2] bg-blue-600 text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-30"
            >
              {step === 5 ? 'Finalizar Triagem' : 'Próxima Etapa'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationPage;
