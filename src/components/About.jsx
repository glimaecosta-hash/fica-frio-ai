export function About() {
    return (
        <section id="about" className="bg-slate-50/80 py-20 md:py-24 border-b border-slate-100">
            <div className="max-w-6xl mx-auto px-6">
                <div className="max-w-3xl mb-14">
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-5">
                        Sobre a Fica Frio aí
                    </h2>
                    <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                        Atuamos com foco total em refrigeração comercial e industrial, atendendo mercados, 
                        restaurantes, padarias, açougues e distribuidoras. Nosso compromisso é entregar 
                        serviços técnicos transparentes, equipamentos bem regulados e soluções que mantêm 
                        seu estoque seguro e sua operação funcionando sem sustos.
                    </p>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-4">

                    <div>
                        <h3 className="text-base font-bold text-slate-900 mb-2.5">
                            Diagnóstico Técnico preciso
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Identificamos a causa real de falhas térmicas, vazamentos e sobrecarga elétrica 
                            antes de trocar qualquer componente.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-base font-bold text-slate-900 mb-2.5">
                            Montagem sob Medida
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Projetamos e instalamos câmaras frias e sistemas dimensionados para o volume 
                            de estoque e a rotina do seu comércio.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-base font-bold text-slate-900 mb-2.5">
                            Atendimento direto
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Conversa sem intermediários com a equipe técnica para orientar, agendar visitas 
                            e evitar perda de mercadorias.
                        </p>
                    </div>
                </div>
            </div>
        </section>

    );
}