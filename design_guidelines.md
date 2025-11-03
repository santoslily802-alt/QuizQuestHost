# Design Guidelines - Quiz de Perfumes Naipers Club

## Design Approach
**Reference-Based Approach**: Sistema de quiz interativo inspirado em formulários modernos como Typeform e Google Forms, com estética premium para produtos de perfumaria de luxo.

## Design Principles
- **Progressão Clara**: Interface guiada passo a passo, uma pergunta por vez
- **Elegância Premium**: Visual sofisticado alinhado com produtos de perfumaria
- **Rastreabilidade Completa**: Sistema administrativo robusto para análise de dados

## Typography
- **Primary Font**: Tipografia elegante e moderna via Google Fonts
- **Question Headings**: Font-size grande e bold para perguntas principais (text-2xl to text-4xl)
- **Option Text**: Tamanho médio, legível (text-base to text-lg)
- **Admin Dashboard**: Tipografia funcional com hierarquia clara para dados tabulares

## Layout System
- **Spacing Units**: Tailwind primitives consistentes - principalmente p-4, p-6, p-8, m-4, m-6, gap-4, gap-6
- **Question Containers**: Layout centralizado com max-width para leitura confortável (max-w-2xl to max-w-4xl)
- **Admin Dashboard**: Layout de grid responsivo para tabelas de dados

## Component Library

### Quiz Flow Components
**Question Cards**
- Container com padding generoso (p-8)
- Pergunta centralizada com texto grande
- Opções de resposta em grid ou lista vertical
- Botões de opção claramente clicáveis
- Feedback visual imediato ao selecionar

**Progress Indicator**
- Indicador de progresso no topo da tela
- Mostra pergunta atual / total de perguntas
- Barra de progresso visual opcional

**Navigation Controls**
- Botão "Próxima" aparece após seleção
- Botão "Voltar" para perguntas anteriores
- Estados disabled/enabled claros

### Admin Dashboard Components
**Data Tables**
- Tabelas responsivas com scroll horizontal
- Headers fixos para navegação fácil
- Linhas alternadas para melhor leitura
- Ações rápidas (visualizar, editar, deletar)

**Analytics Cards**
- Cards com métricas principais
- Gráficos de distribuição de respostas
- Estatísticas de conclusão do quiz

## Page Structures

### Quiz Pages (Multi-Step Flow)
1. **Welcome/Landing Page**
   - Logo Naipers Club centralizado
   - Título e descrição do quiz
   - Botão CTA grande "Começar Quiz"
   - Imagens de perfumes/produtos

2. **Question Pages (1-N)**
   - Cada pergunta em página separada
   - Layout limpo e focado
   - Imagens relacionadas quando apropriado
   - Sistema de navegação consistente

3. **Results/Completion Page**
   - Mensagem de conclusão
   - Resumo das respostas (opcional)
   - CTA para próximas ações
   - Informações de contato/follow-up

### Admin Dashboard Pages
1. **Dashboard Overview**
   - Cards com estatísticas principais
   - Gráficos de tendências
   - Acesso rápido a seções

2. **Responses Data Table**
   - Lista completa de respostas
   - Filtros e busca
   - Exportação de dados

3. **Analytics Page**
   - Visualizações detalhadas
   - Análise por pergunta
   - Insights de comportamento

## Images
**Required Images**:
- Logo Naipers Club: Header de todas as páginas
- Fotos de Produtos (photo_1 a photo_8): Usadas contextualmente nas perguntas
- Vídeo Promocional (IMG_7308.MP4): Hero section ou página de boas-vindas

**Image Placement**:
- Hero: Vídeo ou imagem full-width no topo da landing page
- Questions: Imagens de produtos como visual reference em perguntas específicas
- Admin: Miniaturas em tabelas de dados quando relevante

## Responsive Behavior
- Mobile-first: Quiz otimizado para dispositivos móveis
- Botões touch-friendly (min-height: 44px)
- Imagens responsivas (aspect-ratio mantido)
- Admin dashboard: Tabelas com scroll horizontal em mobile

## Animation & Interactions
**Minimal e Funcional**:
- Transições suaves entre perguntas (fade-in/slide)
- Hover states em botões e opções
- Loading states durante salvamento de dados
- Sem animações desnecessárias que atrapalhem performance

## Accessibility
- Focus states visíveis em todos os elementos interativos
- Labels claros para inputs e botões
- Contraste adequado em todos os textos
- Navegação por teclado funcional

## Technical Constraints for Hostinger
- Caminhos de assets relativos (não absolutos)
- Arquivo .htaccess para rotas funcionarem
- Build otimizado com chunks pequenos
- Compatibilidade com MySQL da Hostinger