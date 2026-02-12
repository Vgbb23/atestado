
export interface UserData {
  nome: string;
  cpf: string;
  email: string;
  telefone: string;
  nascimento: string;
}

export interface ConsultationState {
  sintomas: string[];
  sintomasExtras: string;
  duracao: string;
  severidade: number;
  impacto: string;
  historico: string;
  outrasInformacoes: string;
}

export interface DiagnosisResult {
  diagnostico: string;
  recomendacao: string;
  cid: string;
}

export interface CertificateOption {
  days: number;
  price: number;
  label: string;
}
