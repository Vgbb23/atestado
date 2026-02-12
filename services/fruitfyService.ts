
import { UserData, CertificateOption } from '../types';

const FRUITFY_PRODUCT_ID = process.env.FRUITFY_PRODUCT_ID || '';

export interface PixChargeData {
  order_id?: string;
  status?: string;
  amount?: number;
  pix?: {
    code?: string;
    expires_at?: string;
    qr_code_base64?: string;
  };
  [key: string]: any;
}

export interface PixChargeResponse {
  success: boolean;
  message?: string;
  data?: PixChargeData;
  errors?: Record<string, string[]>;
}

export const createPixCharge = async (
  userData: UserData,
  certificate: CertificateOption
): Promise<PixChargeResponse> => {
  const cpfDigits = userData.cpf.replace(/\D/g, '');
  const phoneDigits = userData.telefone.replace(/\D/g, '');
  const phone = phoneDigits.startsWith('55') ? phoneDigits : `55${phoneDigits}`;
  const amountInCents = Math.round(certificate.price * 100);

  const body = {
    name: userData.nome,
    email: userData.email,
    cpf: cpfDigits,
    phone: phone,
    items: [
      {
        id: FRUITFY_PRODUCT_ID,
        value: amountInCents,
        quantity: 1,
      },
    ],
  };

  console.log('[Fruitfy] Criando cobrança PIX:', body);

  const response = await fetch('/api/pix/charge', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Accept-Language': 'pt_BR',
    },
    body: JSON.stringify(body),
  });

  const data: PixChargeResponse = await response.json();
  console.log('[Fruitfy] Resposta da API:', data);

  if (!response.ok) {
    return {
      success: false,
      message: data.message || `Erro HTTP ${response.status}`,
      errors: data.errors,
    };
  }

  return data;
};

/**
 * Extrai o código PIX copia-e-cola da resposta da API.
 */
export const extractPixCode = (data: PixChargeData): string => {
  return data.pix?.code || '';
};

/**
 * Retorna a URL/src da imagem do QR Code.
 */
export const extractQrCodeImage = (data: PixChargeData): string => {
  // A API retorna o base64 já com prefixo data:image/svg+xml;base64,...
  if (data.pix?.qr_code_base64) return data.pix.qr_code_base64;

  // Fallback: gerar QR code a partir do código PIX
  const pixCode = extractPixCode(data);
  if (pixCode) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(pixCode)}`;
  }

  return '';
};

/**
 * Consulta o status de um pedido pelo order_id.
 * Retorna o status atual: 'waiting_payment', 'paid', 'cancelled', 'refunded'
 */
export interface OrderStatusData {
  status: string;
  paid_at: string | null;
  [key: string]: any;
}

export interface OrderStatusResponse {
  data?: OrderStatusData;
}

export const checkOrderStatus = async (orderId: string): Promise<string> => {
  try {
    const response = await fetch(`/api/order/${orderId}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) return 'waiting_payment';

    const result: OrderStatusResponse = await response.json();
    return result.data?.status || 'waiting_payment';
  } catch {
    console.error('[Fruitfy] Erro ao consultar status do pedido');
    return 'waiting_payment';
  }
};
