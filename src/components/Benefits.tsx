// src/components/Benefits.tsx (Versão Atualizada)
import { motion } from 'framer-motion';
import { 
  AcademicCapIcon, 
  CodeBracketSquareIcon, 
  CommandLineIcon, 
  UsersIcon,
  UserCircleIcon, // Ícone para a sessão individual
  ChatBubbleLeftRightIcon // Ícone para os encontros em grupo
} from '@heroicons/react/24/outline';

const benefits = [
  {
    icon: <AcademicCapIcon className="w-8 h-8" />,
    title: 'Método SPQ Completo',
    description: 'A base de tudo. O passo a passo claro para estudar por questões com lógica de prova, do zero ao avançado.',
  },
  {
    icon: <UserCircleIcon className="w-8 h-8" />,
    title: 'Sessão Estratégica 1:1',
    description: 'Comece com um encontro individual com a Kyrlla para traçar um plano de estudos personalizado, alinhado com seus objetivos e sua rotina.',
  },
  {
    icon: <ChatBubbleLeftRightIcon className="w-8 h-8" />,
    title: 'Mentorias Quinzenais',
    description: 'Participe de encontros em grupo a cada 15 dias para acompanhar seu rendimento, tirar dúvidas e ajustar sua rota com suporte contínuo.',
  },
  {
    icon: <CommandLineIcon className="w-8 h-8" />,
    title: 'Domine o TEC Concursos',
    description: 'Use a plataforma com intenção estratégica, e não como um simples banco de questões soltas.',
  },
  {
    icon: <CodeBracketSquareIcon className="w-8 h-8" />,
    title: 'Aprenda a estudar com IA',
    description: 'Use a inteligência artificial para montar questões inéditas e estudar discursivas com profundidade.',
  },
  {
    icon: <UsersIcon className="w-8 h-8" />,
    title: 'Comunidade Exclusiva',
    description: 'Acesso ao nosso grupo exclusivo para interação, networking e troca de experiências com outros alunos focados.',
  },
];

// As variantes de animação podem ser mantidas como estão
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function Benefits() {
  return (
    <section id="benefits" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            O Arsenal Completo para sua Aprovação
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Você não recebe apenas um curso, mas um ecossistema completo com o <strong className="font-semibold text-gray-800">método validado</strong> e o <strong className="font-semibold text-gray-800">acompanhamento de perto</strong>.
          </p>
        </motion.div>
        
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          // Grade ajustada para 3 colunas em telas grandes
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 flex items-center justify-center text-orange-600 mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}