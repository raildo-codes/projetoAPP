# Sistema de Agendamento — Barbearia Imperador

Aplicativo mobile full-stack desenvolvido como **Projeto Extensionista** do curso de **Análise e Desenvolvimento de Sistemas (Estácio)**, criado para modernizar a gestão de agendamentos,
o acompanhamento de fila em tempo real e o controle operacional da **Barbearia Imperador**.

---

## Sobre o Projeto

O sistema substitui controles manuais e reduz interrupções durante os cortes.

- **ÁREA DO CLIENTE:** permite acompanhar quantas pessoas estão na fila em tempo real, consultar serviços, agendar  (com validação automática contra horários ocupados)  e gerenciar ou
cancelar
   o agendamento ativo.
  
- **ÁREA ADMINISTRATIVA:** protegida por autenticação, exibe o total de clientes na fila, os detalhes do próximo cliente a ser chamado e o
  gerenciamento completo (CRUD).

---

## Funcionalidades

### FLUXO DO CLIENTE
- Indicador de Fila em Tempo Real.
- Agendamento Inteligente.
- Validação de Conflito de Horário.
- Catálogo de Serviços e Preços.
- Acompanhamento e Cancelamento e visualização do status (`AGUARDANDO`).

### PAINEL ADMINISTRATIVO
- Login administrativo.
- Controle de Fila e Chamada.
- Gerenciamento de Serviços.
- Gerenciamento de Barbeiros.

---

## TELAS DO APLICATIVO

### CLIENTE

| Tela Inicial | Menu e Fila | Agendamento |
| :---: | :---: | :---: |
| ![Tela Inicial](assets/tela_inicial.png) | ![Menu e Fila](assets/menu_e_fila.png) | ![Agendamento](assets/agendamento.png) |
| Identidade da Barbearia Imperador, botão principal para agendamento e atalho para o acesso administrativo. | Exibe quantas pessoas estão na fila no momento e dá acesso rápido às opções do cliente. | Permite informar o nome, escolher o dia da semana, consultar horários e selecionar o barbeiro. |

| Alerta de Horário Ocupado | Meu Agendamento |
| :---: | :---: |
| ![Alerta de Horário Ocupado](assets/alerta_de_horario_ocupado.png) | ![Meu Agendamento](assets/meu_agendamento.png) |
| Avisa automaticamente quando o dia, horário e barbeiro escolhidos já estão reservados. | Resume os dados do agendamento ativo (barbeiro, dia, horário e status) com opção de cancelar. |

### Painel Administrativo

| Acesso Administrativo | Painel Administrativo |
| :---: | :---: |
| ![Acesso Administrativo](assets/acesso_administrativo.png) | ![Painel Administrativo](assets/painel_administrativo.png) |
| Autenticação por senha para acessar as funções restritas de gestão. | Total de clientes na fila, dados do próximo atendimento e botão para chamar o próximo cliente. |
### ADMINISTRATIVO

| Acesso Administrativo | Painel Administrativo |
| :---: | :---: |
| ![Acesso Administrativo](assets/acesso_administrativo.png) | ![Painel Administrativo](assets/painel_administrativo.png) |
| Autenticação por senha para acessar as funções restritas de gestão. | Total de clientes na fila, dados do próximo atendimento e botão para chamar o próximo cliente. |

---

## Estrutura do Repositório

projetoAPP/
├── assets/     # Capturas de tela utilizadas na documentação
├── celular/    # Aplicativo mobile (React Native + Expo Router)
└── servidor/   # API REST e banco de dados (Node.js + Express + SQLite)
-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## TECNOLOGIAS UTILIZADAS

- **Front-end Mobile:** React Native, Expo, Expo Router, TypeScript / JavaScript
- **Back-end:** Node.js, Express
- **Banco de Dados:** SQLite
- **Ferramentas & Versionamento:** Git, GitHub, VS Code

---

## COMO EXECUTAR O PROJETO LOCALMENTE

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado
- Aplicativo **Expo Go** no smartphone (Android) ou emulador Android configurado

### 1. CLONAR REPOSITÓRIO
git clone [https://github.com/raildo-codes/projetoAPP.git](https://github.com/raildo-codes/projetoAPP.git)
cd projetoAPP

### 2. INICIAR O BACK-END (SERVIDOR)
No terminal, digite: 
cd server
npm install
npm start

### 3. PARA RODAR O SERVIDOR
No terminal, digite:
cd server
node index.js


### 4. INICIAR O APP MOBILE (celular)
Em um novo terminal, a partir da raiz do projeto:

cd mobile
npm install
npx expo start
Escaneie o QR Code exibido no terminal utilizando o aplicativo Expo Go no seu celular.

Autor
Raildo Francisco

Desenvolvedor formado — Análise e Desenvolvimento de Sistemas (Estácio)

GitHub: @raildo-codes



