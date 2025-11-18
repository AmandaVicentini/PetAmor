# PetAmor - Sistema Web

Desenvolvido por Amanda Vicentini

## Descrição do Projeto
O PetAmor é um sistema web responsivo e profissional para um petshop. A **Fase 2** aprimorou o design para um estilo mais elegante (Azul Marinho Clean) e integrou todas as funcionalidades exigidas.


## Requisitos da Fase 2

### 1. Utilização de CSS/Bootstrap e JavaScript
* **Design Profissional (CSS/Bootstrap):** O layout foi reestruturado usando Bootstrap e CSS customizado (`style.css`) para um visual clean e responsivo.
* **Carrossel de Imagens:** Implementado na página inicial (`index.html`), atendendo ao requisito de dinamismo.
* **Funções Temporais (JavaScript):** A função de exibição de data/hora foi **removida** para manter o design mais elegante e profissional, conforme solicitado. O `script.js` mantém apenas a funcionalidade essencial de feedback do formulário.

### 2. Formulário de Cadastro do Cliente e do Pet
* **Página Dedicada:** Criação da página `agendamento.html` para um fluxo de usuário limpo.
* **Dados do Cliente:** Inclui Nome (`input type="text"`), Endereço, CPF, Telefone, E-mail (`input type="email"`), e Sexo (`radio button`).
* **Dados do Pet:** Inclui Nome, Raça (`input type="text"`), e Idade (`input type="number"`).
* **Serviço e Agendamento:** Escolha de serviços (Banho/Tosa - `checkbox`) e método de agendamento (Tele-busca/Entrega - `radio button`).
* **Calendário:** Uso dos tipos `input type="date"` e `input type="time"` para a definição de dia e horário (Requisito 3).
* **Validação:** Uso do atributo `required` em campos obrigatórios.

### 3. Acessibilidade 
* **Audiodescrição para Deficientes Visuais (`alt`):** O atributo `alt` foi adicionado e revisado em todas as imagens do projeto (Carrossel, Produtos, etc.), garantindo que leitores de tela possam descrever o conteúdo visual.
* **Descrições ao Passar o Mouse (`title`):** Para complementar a experiência do usuário e a acessibilidade, o atributo **`title`** foi adicionado às imagens de produtos, fornecendo uma descrição rápida (tooltip) quando o mouse passa sobre o item.

## Ajustes Adicionais no Frontend
* **Página Inicial (`index.html`):** O carrossel foi movido para o topo do conteúdo principal.
* **Página de Produtos (`produtos.html`):**
    * Todos os produtos foram centralizados dentro dos cards.
    * A descrição do produto foi formatada em **negrito** e com tamanho de fonte aumentado (`font-size: 1.1rem`).
    * O preço foi destacado em **negrito e verde**, e posicionado abaixo do nome, como em um e-commerce profissional.

## Publicação
O código-fonte completo está disponível neste repositório do GitHub, pronto para ser hospedado via GitHub Pages.

[Link para o Site Publicado (GitHub Pages)]()