import { Check } from 'lucide-react';

export function ServiceItem({ service }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
      
      {/* Bloco da Imagem */}
      <div className={service.reverse ? 'md:order-2' : 'md:order-1'}>
        <div className="overflow-hidden rounded-xl shadow-md border border-slate-100 bg-slate-100">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="w-full h-80 sm:h-90 object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Bloco de Conteúdo */}
      <div className={service.reverse ? 'md:order-1' : 'md:order-2'}>
        <span className="inline-block text-xs font-bold tracking-widest text-sky-600 uppercase mb-2">
          {service.tag}
        </span>
        
        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4">
          {service.title}
        </h3>
        
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Lista de diferenciais com ícone Check */}
        <ul className="space-y-3">
          {service.highlights.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-sm text-slate-700">
              <Check 
                size={16} 
                strokeWidth={2.5} 
                className="text-sky-600 shrink-0 mt-0.5" 
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}