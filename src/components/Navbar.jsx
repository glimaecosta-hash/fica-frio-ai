import { Snowflake } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="text-sky-600 transition-transform duration-300 group-hover:rotate-45">
            <Snowflake size={24} strokeWidth={2.2} />
          </div>
          <span className="font-bold text-slate-900 text-lg tracking-tight">
            Fica Frio aí
          </span>
        </a>

        
        <nav className="flex items-center gap-6 md:gap-8">
          <a 
            href="#about" 
            className="hidden sm:inline-block text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors"
          >
            A Empresa
          </a>
          <a 
            href="#services" 
            className="hidden sm:inline-block text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors"
          >
            Serviços
          </a>
          <a 
            href="#contact" 
            className="bg-[#0B2545] hover:bg-sky-900 text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors shadow-sm"
          >
            Contato
          </a>
        </nav>

      </div>
    </header>
  );
}