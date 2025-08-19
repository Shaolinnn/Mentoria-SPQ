import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, StarIcon, XMarkIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    quote: "Não participo dos encontros presenciais devido ao meu trabalho, mas graças às suas dicas consegui passar no CNU. Consegui nota para 12 órgãos e estou aguardando a nota da redação.",
    author: "Aluno DAQ",
    role: "Aprovado CNU",
    image: "/images/testimonials/depoimento_1.webp"
  },
  {
    id: 2,
    quote: "Saiu o gabarito preliminar e acertei 38/40... errei só 2 questões. Estou muito feliz porque nunca imaginei alcançar algo assim. O DAQ mudou minha forma de estudar.",
    author: "Vivianne Tenorio",
    role: "Evolução evidente",
    image: "/images/testimonials/depoimento_2.webp"
  },
  {
    id: 3,
    quote: "Ganhei 1 ano em 1 mês!! Estou amando e indico pra todo mundo! Super feliz com minha evolução depois que comecei a aplicar o método SPQ.",
    author: "Fernanda Sodero",
    role: "Evolução rápida",
    image: "/images/testimonials/depoimento_3.webp"
  },
  {
    id: 4,
    quote: "Sem malabarismo mental, planilhas complexas, cálculos de horas. O DAQ trouxe simplicidade e resultados. É libertador não ter que ficar lendo PDFs gigantes.",
    author: "Aline Carvalho",
    role: "Método direto ao ponto",
    image: "/images/testimonials/depoimento_4.webp"
  },
  {
    id: 5,
    quote: "O DAQ é simplesmente incrível! A forma como a Kyrlla ensina a usar o TEC é transformadora. Finalmente sinto que estou estudando de forma eficiente.",
    author: "Aluno DAQ",
    role: "Estudante Concurseiro",
    image: "/images/testimonials/depoimento_5.webp"
  },
  {
    id: 6,
    quote: "Depois de muito tempo patinando, o DAQ me deu um norte. A metodologia SPQ é fantástica e o acompanhamento da comunidade é muito motivador.",
    author: "Aluno DAQ",
    role: "Focada na Aprovação",
    image: "/images/testimonials/depoimento_6.webp"
  },
  {
    id: 7,
    quote: "Estava perdida em meio a tanto conteúdo, mas o DAQ simplificou tudo. Agora sei exatamente o que estudar e como revisar. Super recomendo!",
    author: "Aluno DAQ",
    role: "Organização nos Estudos",
    image: "/images/testimonials/depoimento_7.webp"
  },
];

export default function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const openLightbox = (imageUrl: string) => {
    setExpandedImage(imageUrl);
    document.body.style.overflow = 'hidden'; // Evita rolagem no fundo
  };

  const closeLightbox = () => {
    setExpandedImage(null);
    document.body.style.overflow = ''; // Restaura a rolagem do fundo
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50" id="testimonials">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            O que nossos <span className="text-orange-600">alunos</span> dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Resultados reais de quem já aplicou o Método SPQ e saiu da média.
          </p>
        </motion.div>

        <div className="relative">
          {/* Botão Esquerdo */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-orange-500 hover:bg-orange-50 transition-colors"
            aria-label="Depoimento anterior"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>

          {/* Botão Direito */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-orange-500 hover:bg-orange-50 transition-colors"
            aria-label="Próximo depoimento"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 snap-center p-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden h-full transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
                >
                  <div
                    className="relative h-48 w-full cursor-zoom-in"
                    onClick={() => openLightbox(testimonial.image)}
                  >
                    <Image
                      src={testimonial.image}
                      alt={`Depoimento de ${testimonial.author}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-start mb-4">
                      <StarIcon className="w-8 h-8 text-orange-400 mr-3 mt-1 flex-shrink-0" />
                      <blockquote className="text-gray-700">
                        {testimonial.quote}
                      </blockquote>
                    </div>
                    <div className="border-t border-slate-100 pt-4 mt-auto">
                      <p className="font-semibold text-gray-900">{testimonial.author}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox (Modal de Zoom) */}
        <AnimatePresence>
          {expandedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-80 z-50 flex justify-center items-center"
              onClick={closeLightbox}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()} // Impede que o clique dentro da imagem feche o modal
                className="relative bg-white rounded-lg shadow-lg max-w-4xl max-h-[90vh] overflow-auto"
              >
                <Image
                  src={expandedImage}
                  alt="Depoimento Ampliado"
                  width={1200} // Ajuste conforme necessário
                  height={800} // Ajuste conforme necessário
                  className="rounded-lg"
                  style={{ maxWidth: '100%', maxHeight: '90vh', objectFit: 'contain' }}
                />
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 bg-gray-800 bg-opacity-50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70 transition-colors"
                  aria-label="Fechar"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}