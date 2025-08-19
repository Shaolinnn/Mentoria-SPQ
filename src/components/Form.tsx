import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useState } from 'react'
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline'

// O schema Zod permanece o mesmo
const schema = z.object({
  name: z.string().min(3, { message: 'Nome muito curto' }),
  email: z.string().email({ message: 'E-mail inválido' }),
  phone: z.string().min(10, { message: 'Telefone inválido' }).max(15),
  goal: z.string().min(1, { message: 'Selecione uma opção' })
})

type FormData = z.infer<typeof schema>

export default function WaitlistForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    reset 
  } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  // A MUDANÇA PRINCIPAL ESTÁ AQUI
  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      setSubmitStatus('success')
      reset()
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch (error) {
      console.error(error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* O resto do seu JSX permanece igual... */}
      {submitStatus === 'success' && (
        <div className="p-4 bg-green-50 text-green-800 rounded-lg flex items-start space-x-3">
          <CheckCircleIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium">Inscrição realizada com sucesso!</p>
            <p className="text-sm">Você receberá um e-mail com mais informações em breve.</p>
          </div>
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="p-4 bg-red-50 text-red-800 rounded-lg flex items-start space-x-3">
          <ExclamationCircleIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium">Ocorreu um erro ao enviar</p>
            <p className="text-sm">Por favor, tente novamente mais tarde.</p>
          </div>
        </div>
      )}
      
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Nome completo
        </label>
        <input
          id="name"
          type="text"
          {...register('name')}
          className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
          placeholder="Seu nome completo"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message?.toString()}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
          placeholder="seu@email.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message?.toString()}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          WhatsApp
        </label>
        <input
          id="phone"
          type="tel"
          {...register('phone')}
          className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
          placeholder="(00) 00000-0000"
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">{errors.phone.message?.toString()}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="goal" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Qual seu principal objetivo?
        </label>
        <select
          id="goal"
          {...register('goal')}
          className={`w-full px-4 py-3 rounded-lg border ${errors.goal ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
          defaultValue=""
        >
          <option value="" disabled>Selecione uma opção</option>
          <option value="direito">Área Judiciária</option>
          <option value="engenharia">Área Militar</option>
          <option value="concursos">Área Fiscal</option>
          <option value="outro">Outro</option>
        </select>
        {errors.goal && (
          <p className="mt-1 text-sm text-red-600">{errors.goal.message?.toString()}</p>
        )}
      </div>
      
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-4 px-6 bg-gradient-to-r from-orange-600 to-orange-800 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Enviando...
          </span>
        ) : (
          'Garantir minha vaga na lista de espera'
        )}
      </button>
      
      <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
        Ao se inscrever, você concorda com nossos Termos de Uso e Política de Privacidade.
      </p>
    </form>
  )
}