// src/components/ProblemSolution.tsx
import { motion } from 'framer-motion';
import { AcademicCapIcon, UserGroupIcon } from '@heroicons/react/24/solid';

export default function ProblemSolution() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Seção 2: A Dor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            O Fim do Estudo Solitário e Sem Direção
          </h2>
          <p className="text-lg text-gray-600 mb-4">
            Você já sentiu que, mesmo estudando horas por dia, seu progresso é lento? Que a quantidade de teoria é esmagadora e falta um direcionamento claro sobre o que realmente importa para a prova?
          </p>
          <p className="text-lg text-gray-600">
            A verdade é que para ser aprovado, você não precisa de mais horas de estudo, mas sim de um <strong className="text-orange-600">método eficiente</strong> e um <strong className="text-indigo-600">acompanhamento inteligente</strong>.
          </p>
        </motion.div>

        {/* Seção 3: A Solução (O Combo) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-200"
        >
          <h3 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Apresentando o Combo da Aprovação</h3>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Pela primeira vez, unimos nossas duas ferramentas mais poderosas em um único pacote de aceleração:
          </p>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Card DAQ Essencial */}
            <div className="border-l-4 border-orange-500 pl-6">
              <AcademicCapIcon className="w-10 h-10 text-orange-500 mb-3" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">1. O Método: DAQ Essencial</h4>
              <p className="text-gray-700">
                O treinamento completo que vai te ensinar a estudar de verdade pelo método SPQ (Só Por Questões). Você vai deixar de ser um estudante passivo para se tornar um mestre em usar as questões para aprender, revisar e entender exatamente o que a banca espera de você.
              </p>
            </div>
            
            {/* Card Mentoria SPQ */}
            <div className="border-l-4 border-indigo-500 pl-6">
              <UserGroupIcon className="w-10 h-10 text-indigo-500 mb-3" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">2. O Acompanhamento: Mentoria SPQ</h4>
              <p className="text-gray-700">
                A mentoria é o seu GPS para a aprovação. Com a Kyrlla Pattyelly, você terá encontros estratégicos para garantir que está aplicando o método da forma correta, otimizar sua rotina e receber o direcionamento necessário para superar suas maiores dificuldades.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}