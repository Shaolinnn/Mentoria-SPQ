// src/components/HowItWorks.tsx (Versão Adaptada)
import { motion } from 'framer-motion'

export default function HowItWorks() {
  const steps = [
    {
      title: "Análise do Edital",
      description: "Identifique os tópicos que realmente importam",
    },
    {
      title: "Seleção de Questões",
      description: "Filtre as questões mais relevantes",
    },
    {
      title: "Estudo Ativo",
      description: "Aprenda respondendo questões com lógica de prova",
    },
    {
      title: "Revisão Estratégica",
      description: "Consolide o conhecimento para não esquecer",
    },
  ]

  const container = { /* ... seu código de variantes ... */ }
  const item = { /* ... seu código de variantes ... */ }

  return (
    <section className="py-16 sm:py-24 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Como funciona o Método SPQ
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Um passo a passo claro para estudar por questões com lógica de prova e acelerar seus resultados.
          </p>
        </motion.div>
        
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              variants={item}
              className="bg-white p-8 rounded-xl border-l-4 border-orange-400 hover:shadow-lg transition-shadow"
            >
              <span className="text-orange-500 font-bold text-3xl">{index + 1}</span>
              <h3 className="font-semibold text-xl text-gray-900 mt-3 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}