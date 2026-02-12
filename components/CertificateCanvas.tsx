
import React, { useEffect, useRef } from 'react';
import { UserData, DiagnosisResult, CertificateOption } from '../types';

interface CertificateCanvasProps {
  userData: UserData;
  diagnosis: DiagnosisResult;
  certificate?: CertificateOption;
  previewMode?: boolean;
}

const CertificateCanvas: React.FC<CertificateCanvasProps> = ({ userData, diagnosis, certificate, previewMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Imagem de template (Unimed Palmas style)
  const TEMPLATE_URL = "https://i.ibb.co/7sfbR7k/Chat-GPT-Image-Feb-11-2026-10-53-12-PM.png"; 

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = TEMPLATE_URL;

    img.onload = () => {
      // Ajusta o canvas para o tamanho real da imagem (alta resolução)
      canvas.width = img.width;
      canvas.height = img.height;

      // Desenha o template original
      ctx.drawImage(img, 0, 0);

      // --- DADOS DINÂMICOS ---
      const agora = new Date();
      const dia = agora.getDate().toString().padStart(2, '0');
      const mes = (agora.getMonth() + 1).toString().padStart(2, '0');
      const ano = agora.getFullYear();
      const hora = agora.getHours().toString().padStart(2, '0');
      const minuto = agora.getMinutes().toString().padStart(2, '0');
      const dataFormatada = `${dia}/${mes}/${ano}`;
      const horaFormatada = `${hora}:${minuto}`;

      const nome = userData.nome.toUpperCase();
      const cpf = userData.cpf;
      const dias = certificate ? certificate.days.toString() : "___";

      // --- CONFIGURAÇÃO DO TEXTO SOBREPOSTO ---
      ctx.fillStyle = "#000000"; 
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height * 0.48; // Leve ajuste para cima do centro absoluto
      
      // Montagem do parágrafo solicitado
      const textoCompleto = `Atesto para os devidos fins que o Sr.(a) ${nome} portador do RG: ________ e do CPF: ${cpf}, foi atendido no consultório médico no dia ${dataFormatada} às ${horaFormatada} horas, necessitando de ${dias} dias de repouso a partir de ${dataFormatada}, por motivo de doença.`;

      // Função para quebrar texto
      const wrapText = (context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
        const words = text.split(' ');
        let line = '';
        let lines = [];

        for (let n = 0; n < words.length; n++) {
          let testLine = line + words[n] + ' ';
          let metrics = context.measureText(testLine);
          let testWidth = metrics.width;
          if (testWidth > maxWidth && n > 0) {
            lines.push(line);
            line = words[n] + ' ';
          } else {
            line = testLine;
          }
        }
        lines.push(line);

        const totalHeight = lines.length * lineHeight;
        let startY = y - (totalHeight / 2);

        for (let k = 0; k < lines.length; k++) {
          context.fillText(lines[k], x, startY + (k * lineHeight));
        }
      };

      // Fonte pequena conforme solicitado anteriormente (15px)
      ctx.font = "500 15px 'Inter', sans-serif";
      
      // AUMENTADO O MAXWIDTH PARA 88% DA LARGURA: 
      const adjustedMaxWidth = canvas.width * 0.88;
      wrapText(ctx, textoCompleto, centerX, centerY, adjustedMaxWidth, 26);

      // --- MENSAGEM INSTRUCIONAL (AGORA MAIS VISÍVEL) ---
      if (previewMode) {
        ctx.save();
        // Aumentado a visibilidade (opacity) conforme solicitado
        ctx.globalAlpha = 0.8; 
        ctx.fillStyle = "#2563eb"; // Azul mais chamativo
        ctx.font = "bold italic 18px 'Inter', sans-serif"; // Maior e em negrito
        
        // Posicionado estrategicamente para ser visto imediatamente
        ctx.fillText("(selecione o período abaixo para finalizar o atestado)", centerX, centerY + 120);
        ctx.restore();
      }
    };
  }, [userData, diagnosis, certificate, previewMode]);

  const downloadCertificate = () => {
    if (previewMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `atestado-medico-${userData.nome.replace(/\s+/g, '-').toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-4xl mx-auto">
      <div className={`relative w-full overflow-hidden rounded-xl border-2 ${previewMode ? 'border-blue-400 shadow-2xl ring-4 ring-blue-50' : 'border-white shadow-2xl'} bg-white p-1`}>
        <canvas 
          ref={canvasRef} 
          className="w-full h-auto"
          style={{ maxWidth: '100%', imageRendering: 'auto' }}
        />
        {previewMode && (
            <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none">
                 <div className="bg-blue-600 px-6 py-2 rounded-full shadow-xl border border-white/20">
                    <p className="text-white font-black text-[10px] uppercase tracking-[0.3em]">Minuta em Edição</p>
                 </div>
            </div>
        )}
      </div>
      
      {!previewMode && (
        <button 
          onClick={downloadCertificate}
          className="w-full bg-blue-600 text-white py-6 rounded-3xl font-black flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Baixar Documento em Alta Definição
        </button>
      )}
    </div>
  );
};

export default CertificateCanvas;
