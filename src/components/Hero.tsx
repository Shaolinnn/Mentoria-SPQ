import { motion, Variants } from 'framer-motion'
import WaitlistForm from './Form'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
}

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
}

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-white py-16 sm:py-24 overflow-hidden">
      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <motion.div 
          animate={{
            x: [-50, 0, -50],
            y: [-30, 0, -30],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-20 -left-20 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70"
        ></motion.div>
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-0 -right-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70"
        ></motion.div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-gray-900"
          >
            {/* INÍCIO DA ALTERAÇÃO */}
            <motion.h2 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
            >
              <span className="block">O Método e o Acompanhamento</span>
              <span className="block bg-gradient-to-r from-orange-600 to-indigo-600 bg-clip-text text-transparent">
                Para Acelerar Sua Aprovação.
              </span>
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl"
            >
              Domine o estudo por questões com o <strong className="font-semibold text-gray-800">DAQ Essencial</strong> e tenha o direcionamento estratégico da <strong className="font-semibold text-gray-800">Mentoria SPQ</strong> para garantir que você está no caminho certo. Tudo em uma oferta única.
            </motion.p>
            {/* FIM DA ALTERAÇÃO */}
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a 
                href="#form" 
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-800 text-white font-bold rounded-lg hover:shadow-xl transition-all hover:brightness-110 shadow-lg"
              >
                Quero entrar na lista
              </a>
              <a 
                href="#benefits" 
                className="px-8 py-4 text-gray-700 font-medium border-2 border-gray-300 rounded-lg hover:bg-gray-100 hover:border-gray-400 transition-colors"
              >
                Saiba mais
              </a>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="mt-8 flex items-center space-x-2 text-sm text-gray-500"
            >
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    {/* Imagens de alunos (substitua por suas imagens) */}
                  </div>
                ))}
              </div>
              <span>+1000 alunos transformados</span>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative p-1 rounded-2xl bg-gradient-to-r from-orange-500 to-indigo-600 shadow-xl">
              <div className="bg-white p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-indigo-600">
                  Garanta sua Vaga na Lista
                </h3>
                <WaitlistForm />
                <p className="text-xs text-gray-500 mt-4 text-center">
                  Sua informação está 100% segura conosco
                </p>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-500 rounded-full blur-xl opacity-30 z-0"></div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-indigo-500 rounded-full blur-xl opacity-30 z-0"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}