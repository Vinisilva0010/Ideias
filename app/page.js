'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from '../components/Header'
import IdeaForm from '../components/IdeaForm'
import FilterButtons from '../components/FilterButtons'
import IdeaList from '../components/IdeaList'
import Footer from '../components/Footer'

export default function Home() {
  const [ideas, setIdeas] = useState([])
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  // Carregar ideias do localStorage quando o componente monta
  useEffect(() => {
    const loadIdeas = () => {
      try {
        const savedIdeas = localStorage.getItem('minhas-ideias')
        if (savedIdeas) {
          const parsedIdeas = JSON.parse(savedIdeas)
          setIdeas(parsedIdeas)
        }
      } catch (error) {
        console.error('Erro ao carregar ideias:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadIdeas()
  }, [])

  // Salvar ideias no localStorage sempre que o estado mudar
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem('minhas-ideias', JSON.stringify(ideas))
      } catch (error) {
        console.error('Erro ao salvar ideias:', error)
      }
    }
  }, [ideas, isLoading])

  // Função para adicionar nova ideia
  const addIdea = (text) => {
    const newIdea = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setIdeas(prevIdeas => [newIdea, ...prevIdeas])
  }

  // Função para alternar status de conclusão
  const toggleComplete = (id) => {
    setIdeas(prevIdeas =>
      prevIdeas.map(idea =>
        idea.id === id ? { ...idea, completed: !idea.completed } : idea
      )
    )
  }

  // Função para excluir ideia
  const deleteIdea = (id) => {
    setIdeas(prevIdeas => prevIdeas.filter(idea => idea.id !== id))
  }

  // Calcular contadores para os filtros
  const ideaCounts = {
    all: ideas.length,
    pending: ideas.filter(idea => !idea.completed).length,
    completed: ideas.filter(idea => idea.completed).length
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Header */}
      <Header />

      {/* Formulário para adicionar ideias */}
      <IdeaForm onAddIdea={addIdea} />

      {/* Botões de filtro */}
      {ideas.length > 0 && (
        <FilterButtons
          currentFilter={filter}
          onFilterChange={setFilter}
          ideaCounts={ideaCounts}
        />
      )}

      {/* Lista de ideias */}
      <IdeaList
        ideas={ideas}
        filter={filter}
        onToggleComplete={toggleComplete}
        onDelete={deleteIdea}
      />

      {/* Footer */}
      <Footer />

      {/* Background decorativo */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear'
          }}
          className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-green-900/20"
        />
        
        {/* Elementos decorativos flutuantes */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut'
            }}
            className={`absolute w-2 h-2 bg-purple-400/20 rounded-full`}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
          />
        ))}
      </div>
    </motion.main>
  )
}
