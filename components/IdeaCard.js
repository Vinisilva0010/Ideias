'use client'

import { motion } from 'framer-motion'

export default function IdeaCard({ idea, onToggleComplete, onDelete, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      layout
      className={`relative p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 group ${
        idea.completed 
          ? 'bg-green-500/10 border-green-500/30 text-green-100' 
          : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
      }`}
    >
      {/* Conteúdo da ideia */}
      <motion.p 
        className={`text-lg leading-relaxed mb-4 ${idea.completed ? 'line-through opacity-70' : ''}`}
        layout
      >
        {idea.text}
      </motion.p>

      {/* Data de criação */}
      <div className="text-sm opacity-60 mb-4">
        {new Date(idea.createdAt).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      </div>

      {/* Botões de ação */}
      <div className="flex gap-3">
        <motion.button
          onClick={() => onToggleComplete(idea.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex-1 py-2 px-4 rounded-xl font-medium transition-all duration-200 ${
            idea.completed
              ? 'bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 border border-yellow-500/30'
              : 'bg-green-500/20 text-green-300 hover:bg-green-500/30 border border-green-500/30'
          }`}
        >
          {idea.completed ? '↩️ Reabrir' : '✅ Concluir'}
        </motion.button>

        <motion.button
          onClick={() => onDelete(idea.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="py-2 px-4 rounded-xl font-medium bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/30 transition-all duration-200"
        >
          🗑️ Excluir
        </motion.button>
      </div>

      {/* Indicador de status no canto */}
      <div className={`absolute top-4 right-4 w-3 h-3 rounded-full ${
        idea.completed ? 'bg-green-500' : 'bg-yellow-500'
      }`} />
    </motion.div>
  )
}
