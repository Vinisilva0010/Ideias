'use client'

import { motion } from 'framer-motion'

export default function FilterButtons({ currentFilter, onFilterChange, ideaCounts }) {
  const filters = [
    { key: 'all', label: 'Todas', count: ideaCounts.all, icon: '📝' },
    { key: 'pending', label: 'Pendentes', count: ideaCounts.pending, icon: '⏳' },
    { key: 'completed', label: 'Concluídas', count: ideaCounts.completed, icon: '✅' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="flex flex-wrap justify-center gap-3 mb-8 px-4"
    >
      {filters.map((filter) => (
        <motion.button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`relative px-6 py-3 rounded-xl font-medium transition-all duration-200 border backdrop-blur-sm ${
            currentFilter === filter.key
              ? 'bg-purple-500/30 text-purple-200 border-purple-500/50 shadow-lg shadow-purple-500/20'
              : 'bg-white/10 text-gray-300 border-white/20 hover:bg-white/15 hover:text-white'
          }`}
        >
          <span className="flex items-center gap-2">
            <span>{filter.icon}</span>
            <span>{filter.label}</span>
            {filter.count > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`ml-1 px-2 py-1 text-xs rounded-full ${
                  currentFilter === filter.key
                    ? 'bg-purple-600 text-purple-100'
                    : 'bg-white/20 text-gray-200'
                }`}
              >
                {filter.count}
              </motion.span>
            )}
          </span>
        </motion.button>
      ))}
    </motion.div>
  )
}
