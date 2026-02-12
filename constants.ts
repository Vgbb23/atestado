
import { CertificateOption } from './types';

export const CERTIFICATE_OPTIONS: CertificateOption[] = [
  { days: 1, price: 39.90, label: '1 Dia de Afastamento' },
  { days: 3, price: 49.90, label: '3 Dias de Afastamento' },
  { days: 5, price: 69.90, label: '5 Dias de Afastamento' },
  { days: 10, price: 89.90, label: '10 Dias de Afastamento' },
  { days: 15, price: 99.90, label: '15 Dias de Afastamento' },
  { days: 30, price: 149.90, label: '30 Dias de Afastamento' },
];

// PIX agora é gerado dinamicamente via API Fruitfy (ver services/fruitfyService.ts)
