'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function IdeaForm({ onAddIdea }) {
  const [idea, setIdea] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!idea.trim()) return

    setIsSubmitting(true)
    
    // Simular um pequeno delay para melhor UX
    await new Promise(resolve => setTimeout(resolve, 200))
    
    onAddIdea(idea.trim())
    setIdea('')
    setIsSubmitting(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="max-w-2xl mx-auto px-4 mb-8"
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Digite sua ideia aqui..."
            className="w-full min-h-[120px] p-4 pr-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            disabled={isSubmitting}
          />
          <motion.button
            type="submit"
            disabled={!idea.trim() || isSubmitting}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-4 right-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-2 rounded-xl font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-purple-500/25 transition-all duration-200"
          >
            {isSubmitting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              'Adicionar'
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  )
}
