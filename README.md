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

## Testes

  1. Cadastro de uma Lead Válida
     (Requisito 1)Este comando cria a lead. Importante: Copie o id que aparecer na resposta para usar nos comandos seguintes.
     
```bash
     -X POST http://localhost:3000/api/leads \
-H "Content-Type: application/json" \
-d '{
  "nome": "João Silva",
  "telefone": "11988887777",
  "origem": "WhatsApp",
  "veiculo": "Fiat Argo"
}'
```

2. Teste de Origem Inválida
   (Regra de Negócio)Valida se a sua LeadFactory está bloqueando origens fora da lista permitida (visita presencial, telefone, WhatsApp, Instagram). 

 ```bash
-X POST http://localhost:3000/api/leads \
-H "Content-Type: application/json" \
-d '{
  "nome": "Invasor",
  "telefone": "000",
  "origem": "TikTok",
  "veiculo": "Carro"
}'
 ```

Resposta esperada: Erro 400 com mensagem de origem inválida.

3. Listagem Geral (Requisito 2)
   Lista todas as leads presentes no seu InMemoryDatabase (Padrão Singleton). 

 ```bash
-X GET http://localhost:3000/api/leads
 ```

4. Visualização de Detalhes
   (Requisito 4)Substitua ID_DA_LEAD pelo ID gerado no passo 1.

 ```bash
-X GET http://localhost:3000/api/leads/ID_DA_LEAD
 ```

5. Ciclo de Evolução Completo
   (Requisito 3 e Padrão State)Execute este comando repetidamente para ver a lead avançar entre os estados e disparar o LogObserver.
   1ª execução: Vai para "Enviou proposta".
   2ª execução: Vai para "Aguardando resposta do cliente".
   3ª execução: Vai para "Aguardando pagamento".
   4ª execução: Vai para "Finalizado com venda".
   
 ```bash
-X PUT http://localhost:3000/api/leads/ID_DA_LEAD/evoluir
 ```

6. Teste de Bloqueio de Lead Finalizada
   (Regra de Negócio)Após a lead chegar ao status "Finalizado com venda", tente evoluir mais uma vez.
   
 ```bash
Bashcurl -X PUT http://localhost:3000/api/leads/ID_DA_LEAD/evoluir
 ```

Resposta esperada: Erro 400: "Uma lead finalizada não pode continuar avançando na negociação".
