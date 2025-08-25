'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="text-center py-8 px-4 mt-12"
    >
      <motion.div
        className="max-w-2xl mx-auto"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <div className="bg-gradient-to-r from-purple-500/10 to-green-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-2xl">📱</span>
            <span className="text-lg font-medium text-white">Disponível Offline</span>
            <span className="text-2xl">💾</span>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            <strong>Funciona offline</strong> e pode ser <strong>instalado no celular</strong>!<br />
            Suas ideias são salvas localmente e sempre estarão disponíveis.
          </p>
          
          {/* Indicadores de funcionalidades */}
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>PWA Ready</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Local Storage</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Responsivo</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.footer>
  )
}
