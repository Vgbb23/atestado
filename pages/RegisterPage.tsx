
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserData } from '../types';

interface RegisterPageProps {
  onComplete: (data: UserData) => void;
}

const formatCPF = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
};

const formatPhone = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const validateCPF = (cpf: string): boolean => {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(digits[i]) * (10 - i);
  let rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  if (rest !== parseInt(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(digits[i]) * (11 - i);
  rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  if (rest !== parseInt(digits[10])) return false;

  return true;
};

const RegisterPage: React.FC<RegisterPageProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UserData>({
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    nascimento: ''
  });
  const [cpfError, setCpfError] = useState('');
  const [cpfTouched, setCpfTouched] = useState(false);

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setFormData({ ...formData, cpf: formatted });

    const digits = formatted.replace(/\D/g, '');
    if (digits.length === 11) {
      if (!validateCPF(formatted)) {
        setCpfError('CPF inválido. Verifique os números digitados.');
      } else {
        setCpfError('');
      }
    } else {
      setCpfError('');
    }
  };

  const handleCPFBlur = () => {
    setCpfTouched(true);
    const digits = formData.cpf.replace(/\D/g, '');
    if (digits.length > 0 && digits.length < 11) {
      setCpfError('CPF incompleto. Digite os 11 números.');
    } else if (digits.length === 11 && !validateCPF(formData.cpf)) {
      setCpfError('CPF inválido. Verifique os números digitados.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCPF(formData.cpf)) {
      setCpfError('CPF inválido. Verifique os números digitados.');
      setCpfTouched(true);
      return;
    }
    onComplete(formData);
    navigate('/consulta');
  };

  return (
    <div className="max-w-xl mx-auto py-12 md:py-20 px-4">
      <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border border-slate-100">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
          <h2 className="text-3xl font-black text-slate-900">Dados do Paciente</h2>
          <p className="text-slate-500 mt-3 font-medium">Preencha corretamente para emissão do documento médico.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Nome Completo</label>
            <input 
              required
              type="text"
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-500 outline-none transition-all text-slate-800 font-medium"
              placeholder="Ex: João da Silva"
              value={formData.nome}
              onChange={(e) => setFormData({...formData, nome: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">CPF</label>
              <input 
                required
                type="text"
                inputMode="numeric"
                maxLength={14}
                className={`w-full px-5 py-4 rounded-2xl bg-slate-50 border outline-none transition-all text-slate-800 font-medium ${
                  cpfError && cpfTouched
                    ? 'border-red-400 focus:ring-4 focus:ring-red-100 focus:border-red-500'
                    : 'border-slate-200 focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-500'
                }`}
                placeholder="000.000.000-00"
                value={formData.cpf}
                onChange={handleCPFChange}
                onBlur={handleCPFBlur}
              />
              {cpfError && cpfTouched && (
                <p className="text-red-500 text-xs font-medium mt-1.5 px-1">{cpfError}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Nascimento</label>
              <input 
                required
                type="date"
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-500 outline-none transition-all text-slate-800 font-medium"
                value={formData.nascimento}
                onChange={(e) => setFormData({...formData, nascimento: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">E-mail</label>
            <input 
              required
              type="email"
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-500 outline-none transition-all text-slate-800 font-medium"
              placeholder="exemplo@email.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">WhatsApp</label>
            <input 
              required
              type="tel"
              inputMode="numeric"
              maxLength={15}
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-500 outline-none transition-all text-slate-800 font-medium"
              placeholder="(00) 00000-0000"
              value={formData.telefone}
              onChange={(e) => setFormData({...formData, telefone: formatPhone(e.target.value)})}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:-translate-y-1 active:scale-95 mt-6"
          >
            Avançar para Consulta
          </button>
        </form>

        <div className="mt-8 flex items-start gap-3 bg-slate-50 p-4 rounded-2xl">
           <svg className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 19.444a11.954 11.954 0 007.834-14.445 11.955 11.955 0 01-15.668 0zM10 18a9.953 9.953 0 01-6.533-2.454 11.954 11.954 0 0013.066 0A9.953 9.953 0 0110 18z" clipRule="evenodd"/></svg>
           <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
             Seus dados estão protegidos sob a LGPD. Ao continuar, você autoriza o processamento para fins de atendimento médico digital.
           </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
