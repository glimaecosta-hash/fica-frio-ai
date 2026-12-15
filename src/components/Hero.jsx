import { ArrowDown } from 'lucide-react';
// Troque 'hero-camara.jpg' pelo nome exato da imagem que você salvou em assets
import heroBg from '../assets/foto_1.jpg';

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-slate-900 overflow-hidden">

      {/* Camada 1: Imagem de Fundo */}
      <img
        src={heroBg}
        alt="Interior de câmara fria comercial em aço inox"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Camada 2: Máscara Escura (Gradiente para dar leitura ao texto) */}
      <div
        className="absolute inset-0 bg-linear-to-r from-[#061322]/95 via-[#081b30]/80 to-[#081b30]/25"
        aria-hidden="true"
      />

      {/* Camada 3: Conteúdo Principal (z-10 para ficar acima das camadas anteriores) */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="max-w-2xl">

          {/* Subtítulo / Tag superior */}
          <span className="inline-block text-xs font-semibold tracking-widest text-sky-400 uppercase mb-4">
            Refrigeração Comercial e Industrial
          </span>

          {/* Título Principal (H1 - o mais importante da página para o Google/SEO) */}
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-bold text-white leading-[1.12] tracking-tight mb-6">
            Refrigeração sob controle para o seu negócio não parar.
          </h1>

          {/* Parágrafo de apoio */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-9 max-w-xl">
            Somos a Fica Frio aí, especialistas em manutenção de refrigeradores
            e montagem de câmaras frias para comércios que dependem de
            temperatura estável todos os dias.
          </p>

          {/* Botão de Ação (CTA) */}
          <a
            href="#services"
            className="inline-flex items-center gap-2.5 bg-[#0284C7] hover:bg-sky-500 text-white font-medium text-sm px-6 py-3.5 rounded-md transition-all shadow-lg shadow-sky-900/30 hover:-translate-y-0.5"
          >
            <span>Conhecer nossos serviços</span>
            <ArrowDown size={16} />
          </a>

        </div>
      </div>

    </section>
  );
}