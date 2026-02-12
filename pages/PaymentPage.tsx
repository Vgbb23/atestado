
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { CertificateOption, UserData, DiagnosisResult } from '../types';
import { sendNotifications } from '../services/notificationService';
import { createPixCharge, extractPixCode, extractQrCodeImage, checkOrderStatus, PixChargeData } from '../services/fruitfyService';
import CertificateCanvas from '../components/CertificateCanvas';

interface PaymentPageProps {
  certificate: CertificateOption | null;
  userData: UserData | null;
  diagnosis: DiagnosisResult | null;
}

type PaymentStatus = 'loading' | 'pending' | 'processing' | 'completed' | 'error';

const POLL_INTERVAL = 5000; // 5 segundos

const PaymentPage: React.FC<PaymentPageProps> = ({ certificate, userData, diagnosis }) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900);
  const [status, setStatus] = useState<PaymentStatus>('loading');
  const [pixData, setPixData] = useState<PixChargeData | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const chargeCreated = useRef(false);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const orderId = useRef<string>('');

  const handlePaymentConfirmed = useCallback(async () => {
    setStatus('processing');
    if (userData) {
      await sendNotifications(userData);
    }
    setStatus('completed');
  }, [userData]);

  // Polling do status do pedido
  const startPolling = useCallback((id: string) => {
    if (pollingRef.current) clearInterval(pollingRef.current);

    pollingRef.current = setInterval(async () => {
      const orderStatus = await checkOrderStatus(id);
      console.log(`[Fruitfy] Status do pedido: ${orderStatus}`);

      if (orderStatus === 'paid') {
        if (pollingRef.current) clearInterval(pollingRef.current);
        pollingRef.current = null;
        handlePaymentConfirmed();
      } else if (orderStatus === 'cancelled' || orderStatus === 'refunded') {
        if (pollingRef.current) clearInterval(pollingRef.current);
        pollingRef.current = null;
        setErrorMsg('Pagamento cancelado ou expirado.');
        setStatus('error');
      }
    }, POLL_INTERVAL);
  }, [handlePaymentConfirmed]);

  useEffect(() => {
    if (!certificate || !userData) {
      navigate('/');
      return;
    }

    if (chargeCreated.current) return;
    chargeCreated.current = true;

    const generateCharge = async () => {
      try {
        setStatus('loading');
        const response = await createPixCharge(userData, certificate);

        if (response.success && response.data) {
          setPixData(response.data);
          setStatus('pending');

          // Salvar order_id e iniciar polling
          const id = response.data.order_id || '';
          orderId.current = id;
          if (id) {
            startPolling(id);
          }
        } else {
          const errDetail = response.errors
            ? Object.values(response.errors).flat().join(', ')
            : '';
          setErrorMsg(response.message || 'Erro ao gerar cobrança PIX.');
          if (errDetail) setErrorMsg(prev => `${prev} (${errDetail})`);
          setStatus('error');
        }
      } catch (error: any) {
        console.error('[Fruitfy] Erro:', error);
        setErrorMsg('Erro de conexão com o servidor. Tente novamente.');
        setStatus('error');
      }
    };

    generateCharge();

    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(timer);
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, [certificate, userData, navigate, startPolling]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const pixCode = pixData ? extractPixCode(pixData) : '';
  const qrCodeImage = pixData ? extractQrCodeImage(pixData) : '';

  const handleCopy = () => {
    if (pixCode) {
      navigator.clipboard.writeText(pixCode);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleRetry = () => {
    chargeCreated.current = false;
    setErrorMsg('');
    setStatus('loading');
    if (certificate && userData) {
      const retry = async () => {
        try {
          const response = await createPixCharge(userData, certificate);
          if (response.success && response.data) {
            setPixData(response.data);
            setStatus('pending');
            const id = response.data.order_id || '';
            orderId.current = id;
            if (id) startPolling(id);
          } else {
            setErrorMsg(response.message || 'Erro ao gerar cobrança PIX.');
            setStatus('error');
          }
        } catch {
          setErrorMsg('Erro de conexão. Tente novamente.');
          setStatus('error');
        }
      };
      retry();
    }
  };

  // ── Tela de documento pronto ──
  if (status === 'completed' && userData && diagnosis && certificate) {
    return (
      <div className="max-w-4xl mx-auto py-8 md:py-16 px-4 pb-24">
        <div className="bg-white rounded-[3.5rem] shadow-2xl border border-slate-50 p-8 md:p-16 text-center animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-100">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Documento Pronto!</h2>
          <p className="text-slate-500 mt-4 font-medium max-w-lg mx-auto">
            Seu atestado médico já foi gerado e enviado para seus contatos. Você também pode visualizá-lo abaixo.
          </p>

          <div className="mt-12 mb-16">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Pré-visualização do Documento</h4>
            <CertificateCanvas 
              userData={userData}
              diagnosis={diagnosis}
              certificate={certificate}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-3xl border border-slate-100">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 text-2xl">📱</div>
              <div className="text-left">
                <p className="font-black text-slate-800 text-sm">WhatsApp</p>
                <p className="text-xs text-slate-400 font-medium">{userData?.telefone}</p>
              </div>
              <div className="ml-auto text-green-500 font-black text-[10px] uppercase tracking-widest">Enviado</div>
            </div>

            <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-3xl border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl">📧</div>
              <div className="text-left">
                <p className="font-black text-slate-800 text-sm">E-mail</p>
                <p className="text-xs text-slate-400 font-medium">{userData?.email}</p>
              </div>
              <div className="ml-auto text-green-500 font-black text-[10px] uppercase tracking-widest">Enviado</div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/')}
            className="mt-12 w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-xl hover:bg-blue-600 transition-all shadow-xl active:scale-95"
          >
            Concluir Atendimento
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 md:py-16 px-4 pb-20">
      <div className="bg-white rounded-[3.5rem] shadow-2xl border border-slate-50 p-8 md:p-16 text-center">

        {/* ── Loading: gerando cobrança ── */}
        {status === 'loading' && (
          <div className="py-20 flex flex-col items-center">
            <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-8"></div>
            <h2 className="text-2xl font-black text-slate-900">Gerando PIX...</h2>
            <p className="text-slate-400 mt-2 font-bold text-xs uppercase tracking-widest">Criando cobrança para {userData?.nome}</p>
          </div>
        )}

        {/* ── Erro ── */}
        {status === 'error' && (
          <div className="py-16 flex flex-col items-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-black text-slate-900">Erro ao gerar PIX</h2>
            <p className="text-slate-500 mt-3 font-medium max-w-md">{errorMsg}</p>
            <button
              onClick={handleRetry}
              className="mt-8 bg-blue-600 text-white py-4 px-10 rounded-2xl font-black text-base hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95"
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {/* ── Processando pagamento ── */}
        {status === 'processing' && (
          <div className="py-20 flex flex-col items-center">
            <div className="w-20 h-20 border-4 border-green-100 border-t-green-600 rounded-full animate-spin mb-8"></div>
            <h2 className="text-2xl font-black text-slate-900">Pagamento Confirmado!</h2>
            <p className="text-slate-400 mt-2 font-bold text-xs uppercase tracking-widest">Gerando atestado para {userData?.nome}...</p>
          </div>
        )}

        {/* ── PIX pendente ── */}
        {status === 'pending' && (
          <>
            <h2 className="text-3xl font-black text-slate-900 leading-tight tracking-tight">Pagamento PIX</h2>
            <p className="text-slate-400 mt-2 font-bold uppercase tracking-widest text-[10px]">Liberação imediata pós-pagamento</p>

            <div className="mt-10 bg-slate-50 rounded-[3rem] p-8 md:p-12 border border-slate-100">
              {qrCodeImage && (
                <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 inline-block mb-10">
                  <img 
                    src={qrCodeImage} 
                    alt="PIX QR Code" 
                    className="w-48 h-48 md:w-56 md:h-56"
                  />
                </div>
              )}

              <div className="space-y-8">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Valor do Atestado ({certificate?.days} dias)</p>
                  <p className="text-5xl font-black text-blue-600 tracking-tighter">R$ {certificate?.price.toFixed(2).replace('.', ',')}</p>
                </div>

                {pixCode && (
                  <div className="space-y-3">
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Código PIX Copia e Cola</label>
                    <div className="flex flex-col gap-3">
                      <div className="bg-white border border-slate-200 px-6 py-4 rounded-2xl text-[10px] font-mono truncate text-slate-400 select-all">
                        {pixCode}
                      </div>
                      <button 
                        onClick={handleCopy}
                        className={`w-full py-5 rounded-2xl font-black text-base transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 ${
                          copied ? 'bg-green-500 text-white shadow-green-100' : 'bg-slate-900 text-white shadow-slate-200'
                        }`}
                      >
                        {copied ? (
                          <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                            Copiado!
                          </>
                        ) : (
                          <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                            Copiar Código PIX
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-12 space-y-6">
              <div className="flex items-center justify-center gap-3 text-blue-600 bg-blue-50 py-3 px-6 rounded-full inline-flex font-black text-[10px] uppercase tracking-widest">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                Verificando pagamento automaticamente...
              </div>

              <p className="text-[10px] text-slate-400 font-bold">
                Expira em: <span className="text-slate-900 font-black">{formatTime(timeLeft)}</span>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
