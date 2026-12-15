import { MessageCircle } from 'lucide-react';

export function CtaWhatsapp() {
  const phoneNumber = '5531984318932';
  const defaultMessage =
    'Olá! Vim pelo site da Fica Frio aí e gostaria de solicitar um orçamento.';
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <section id="contact" className="bg-[#062442] py-20 md:py-24 text-center">
      <div className="max-w-3xl mx-auto px-6">
        
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          Fale direto com a nossa equipe pelo WhatsApp
        </h2>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-9">
          Precisa de manutenção em um refrigerador ou quer planejar a montagem de uma câmara 
          fria? Clique no botão abaixo para conversar agora e solicitar seu orçamento.
        </p>

        {/* Botão Verde de Conversão */}
        <div className="flex flex-col items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-md transition-all shadow-lg shadow-black/25 hover:-translate-y-0.5"
          >
            <MessageCircle size={20} strokeWidth={2.2} />
            <span>Entrar em contato via WhatsApp</span>
          </a>

          <span className="text-xs text-slate-400 mt-1">
            WhatsApp: (31) 98431-8932
          </span>
        </div>

      </div>
    </section>
  );
}