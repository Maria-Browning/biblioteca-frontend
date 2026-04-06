# Biblioteca Pessoal - Front-end

## Descrição do Projeto

Interface web desenvolvida como Single Page Application (SPA) para o sistema de gerenciamento de biblioteca pessoal. Este projeto faz parte do MVP (Minimum Viable Product) da disciplina de Desenvolvimento Full Stack Básico da PUC-RJ.

A aplicação oferece uma interface moderna, intuitiva e responsiva para gerenciar livros e autores, com funcionalidades de cadastro, edição, exclusão, filtragem e visualização de estatísticas.

## Funcionalidades

### Página Inicial
- **Visualização em cards** de todos os livros cadastrados
- **Filtros dinâmicos** por status de leitura, gênero e busca por título/autor
- **Modal de detalhes** ao clicar em um livro
- **Ações rápidas** de editar e deletar em cada card

### Página de Cadastro/Edição
- **Formulário completo** para adicionar novos livros
- **Edição de livros** existentes
- **Sistema de avaliação** com estrelas interativas
- **Seleção de autor** com opção de cadastrar novos autores
- **Validação de campos** obrigatórios

### Página de Estatísticas
- **Cards informativos** com métricas principais:
  - Total de livros
  - Avaliação média
  - Livros lidos
  - Livros em leitura
- **Gráficos de barras** mostrando:
  - Distribuição por gênero
  - Distribuição por status de leitura

### Recursos Adicionais
- **Navegação SPA** sem recarregamento de página
- **Design responsivo** para dispositivos móveis
- **Notificações toast** para feedback de ações
- **Loading states** durante carregamento de dados
- **Empty states** quando não há dados

## Tecnologias Utilizadas

- **HTML5** - Estrutura semântica da aplicação
- **CSS3** - Estilização personalizada com:
  - Variáveis CSS para temas
  - Flexbox e Grid para layouts
  - Animações e transições
  - Design responsivo com media queries
- **JavaScript (ES6+)** - Lógica da aplicação:
  - Fetch API para comunicação com back-end
  - Async/await para operações assíncronas
  - Manipulação do DOM
  - Gerenciamento de estado

## Estrutura de Arquivos

```
biblioteca-frontend/
├── index.html           # Página principal da SPA
├── css/
│   └── styles.css      # Estilos personalizados
├── js/
│   ├── api.js          # Módulo de comunicação com a API
│   └── app.js          # Lógica principal da aplicação
├── assets/             # Recursos estáticos (imagens, ícones)
└── README.md           # Documentação do projeto
```

## Arquitetura da Aplicação

### Padrão SPA (Single Page Application)

A aplicação utiliza o padrão SPA, onde todas as páginas são carregadas em um único arquivo HTML e a navegação é gerenciada via JavaScript, sem recarregar a página.

**Benefícios:**
- Experiência de usuário mais fluida
- Menor consumo de banda após carregamento inicial
- Transições suaves entre páginas
- Estado da aplicação mantido em memória

### Módulos JavaScript

#### api.js - Camada de Comunicação
Centraliza todas as requisições HTTP para o back-end:
- `listarLivros()` - GET /api/livros
- `buscarLivro(id)` - GET /api/livros/{id}
- `cadastrarLivro(livro)` - POST /api/livros
- `atualizarLivro(id, livro)` - PUT /api/livros/{id}
- `deletarLivro(id)` - DELETE /api/livros/{id}
- `listarAutores()` - GET /api/autores
- `cadastrarAutor(autor)` - POST /api/autores
- `obterEstatisticas()` - GET /api/estatisticas

#### app.js - Lógica da Aplicação
Gerencia toda a interface e interação:
- Gerenciamento de estado da aplicação
- Navegação entre páginas
- Renderização dinâmica de componentes
- Manipulação de formulários
- Filtros e busca
- Modais e notificações

### Gerenciamento de Estado

A aplicação utiliza um objeto global `AppState` para manter o estado:

```javascript
const AppState = {
    livros: [],        // Lista de livros
    autores: [],       // Lista de autores
    filtros: {         // Filtros ativos
        status: '',
        genero: '',
        busca: ''
    },
    livroEditando: null  // Livro em edição
};
```

## Instruções de Instalação

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Back-end da API rodando em `http://localhost:5000`

### Passo 1: Clonar o repositório

```bash
git clone <url-do-repositorio>
cd biblioteca-frontend
```

### Passo 2: Executar a aplicação

**Opção 1: Abrir diretamente no navegador**

Basta abrir o arquivo `index.html` diretamente no navegador:

```bash
# No Linux/Mac
open index.html

# No Windows
start index.html
```

**Opção 2: Usar um servidor HTTP local (opcional)**

Para evitar possíveis problemas de CORS em alguns navegadores:

```bash
# Usando Python 3
python3 -m http.server 8000

# Usando Node.js (npx)
npx http-server -p 8000

# Usando PHP
php -S localhost:8000
```

Depois acesse: `http://localhost:8000`

### Passo 3: Configurar a URL da API

Se a API estiver rodando em uma porta diferente de 5000, edite o arquivo `js/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';  // Altere aqui
```

## Como Usar

### Visualizar Livros

1. A página inicial mostra todos os livros em formato de cards
2. Use os filtros no topo para filtrar por status, gênero ou buscar por título/autor
3. Clique em um card para ver detalhes completos no modal

### Adicionar Livro

1. Clique no botão "Adicionar Livro" no menu
2. Preencha o formulário com as informações do livro
3. Selecione um autor existente ou adicione um novo
4. Clique nas estrelas para avaliar o livro
5. Clique em "Salvar Livro"

### Editar Livro

1. Na página inicial, clique no ícone de lápis (✏️) no card do livro
2. Altere as informações desejadas
3. Clique em "Salvar Livro"

### Deletar Livro

1. Na página inicial, clique no ícone de lixeira (🗑️) no card do livro
2. Confirme a exclusão

### Adicionar Autor

1. Na página "Adicionar Livro", role até a seção "Adicionar Novo Autor"
2. Preencha nome e nacionalidade
3. Clique em "Adicionar Autor"
4. O autor estará disponível imediatamente no select

### Visualizar Estatísticas

1. Clique em "Estatísticas" no menu
2. Veja as métricas principais em cards
3. Analise os gráficos de distribuição

## Integração com a API

A aplicação faz chamadas para todas as rotas da API:

| Ação | Método | Endpoint | Quando é chamado |
|------|--------|----------|------------------|
| Listar livros | GET | /api/livros | Ao carregar a página inicial |
| Buscar livro | GET | /api/livros/{id} | Ao editar um livro |
| Cadastrar livro | POST | /api/livros | Ao salvar novo livro |
| Atualizar livro | PUT | /api/livros/{id} | Ao salvar edição |
| Deletar livro | DELETE | /api/livros/{id} | Ao confirmar exclusão |
| Listar autores | GET | /api/autores | Ao carregar formulário |
| Cadastrar autor | POST | /api/autores | Ao adicionar autor |
| Estatísticas | GET | /api/estatisticas | Ao acessar página de stats |

## Recursos de Interface

### Design Responsivo

A aplicação se adapta a diferentes tamanhos de tela:
- **Desktop**: Layout em grid com múltiplas colunas
- **Tablet**: Grid com 2 colunas
- **Mobile**: Layout em coluna única, navegação vertical

### Feedback Visual

- **Loading spinner** durante carregamento de dados
- **Toast notifications** para confirmação de ações
- **Animações suaves** em transições e hover
- **Estados vazios** com mensagens amigáveis

### Acessibilidade

- Labels descritivos em formulários
- Botões com títulos (title attribute)
- Contraste adequado de cores
- Foco visível em elementos interativos

## Observações Importantes

### Conformidade com Requisitos

✅ **SPA com HTML, CSS e JavaScript puro** - Sem frameworks como React, Vue ou Angular

✅ **Estilização personalizada em CSS** - Mais de 500 linhas de CSS customizado

✅ **Execução direta no navegador** - Funciona abrindo o index.html sem necessidade de build ou servidor

✅ **Chamadas a todas as rotas da API** - Integração completa com os 8 endpoints

✅ **Exibição em cards** - Livros exibidos em cards visuais e interativos

✅ **Criatividade e interatividade** - Interface moderna com filtros, modal, gráficos e animações

### Limitações Conhecidas

- A aplicação assume que a API está rodando em `http://localhost:5000`
- Não há persistência de estado no navegador (localStorage)
- Não há sistema de autenticação/autorização

## Melhorias Futuras

Possíveis expansões para versões futuras:
- Persistência de filtros no localStorage
- Modo escuro (dark mode)
- Exportação de dados em CSV/PDF
- Sistema de tags para livros
- Busca avançada com múltiplos critérios
- Ordenação personalizada
- Paginação para grandes coleções

## Autor

Projeto desenvolvido como MVP para a disciplina de Desenvolvimento Full Stack Básico - PUC-RJ

## Licença

Este projeto é de uso educacional.
