'use client'

import { motion, AnimatePresence } from 'framer-motion'
import IdeaCard from './IdeaCard'

export default function IdeaList({ ideas, onToggleComplete, onDelete, filter }) {
  const filteredIdeas = ideas.filter(idea => {
    if (filter === 'pending') return !idea.completed
    if (filter === 'completed') return idea.completed
    return true // 'all'
  })

  if (ideas.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-16 px-4"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
        >
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-full flex items-center justify-center mb-4">
            <span className="text-5xl">💡</span>
          </div>
        </motion.div>
        <h3 className="text-2xl font-semibold text-white mb-3">
          Sua primeira ideia começa aqui!
        </h3>
        <p className="text-gray-300 text-lg max-w-md mx-auto">
          Adicione sua primeira ideia usando o formulário acima e comece a organizar seus pensamentos.
        </p>
      </motion.div>
    )
  }

  if (filteredIdeas.length === 0) {
    const emptyMessages = {
      pending: {
        icon: '🎉',
        title: 'Todas as ideias concluídas!',
        description: 'Parabéns! Você realizou todas as suas ideias pendentes.'
      },
      completed: {
        icon: '⏳',
        title: 'Nenhuma ideia concluída ainda',
        description: 'Comece a realizar suas ideias marcando-as como concluídas!'
      }
    }

    const message = emptyMessages[filter]

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-16 px-4"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-full flex items-center justify-center mb-4">
            <span className="text-4xl">{message.icon}</span>
          </div>
        </motion.div>
        <h3 className="text-xl font-semibold text-white mb-3">
          {message.title}
        </h3>
        <p className="text-gray-300 max-w-md mx-auto">
          {message.description}
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div 
      className="max-w-4xl mx-auto px-4 pb-8"
      layout
    >
      <motion.div 
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredIdeas.map((idea, index) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              index={index}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
