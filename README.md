# 🐾 Health Dog — Cuidado, Saúde e Bem-Estar Canino 

---> Link do Portal Health Dog: https://healthdog.netlify.app/

Portal web front-end voltado à saúde preventiva, nutrição, comportamento e longevidade canina, oferecendo conteúdos informativos, busca dinâmica de artigos, seção institucional (*Sobre Nós*), formulário de contato e uma newsletter interativa para tutores de cães.

Projeto desenvolvido para a disciplina de Desenvolvimento Web Front-end da **Pós-Graduação Lato Sensu em Desenvolvimento Web** do **IFSULDEMINAS** (docente: Janaína Faustino Leite), em novembro de 2026.

## ✨ Funcionalidades

- **Cabeçalho e Navegação:** Logotipo da marca, saudação de boas-vindas, campo de busca em tempo real e navegação por âncoras e menu suspenso (*Alimentação*, *Cuidados com seu pet — Doenças e Vacinas*, *Novidades* e *Contato*).
- **Busca Dinâmica em Cards (`script.js`):** Filtra e destaca os cards informativos (*A vida dos caninos*, *Cachorros sonham?* e *Alimentação*) ignorando acentuação e maiúsculas/minúsculas, com barra de feedback e botão para limpar a busca.
- **Carrossel e Artigo em Destaque (`index.html`):** Carrossel de 3 slides com transições suaves e link externo para artigo sobre longevidade canina.
- **Newsletter Interativa em React (`newsletter.jsx`):**
  - Renderização dinâmica de benefícios/tópicos com `.map()` e simulação de carregamento assíncrono com `useEffect`.
  - Validação de campos obrigatórios e formato de e-mail via expressão regular.
  - Contador de tutores inscritos e registro do último cadastro persistido no `localStorage`.
- **Seção *Sobre Nós* e Formulário de Contato:** Apresentação, história, missão e valores do portal no rodapé, acompanhados de canais de atendimento e formulário com validação de nome, telefone e e-mail.

## 🎨 Identidade Visual

A interface combina tons terrosos e superfícies claras para transmitir acolhimento e confiança:

- **Cores principais e de apoio:** `#3E2723`, `#5C3D2E`, `#8D7B68`
- **Superfícies e neutros:** `#FAF9F6`, `#FFFFFF`, `#EDE8E1`, `#ECE4DA`, `#E2D9CE`, `#000000`
- **Logotipo:** Desenvolvido no Canva, combinando moldura circular, nome **HEALTH DOG**, pata centralizada sobre fundo azul-claro e pegadas vermelhas nas laterais.

## 🛠️ Tecnologias Utilizadas

- **HTML5** e **CSS3**
- **Bootstrap 5.3.3** e **Bootstrap Icons 1.11.3**
- **JavaScript (ES6+)**
- **React 18**, **ReactDOM 18** e **Babel Standalone** (via CDN)

## 📂 Estrutura do Projeto

```text
├── index.html       # Estrutura principal do portal, carrossel, cards, Sobre Nós e Contato
├── style.css        # Estilos customizados, paleta de cores, busca, newsletter e rodapé
├── script.js        # Controle do dropdown, busca dinâmica de cards e validação de contato
├── newsletter.jsx   # Componente React da newsletter interativa
├── logotipo.jpg     # Logotipo da Health Dog
├── vida.jpg         # Imagem do destaque "A vida dos caninos"
├── sonho.jpg        # Imagem do destaque "Cachorros sonham?"
└── comida.jpg       # Imagem do destaque "Alimentação"
