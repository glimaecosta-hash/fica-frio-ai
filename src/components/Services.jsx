import { servicesData } from '../data/servicesData';
import { ServiceItem } from './ServiceItem';

export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Cabeçalho da Seção */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-3">
            O que fazemos
          </h2>
          <p className="text-slate-600 text-base">
            Conheça em detalhes cada trabalho que realizamos e como podemos ajudar 
            a manter ou montar a estrutura de refrigeração da sua empresa.
          </p>
        </div>

        {/* Lista de Serviços renderizada dinamicamente */}
        <div className="space-y-20 md:space-y-28">
          {servicesData.map((service) => (
            <ServiceItem key={service.id} service={service} />
          ))}
        </div>

      </div>
    </section>
  );
}