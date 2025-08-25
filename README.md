# 💡 Minhas Ideias

Uma aplicação web moderna para organizar suas ideias de forma simples e intuitiva. Desenvolvida com Next.js, Tailwind CSS, Framer Motion e configurada como PWA (Progressive Web App).

## ✨ Funcionalidades

- **📝 Adicionar Ideias**: Campo de texto para capturar suas ideias rapidamente
- **📋 Organização**: Lista suas ideias em cards modernos e responsivos
- **✅ Conclusão**: Marque ideias como realizadas com visual diferenciado
- **🗑️ Exclusão**: Remova ideias que não são mais necessárias
- **🔍 Filtros**: Visualize todas, pendentes ou concluídas
- **💾 Offline**: Funciona completamente offline com localStorage
- **📱 PWA**: Instalável no celular como aplicativo nativo
- **🎨 Animações**: Transições suaves com Framer Motion

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **Tailwind CSS** - Estilização utilitária moderna
- **Framer Motion** - Animações fluidas e interativas
- **next-pwa** - Configuração PWA completa
- **Local Storage** - Persistência offline dos dados

## 🎨 Design

- **Tema Escuro**: Fundo gradiente em tons de azul escuro
- **Acentos Roxos**: Botões e elementos interativos em roxo
- **Verde para Sucessos**: Ações de conclusão em verde
- **Responsivo**: Layout otimizado para mobile e desktop
- **Tipografia Moderna**: Fonte Inter para melhor legibilidade

## 📦 Instalação

```bash
# Clone o repositório
git clone [url-do-repositorio]

# Entre no diretório
cd minhas-ideias

# Instale as dependências
npm install

# Execute em desenvolvimento
npm run dev

# Para produção
npm run build
npm start
```

## 🌐 Deploy

O projeto está pronto para deploy na Vercel:

```bash
# Build para produção
npm run build

# O projeto funcionará perfeitamente na Vercel
# Apenas faça o deploy da pasta completa
```

## 📱 PWA - Progressive Web App

A aplicação pode ser instalada no celular como um app nativo:

1. **Android**: Abra no Chrome e toque em "Adicionar à tela inicial"
2. **iOS**: Abra no Safari e toque em "Compartilhar" > "Adicionar à Tela de Início"
3. **Desktop**: Chrome exibirá o ícone de instalação na barra de endereços

### Funcionalidades PWA

- ✅ Funciona offline completo
- ✅ Ícones e splash screen personalizados
- ✅ Tema próprio na instalação
- ✅ Cache automático de recursos
- ✅ Atualização automática

## 🔧 Configuração PWA

O PWA está configurado com:

- **Manifest**: `/public/manifest.json`
- **Service Worker**: Gerado automaticamente pelo next-pwa
- **Ícones**: Múltiplos tamanhos para diferentes dispositivos
- **Cache**: Estratégia offline-first para recursos

## 💾 Armazenamento

- **Local Storage**: Todas as ideias são salvas localmente
- **Persistência**: Dados mantidos entre sessões
- **Backup Manual**: Usuário pode exportar dados se necessário
- **Sem Backend**: Totalmente client-side

## 🎯 Uso

1. **Adicionar Ideia**: Digite no campo de texto e clique "Adicionar"
2. **Visualizar**: Suas ideias aparecem em cards organizados
3. **Filtrar**: Use os botões para ver Todas, Pendentes ou Concluídas
4. **Concluir**: Clique em "✅ Concluir" para marcar como realizada
5. **Excluir**: Use "🗑️ Excluir" para remover ideias
6. **Reabrir**: Ideias concluídas podem ser reabertas

## 🌟 Características Especiais

- **Animações Suaves**: Cada interação tem feedback visual
- **Contadores**: Filtros mostram quantidade de ideias
- **Estados Vazios**: Mensagens amigáveis quando não há conteúdo
- **Loading States**: Indicadores visuais durante carregamento
- **Data/Hora**: Cada ideia mostra quando foi criada
- **Gradientes**: Visual moderno com cores suaves

## 🛠️ Desenvolvimento

```bash
# Estrutura do projeto
minhas-ideias/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── Header.js
│   ├── IdeaForm.js
│   ├── IdeaCard.js
│   ├── IdeaList.js
│   ├── FilterButtons.js
│   └── Footer.js
├── public/
│   ├── manifest.json
│   └── [ícones PWA]
├── next.config.js
├── tailwind.config.js
└── package.json
```

## 📝 Licença

Este projeto é open source e está disponível sob a licença MIT.

---

**Desenvolvido com ❤️ para organizar suas ideias de forma simples e eficiente!**
