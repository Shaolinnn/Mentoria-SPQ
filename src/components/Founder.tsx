import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Founder() {
return (
<section className="py-16 sm:py-24 bg-slate-50">
<div className="container mx-auto px-4 sm:px-6">
<div className="grid md:grid-cols-2 gap-12 items-center">
<motion.div
initial={{ opacity: 0, x: -50 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.7 }}
className="relative justify-center"
>
<div className="relative w-full max-w-md mx-auto">
<Image
src="/images/testimonials/Kyrlla-2.webp"
alt="Kyrlla Pattyelly - Mentora especializada em preparação para concursos"
width={500}
height={600}
className="rounded-lg shadow-lg border-2 border-white"
style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
/>
<div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-orange-500 text-white font-bold py-2 px-4 rounded-full shadow-md text-sm">
Auditora Fiscal
</div>
</div>
</motion.div>
<motion.div
initial={{ opacity: 0, x: 50 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.7 }}
className="space-y-6"
>
<span className="inline-block text-sm font-semibold text-orange-600 uppercase tracking-widest">
CONHEÇA A FUNDADORA
</span>
<h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
A mente por trás do método que transformou centenas de concurseiros
</h2>
<p className="text-gray-700 leading-relaxed">
<strong>Kyrlla Pattyelly</strong> é Auditora Fiscal e mentora para concurseiros que transformou sua jornada de desafios em um método eficiente de estudo por questões: o <strong>Método SPQ</strong>.
</p>
<blockquote className="text-lg italic text-gray-800 leading-relaxed border-l-4 border-orange-500 pl-4">
&quot;Sabe aquela sensação de estudar horas e não ver resultado? Eu vivi isso na pele. Depois de anos enfrentando a pressão dos concursos, descobri que o segredo estava na <strong className="font-semibold">forma</strong> de estudar, não apenas no tempo dedicado.&quot;
</blockquote>
<p className="text-gray-700 leading-relaxed">
Essa percepção deu origem ao <strong className="text-orange-600">Método SPQ</strong>, um sistema baseado em prática inteligente, análise estratégica e constância – tudo que a Kyrlla gostaria de ter conhecido quando começou sua jornada rumo à aprovação.
</p>
</motion.div>
</div>
{/* Números em Destaque */}
<motion.div
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.3 }}
transition={{ duration: 0.6, delay: 0.2 }}
className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 text-center"
>
<div className="bg-white p-6 rounded-lg shadow-md">
<p className="text-3xl font-bold text-orange-600">+5</p>
<p className="mt-2 text-gray-700 text-sm">Anos transformando a vida de concurseiros</p>
</div>
<div className="bg-white p-6 rounded-lg shadow-md">
<p className="text-3xl font-bold text-orange-600">1.000+</p>
<p className="mt-2 text-gray-700 text-sm">Alunos mentorados</p>
</div>
<div className="bg-white p-6 rounded-lg shadow-md">
<p className="text-3xl font-bold text-orange-600">100%</p>
<p className="mt-2 text-gray-700 text-sm">Comprometimento com seu sucesso</p>
</div>
</motion.div>
</div>
</section>
);
}