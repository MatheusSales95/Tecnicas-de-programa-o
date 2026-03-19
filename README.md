# Sistema de Gestão de Leads - Revenda de Automóveis

Este projeto é uma API desenvolvida em **Node.js**, **Express** e **TypeScript** para o cadastro e evolução de leads em uma revenda de veículos.

## Padrões de Projeto Implementados (GoF)

Para atender aos requisitos da atividade, foram aplicados 4 padrões de projeto da Gang of Four (GoF):

### 1. Factory Method (Criacional)
* **Localização:** `src/core/factories/LeadFactory.ts`
* **Justificativa:** Utilizado para centralizar a criação do objeto `Lead`. [cite_start]Ele encapsula a lógica de validação de origens permitidas (WhatsApp, Instagram, etc.) e garante que toda lead seja instanciada com os valores padrão de estágio ("Contato inicial") e status ("Aberto").

### 2. Singleton (Estrutural)
* **Localização:** `src/database/InMemoryDatabase.ts`
* **Justificativa:** Garante que exista apenas uma única instância do banco de dados em memória durante todo o ciclo de vida da aplicação, permitindo que os dados persistam entre diferentes requisições HTTP (POST, GET, PUT).

### 3. Facade (Estrutural)
* **Localização:** `src/core/services/LeadFacade.ts`
* **Justificativa:** Fornece uma interface simplificada para o Controller realizar a evolução de uma lead. A Facade esconde a complexidade de buscar a lead no banco e invocar os métodos de transição de estado, reduzindo o acoplamento do Controller com o domínio.

### 4. State (Comportamental)
* **Localização:** `src/core/states/`
* **Justificativa:** Modela os diferentes estágios da negociação (Contato inicial, Proposta, etc.). Cada estado é uma classe que conhece a sua lógica de transição, impedindo mudanças incoerentes e garantindo que leads finalizadas não avancem mais na negociação.

---

## Como Executar o Projeto

1.  **Instalar dependências:**
    ```bash
    npm install
    ```

2.  **Executar em modo de desenvolvimento:**
    ```bash
    npm run dev
    ```
    A API estará disponível em `http://localhost:3000/api`.

## Principais Rotas (Endpoints)

* `POST /leads`: Cadastra uma nova lead (Valida origens: visita presencial, telefone, WhatsApp, Instagram).
* `GET /leads`: Lista todas as leads cadastradas (ID, Nome, Veículo, Estágio e Status).
* `GET /leads/:id`: Exibe os detalhes de uma lead específica[cite:.
* `PUT /leads/:id/evoluir`: Avança a lead para o próximo estágio da negociação seguindo as regras de negócio.

## Regras de Negócio Implementadas
* Toda lead inicia como **Aberto** e **Contato inicial**.
* Apenas origens pré-definidas são aceitas.
* Uma lead com status **Finalizado** não pode sofrer novas evoluções.
* Mudanças de estado notificam automaticamente o **LogObserver** (Padrão Observer) para fins de auditoria.
