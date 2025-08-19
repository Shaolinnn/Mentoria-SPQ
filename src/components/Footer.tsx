// src/components/Footer.tsx (Versão Adaptada)
import { InstagramIcon, YoutubeIcon } from '@/src/components/SocialIcons'; // Removido Facebook

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm">© {currentYear} DAQ Essencial. Todos os direitos reservados.</p>
              <p className="mt-2 text-xs text-slate-500">*Kyrlla Pattyelly* – Auditora Fiscal • Criadora do SPQ • Mentora de milhares de aprovados</p>
            </div>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/soporquestoes/" target="_blank" rel="noopener noreferrer" className="text-xl hover:text-orange-500 transition-colors" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://www.youtube.com/@soporquestoes" target="_blank" rel="noopener noreferrer" className="text-xl hover:text-orange-500 transition-colors" aria-label="YouTube">
                <YoutubeIcon />
              </a>
              {/* Adicionado WhatsApp como no original */}
              <a href="https://wa.me/64999965777?text=Oi%20Kyrlla%2C%20vim%20da%20p%C3%A1gina%20de%20vendas." target="_blank" rel="noopener noreferrer" className="text-xl hover:text-orange-500 transition-colors" aria-label="WhatsApp">
                {/* Você pode usar um ícone do lucide-react aqui, ex: <MessageCircle /> */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </a>
            </div>
        </div>
      </div>
    </footer>
  )
}