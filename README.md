# ChargeGrid Intelligence

## Visão geral

O **ChargeGrid Intelligence** é uma proposta de módulo comercial para gestão inteligente de recarga veicular em plantas monitoradas pelo ecossistema GoodWe.

A solução parte de uma premissa central:

> O SEMS+ monitora a operação energética.
> O ChargeGrid organiza a operação comercial da recarga.

O SEMS+ já atua como uma plataforma de monitoramento energético, acompanhando plantas, dispositivos, geração solar, consumo, bateria, rede elétrica, alarmes e registros técnicos de carregadores. O ChargeGrid foi pensado como uma camada complementar, voltada à operação comercial de recarga em ambientes com múltiplos carregadores, múltiplos usuários, demanda energética variável, necessidade de cobrança, indicadores financeiros, fila, relatórios e recomendações operacionais.

Nesta versão, o projeto entrega uma **prova funcional em frontend**: um dashboard web do gestor comercial, visualmente integrado ao padrão do SEMS+, com dados locais simulados e lógica determinística para demonstrar como a solução poderia operar em uma planta comercial.

---

## Problema

A expansão da recarga veicular do ambiente residencial para o ambiente comercial aumenta a complexidade da operação.

Em uma residência, normalmente existe um único proprietário, um único carregador e uma lógica de uso mais previsível. Em um ambiente comercial, como uma faculdade, empresa, estacionamento, shopping, condomínio corporativo ou centro empresarial, surgem novos desafios:

* vários carregadores operando ao mesmo tempo;
* múltiplos usuários disputando a infraestrutura;
* risco de sobrecarga energética em horários de maior demanda;
* necessidade de fila e rotatividade;
* cobrança por sessão;
* acompanhamento de receita;
* gestão de pagamentos;
* uso eficiente de energia solar, bateria e rede elétrica;
* necessidade de relatórios comerciais e energéticos;
* apoio à tomada de decisão do gestor.

O desafio, portanto, não é apenas instalar carregadores. O ponto central é transformar a infraestrutura de recarga em uma operação **gerenciável, sustentável e monetizável**.

---

## Proposta de solução

O ChargeGrid Intelligence propõe uma camada digital integrada ao ecossistema GoodWe para organizar a operação comercial da recarga.

A solução conecta a leitura energética da planta com a gestão dos carregadores, sessões, tarifas, fila, status financeiro, relatórios e recomendações.

A proposta completa considera:

* monitoramento da planta via SEMS+;
* carregadores EV associados à planta;
* dados de geração solar, consumo, rede e bateria;
* dashboard do gestor comercial;
* sessões comerciais de recarga;
* tarifação dinâmica;
* fila e ociosidade;
* relatórios comerciais, energéticos e tarifários;
* recomendações determinísticas ou preditivas;
* futura interface para usuário final;
* futura integração com gateway de pagamento;
* futura integração oficial com dados e comandos disponíveis no ecossistema GoodWe.

---

## Modelo de negócio

O ChargeGrid não foi tratado como uma empresa separada ou uma plataforma externa independente. A proposta é posicioná-lo como uma possível **camada comercial integrada ao próprio ecossistema GoodWe**.

A lógica de negócio é transformar carregadores e dados energéticos em uma operação comercial estruturada.

Na visão proposta, o dono ou operador da planta comercial poderia acompanhar:

* receita estimada por período;
* receita por carregador;
* tarifa média;
* ticket médio por sessão;
* sessões pagas, pendentes ou recusadas;
* carregadores mais rentáveis;
* carregadores subutilizados;
* perdas estimadas por bloqueio, fila ou ociosidade;
* impacto da energia solar/bateria na operação;
* relatórios comerciais e energéticos.

A monetização da solução para a GoodWe poderia ocorrer por diferentes caminhos, conforme estratégia comercial da própria empresa, por exemplo:

* venda da solução como módulo comercial adicional;
* pacote de software para plantas comerciais;
* expansão do ecossistema SEMS+ para operações de recarga;
* integração com soluções completas de energia, carregamento e gestão;
* serviços futuros ligados a dados, relatórios e operação.

O ponto principal é que o ChargeGrid aumenta o valor da infraestrutura GoodWe ao permitir que a recarga deixe de ser apenas um evento técnico e passe a ser uma operação comercial mensurável.

---

## Evolução da solução

A proposta amadureceu ao longo da análise do ecossistema GoodWe.

A primeira leitura do problema partia de uma visão mais técnica, baseada em protocolos, comunicação direta com equipamentos e construção de uma plataforma de gestão separada. Essa visão foi refinada após o mapeamento do SEMS+ e do comportamento observado do carregador EV.

A análise mostrou que o SEMS+ já possui uma base importante:

* lista de plantas;
* dispositivos;
* status dos equipamentos;
* dados energéticos;
* geração solar;
* consumo;
* bateria;
* rede elétrica;
* alarmes;
* relatórios;
* registros técnicos do EV Charger.

Com isso, a solução evoluiu.

Em vez de tentar substituir o SEMS+ ou criar um sistema paralelo, o ChargeGrid passou a ser desenhado como um **módulo comercial integrado visualmente e conceitualmente ao SEMS+**.

Essa mudança aumentou a maturidade da proposta porque:

* evita recriar funcionalidades que a GoodWe já possui;
* aproveita o SEMS+ como base energética e operacional;
* posiciona o ChargeGrid como complemento comercial;
* reduz dependência de integrações não confirmadas;
* permite prototipar com dados simulados coerentes;
* mantém caminho claro para evolução futura.

A versão atual do protótipo representa essa decisão: o sistema não tenta controlar fisicamente carregadores, nem simular uma integração real inexistente. Ele demonstra a camada de gestão comercial e energética que poderia ser construída sobre uma planta comercial monitorada.

---

## Protótipo funcional atual

O protótipo atual é uma aplicação web construída com **HTML, CSS e JavaScript modular**, utilizando **Vite**, dados locais em JSON e lógica determinística.

Ele representa o dashboard do gestor comercial do ChargeGrid dentro de uma interface visualmente inspirada no SEMS+.

### O que o protótipo implementa

* Tela de lista de plantas com estética semelhante ao SEMS+;
* acesso ao módulo ChargeGrid pela planta comercial;
* menu lateral com o módulo ChargeGrid;
* dashboard do gestor comercial;
* visão geral da operação;
* gestão de múltiplos carregadores;
* sessões comerciais simuladas;
* operação comercial e receita;
* fila e demanda comercial;
* energia e sustentabilidade;
* relatórios disponíveis para análise;
* recomendações determinísticas;
* status financeiro das sessões;
* origem energética estimada;
* regras de tarifação;
* controle de demanda;
* matriz de decisão operacional.

### O que o protótipo não implementa

* backend real;
* banco de dados;
* gateway de pagamento real;
* integração real com SEMS+;
* API real;
* OCPP/OCPI real;
* MODBUS real;
* controle real do carregador;
* login de usuários;
* PWA do motorista;
* QR Code funcional;
* acionamento físico de carregadores.

---

## Estrutura do dashboard

O módulo ChargeGrid é organizado em sete áreas principais.

### 1. Visão geral

Tela de síntese executiva do gestor.

Apresenta:

* sessões ativas;
* energia entregue;
* receita estimada;
* tarifa média;
* fila atual;
* estado energético;
* origem predominante estimada;
* decisão atual do sistema;
* gráficos principais;
* últimas sessões;
* recomendações principais.

A proposta da visão geral é responder rapidamente:

* como está a operação agora;
* qual é o principal ponto de atenção;
* qual decisão operacional está sendo aplicada;
* qual é o impacto comercial e energético.

---

### 2. Carregadores

Área dedicada à infraestrutura da planta comercial.

O protótipo considera uma planta com múltiplos carregadores, identificados individualmente.

Cada carregador possui:

* ID do carregador;
* porta;
* status operacional;
* potência atual;
* taxa de ocupação;
* energia entregue no dia;
* receita estimada;
* situação comercial;
* recomendação curta.

Essa área permite ao gestor identificar carregadores em operação, disponíveis, ocupados, ociosos, limitados ou offline.

---

### 3. Sessões

Área de acompanhamento das sessões comerciais.

Cada sessão representa um carregamento monitorado pelo sistema e enriquecido com informações comerciais.

Campos considerados:

* ID da sessão;
* carregador;
* porta;
* identificação;
* status;
* horário de início;
* duração;
* energia entregue;
* autonomia estimada;
* tarifa aplicada;
* valor da sessão;
* ociosidade;
* status financeiro;
* origem energética estimada.

Essa área demonstra como um registro técnico de recarga pode ser transformado em uma sessão comercial analisável.

---

### 4. Operação comercial

Área focada em receita, desempenho e tomada de decisão comercial.

Apresenta:

* receita estimada do dia;
* receita projetada;
* ticket médio por sessão;
* carregador mais rentável;
* receita por carregador;
* pagamentos e perdas;
* receita por faixa horária;
* leitura do gestor;
* fila e demanda comercial;
* desempenho comercial por carregador.

Essa aba mostra a transformação da infraestrutura de recarga em uma operação monetizável.

---

### 5. Energia e sustentabilidade

Área dedicada à relação entre recarga, demanda energética e sustentabilidade.

Apresenta:

* estado energético da planta;
* decisão energética aplicada;
* demanda da planta versus limite;
* potência atual dos carregadores;
* margem disponível;
* SOC da bateria;
* reserva mínima da bateria;
* energia solar disponível;
* energia da rede em uso;
* gráfico de relação entre ocupação, potência e impacto energético;
* composição estimada da energia entregue;
* explicação da classificação híbrida;
* matriz de decisão operacional;
* indicadores de sustentabilidade.

Essa aba demonstra que a sustentabilidade da solução não está apenas no uso de veículos elétricos. Ela está na gestão inteligente da energia, no aproveitamento de solar/bateria, na redução de dependência da rede, na proteção da margem da planta e na tomada de decisão baseada em dados.

---

### 6. Relatórios

Área inspirada na lógica da Central de Relatórios do SEMS+.

Apresenta relatórios disponíveis para análise:

* relatório de sessões;
* relatório energético;
* relatório tarifário;
* relatório de fila e ociosidade;
* relatório de recomendações.

Cada relatório possui descrição, período e métricas principais.

A proposta dessa área é consolidar informações que poderiam ser exportadas em uma versão futura da solução.

---

### 7. Recomendações

Área de recomendações determinísticas.

As recomendações são geradas por regras locais e não por IA real nesta versão. Elas demonstram o comportamento esperado de um sistema inteligente de apoio à decisão.

Cada recomendação apresenta:

* severidade;
* título;
* evidência analisada;
* impacto operacional;
* ação sugerida;
* critério de decisão;
* módulo relacionado.

A regra conceitual adotada é:

> IA recomenda. Motor de regras valida. Interface comunica.

---

## Pilares técnicos da solução

A solução foi organizada em cinco pilares principais.

### 1. Controle inteligente de demanda

O sistema classifica a condição energética da planta e relaciona essa condição com decisões comerciais.

Estados usados:

* **Favorável**: há margem suficiente para novas sessões;
* **Alerta**: há restrição de margem ou atenção no uso da bateria;
* **Crítico**: a planta não deve receber novas sessões comerciais sem risco operacional.

Essa classificação permite orientar decisões como:

* manter sessões atuais;
* limitar novas sessões rápidas;
* manter usuários em fila;
* priorizar carregadores de menor potência;
* evitar pico de demanda;
* proteger a infraestrutura elétrica.

---

### 2. Tarifação e status financeiro

O protótipo implementa regras de tarifação simulada para demonstrar a lógica comercial da solução.

A tarifa considera:

* tarifa base;
* horário de pico;
* estado energético da planta;
* condição sustentável;
* ociosidade.

A cobrança real ainda não está implementada. O protótipo trabalha com status financeiro monitorado, como pagamentos aprovados, pendentes e recusados.

Em uma versão completa, esse módulo poderia se conectar a um gateway de pagamento externo.

---

### 3. Gestão sustentável de energia

A sustentabilidade é tratada como gestão energética aplicada.

O sistema considera:

* energia solar disponível;
* bateria;
* reserva mínima da bateria;
* energia da rede;
* demanda base da planta;
* potência dos carregadores;
* margem disponível;
* CO₂ evitado estimado;
* origem energética estimada das sessões.

A origem energética é sempre apresentada como **estimada**, pois o protótipo não possui medição real por sessão.

Categorias usadas:

* Solar/Bateria estimada;
* Híbrida estimada;
* Rede estimada.

A classificação híbrida indica que a sessão foi atendida por uma combinação estimada de energia solar/bateria e energia da rede, considerando o comportamento energético da planta no período da recarga.

---

### 4. Interoperabilidade e evolução técnica

A interoperabilidade é tratada como direção de arquitetura, não como integração real nesta versão.

O ChargeGrid foi projetado para se encaixar conceitualmente sobre o SEMS+, que já concentra dados de planta, energia e dispositivos.

A evolução futura poderia considerar integração com:

* SEMS+;
* SolarGo;
* carregadores EV GoodWe;
* dados de smart meter;
* inversores;
* bateria;
* APIs oficiais;
* adapters;
* gateway de pagamento;
* protocolos aplicáveis, quando tecnicamente validados.

Nesta versão, a interoperabilidade é representada pela própria integração visual e lógica entre a planta monitorada e o módulo comercial ChargeGrid.

---

### 5. Recomendações determinísticas e IA futura

O protótipo atual utiliza regras determinísticas.

As recomendações são baseadas em dados simulados como:

* margem energética;
* fila;
* potência dos carregadores;
* receita;
* pagamentos;
* ociosidade;
* concentração de uso;
* estado operacional.

Em uma versão futura, essa camada poderia evoluir para modelos preditivos capazes de estimar:

* horários de maior demanda;
* risco de fila;
* duração provável das sessões;
* risco de pico;
* necessidade de expansão;
* melhor janela de recarga;
* impacto de diferentes políticas tarifárias;
* comportamento dos carregadores por local.

A IA não deve tomar decisões críticas sozinha. O modelo conceitual é:

> IA recomenda.
> Motor de regras valida.
> Interface comunica.

---

## Regras implementadas

### Tarifação

A regra de tarifa implementada considera os seguintes fatores:

* tarifa base: R$ 2,00/kWh;
* horário de pico: multiplicador de 1,30;
* estado energético crítico: multiplicador de 1,20;
* alta geração solar: multiplicador de 0,85;
* ociosidade: taxa adicional por tempo excedido.

A fórmula conceitual é:

```text
Valor da sessão = energia entregue (kWh) × tarifa aplicada + taxa de ociosidade
```

---

### Autonomia estimada

A autonomia é estimada a partir da energia carregada:

```text
Autonomia estimada = energia entregue (kWh) × 5 km/kWh
```

Essa regra foi usada para representar, de forma simples, a conversão entre energia entregue e autonomia aproximada.

---

### Estado energético da planta

O estado energético é classificado com base em margem de potência e SOC da bateria.

```text
Favorável:
margem de potência > 30% e SOC >= 60%

Alerta:
margem entre 10% e 30% ou SOC entre 40% e 60%

Crítico:
margem < 10% ou SOC < 40%
```

O estado crítico tem prioridade sobre os demais.

---

### Ociosidade

A regra de ociosidade considera uma tolerância após o fim da sessão.

```text
Tolerância: 15 minutos
Minutos cobráveis = max(0, minutos após fim - 15)
```

A ociosidade é usada como indicador de rotatividade e possível perda operacional.

---

### Matriz de decisão operacional

O sistema utiliza uma matriz determinística para relacionar condição energética e decisão comercial.

| Condição da planta        | Situação dos carregadores       | Decisão comercial                                 | Impacto esperado            |
| ------------------------- | ------------------------------- | ------------------------------------------------- | --------------------------- |
| Margem > 30% e SOC >= 60% | Capacidade disponível           | Liberar novas sessões e tarifa sustentável        | Maior aproveitamento solar  |
| Margem entre 10% e 30%    | Manter sessões atuais           | Limitar novas sessões rápidas                     | Preservar margem energética |
| Margem < 10% ou SOC < 40% | Capacidade crítica              | Bloquear novas sessões comerciais e manter espera | Evitar sobrecarga           |
| Alta geração solar        | Capacidade renovável disponível | Incentivar recarga e aplicar desconto sustentável | Reduzir dependência da rede |

---

## Arquitetura conceitual da solução completa

```mermaid
flowchart TB
    A["Infraestrutura energética da planta<br/>Solar • Bateria • Rede • Medição • Carregadores EV"] --> B["Ecossistema GoodWe<br/>Inversores • EV Charger • Smart Meter • Bateria"]
    B --> C["SEMS+<br/>Monitoramento energético, plantas, dispositivos, alarmes e registros técnicos"]
    C --> D["ChargeGrid Intelligence<br/>Camada comercial de recarga"]
    
    D --> D1["Gestão de carregadores<br/>status, ocupação, potência e disponibilidade"]
    D --> D2["Sessões comerciais<br/>energia, duração, tarifa, valor e status financeiro"]
    D --> D3["Operação comercial<br/>receita, ticket médio, perdas, fila e ociosidade"]
    D --> D4["Energia e sustentabilidade<br/>margem, SOC, origem estimada e impacto energético"]
    D --> D5["Relatórios<br/>sessões, energia, tarifa, fila e recomendações"]
    D --> D6["Recomendações determinísticas / IA futura<br/>apoio à decisão do gestor"]

    D --> E["Dashboard do gestor comercial<br/>decisão operacional, análise e acompanhamento"]
    D --> F["Interface futura do usuário final<br/>disponibilidade, preço, sessão, pagamento e comprovante"]
    
    E --> G["Decisões comerciais e energéticas<br/>tarifa, fila, limitação, priorização e expansão futura"]
```

Essa arquitetura organiza a solução em camadas. A base física continua sendo formada por geração solar, bateria, rede elétrica, medição e carregadores. O SEMS+ permanece como camada de monitoramento técnico e energético. O ChargeGrid atua acima dessa base, transformando os dados de recarga em informações comerciais, energéticas e operacionais para o gestor.

---

## Fluxo energético e operacional da solução completa

Além da arquitetura em camadas, a solução também pode ser interpretada como um fluxo de decisão. A energia disponível na planta influencia diretamente a operação comercial da recarga.

```mermaid
flowchart LR
    A["Geração solar"] --> D["Dados energéticos da planta"]
    B["Bateria / SOC"] --> D
    C["Rede elétrica"] --> D
    E["Demanda base do edifício"] --> D
    F["Potência dos carregadores"] --> D

    D --> G["Classificação energética<br/>Favorável • Alerta • Crítico"]
    G --> H["Motor de regras ChargeGrid"]
    
    H --> I["Tarifa aplicada"]
    H --> J["Fila comercial"]
    H --> K["Sessões liberadas, limitadas ou bloqueadas"]
    H --> L["Origem energética estimada"]
    H --> M["Recomendações ao gestor"]

    I --> N["Operação comercial"]
    J --> N
    K --> N
    L --> O["Indicadores de sustentabilidade"]
    M --> P["Dashboard do gestor"]
    N --> P
    O --> P
```

Esse fluxo mostra que a sustentabilidade não aparece apenas como indicador ambiental. Ela influencia a decisão operacional: quando a planta possui boa margem energética, maior disponibilidade solar ou SOC adequado, o sistema pode indicar condições mais favoráveis para recarga. Quando há baixa margem, alta demanda ou risco operacional, o sistema recomenda limitação, fila ou revisão da política comercial.

---

## Arquitetura do protótipo atual

A versão atual é uma prova funcional em frontend. Ela representa o dashboard do gestor comercial do ChargeGrid, com dados locais e lógica determinística. Não há backend, banco de dados, gateway de pagamento ou integração real com o SEMS+ nesta etapa.

```mermaid
flowchart TB
    A["Aplicação Web<br/>HTML • CSS • JavaScript Modular"] --> B["Vite<br/>Servidor de desenvolvimento e build"]
    
    A --> C["Interface estilo SEMS+<br/>Lista de plantas • Sidebar • Topbar • Módulo ChargeGrid"]
    
    C --> D["Dashboard ChargeGrid"]
    D --> D1["Visão geral"]
    D --> D2["Carregadores"]
    D --> D3["Sessões"]
    D --> D4["Operação comercial"]
    D --> D5["Energia e sustentabilidade"]
    D --> D6["Relatórios"]
    D --> D7["Recomendações"]

    E["Dados locais em JSON"] --> F["Módulos de regras determinísticas"]
    
    F --> F1["Tarifação"]
    F --> F2["Estado energético"]
    F --> F3["Origem energética estimada"]
    F --> F4["Fila e ociosidade"]
    F --> F5["Relatórios"]
    F --> F6["Recomendações"]

    F --> D
    E --> D

    G["Testes automatizados"] --> G1["Vitest<br/>testes unitários das regras"]
    G --> G2["Playwright<br/>testes de navegação e interface"]
```

A arquitetura do protótipo foi construída para demonstrar a lógica central da solução sem depender de integrações externas ainda não validadas. Os dados simulados representam uma planta comercial com múltiplos carregadores, sessões, fila, receita, status financeiro, demanda energética e origem energética estimada.

---

## Fluxo de dados do protótipo

```mermaid
flowchart LR
    A["JSON local<br/>plantas, carregadores, sessões, energia e recomendações"] --> B["Regras determinísticas"]
    
    B --> C["Cálculo de tarifa"]
    B --> D["Classificação energética"]
    B --> E["Origem energética estimada"]
    B --> F["Fila e ociosidade"]
    B --> G["Relatórios comerciais"]
    B --> H["Recomendações"]

    C --> I["Interface do gestor"]
    D --> I
    E --> I
    F --> I
    G --> I
    H --> I

    I --> J["Leitura operacional<br/>receita, energia, demanda, carregadores e decisão"]
```

Esse fluxo demonstra como o protótipo transforma dados locais em informação útil para o gestor. Mesmo sem integração real, o sistema apresenta a lógica esperada de uma solução completa: dados de planta e carregadores entram no motor de regras, são processados e retornam como indicadores, relatórios e recomendações operacionais.

---

## Relação com energia renovável e sustentabilidade

A arquitetura do ChargeGrid foi desenhada para conectar a operação comercial da recarga com a gestão energética da planta. Por isso, o protótipo considera variáveis como:

* geração solar disponível;
* uso estimado de solar/bateria;
* energia da rede;
* SOC da bateria;
* reserva mínima da bateria;
* demanda base do edifício;
* potência dos carregadores;
* margem disponível da planta;
* CO₂ evitado estimado;
* origem energética estimada das sessões.

A decisão energética não é apresentada apenas como métrica. Ela influencia diretamente a operação comercial, indicando quando liberar, limitar, priorizar ou manter sessões em fila. Dessa forma, o ChargeGrid demonstra uma lógica de gestão sustentável aplicada à recarga veicular.


---

## Estrutura de pastas

A estrutura pode variar conforme organização final do repositório, mas segue a lógica abaixo:

```text
chargegrid-intelligence/
├── public/
│   └── assets/
│       └── sems/
├── src/
│   ├── core/
│   ├── data/
│   ├── pages/
│   ├── styles/
│   ├── ui/
│   └── main.js
├── tests/
│   ├── unit/
│   └── e2e/
├── index.html
├── package.json
├── vite.config.js
├── playwright.config.js
└── README.md
```

---

## Tecnologias utilizadas

* HTML;
* CSS;
* JavaScript modular;
* Vite;
* JSON local;
* Vitest;
* Playwright.

---

## Dados utilizados

O protótipo utiliza dados locais e simulados para demonstrar a lógica da solução.

Os dados simulados representam:

* planta comercial;
* múltiplos carregadores;
* sessões de recarga;
* fila;
* energia entregue;
* receita;
* tarifa;
* status financeiro;
* ociosidade;
* origem energética estimada;
* recomendações determinísticas;
* relatórios.

Os dados não representam uma integração real com o SEMS+. Eles foram estruturados para demonstrar a viabilidade funcional da camada comercial.

---

## Limitações atuais

A versão atual é uma prova funcional de frontend. Portanto, possui limitações importantes:

* não possui integração real com SEMS+;
* não acessa dados reais em tempo real;
* não envia comandos ao carregador;
* não controla potência real;
* não possui backend;
* não possui banco de dados;
* não possui login;
* não possui gateway de pagamento real;
* não possui emissão fiscal;
* não possui OCPP/OCPI real;
* não possui comunicação MODBUS real;
* não possui app/PWA do motorista;
* não possui QR Code funcional;
* origem energética é estimada;
* recomendações são determinísticas;
* relatórios são demonstrativos.

Essas limitações foram mantidas de forma intencional para preservar fidelidade técnica. O protótipo demonstra a lógica da camada comercial sem prometer integrações que ainda não foram validadas.

---

## Pontos ainda em definição

Alguns aspectos da solução completa ainda precisam de validação técnica e estratégica.

### Ações reais no dashboard do gestor

O protótipo atual demonstra decisões e recomendações, mas não executa ações reais sobre carregadores.

Ainda precisa ser definido, em uma versão real:

* quais comandos o gestor poderia executar;
* se seria possível limitar potência diretamente pelo SEMS+;
* se haveria comandos de pausa, bloqueio ou liberação;
* quais ações dependeriam de integração oficial com equipamento;
* quais ações deveriam passar por motor de regras;
* quais ações deveriam exigir confirmação ou permissão especial.

A decisão atual é manter o dashboard como ferramenta de leitura, análise, relatório e recomendação operacional.

### Controle do carregador

Não foi assumido que o carregador possa ser controlado diretamente pela aplicação.

Uma versão futura precisaria validar:

* disponibilidade de API;
* suporte do equipamento;
* permissões;
* segurança;
* impacto elétrico;
* logs e auditoria;
* compatibilidade com protocolos aplicáveis;
* regras de falha e contingência.

### Pagamento real

A cobrança é representada como status financeiro e cálculo comercial. O pagamento real depende de gateway externo, regras de conciliação, tratamento de falhas, estorno e segurança.

### Interface do usuário final

A versão atual foca no gestor comercial.

A solução completa prevê, em etapa futura, uma interface para o usuário final, que poderia funcionar via QR Code, PWA ou app.

Essa interface deveria permitir:

* visualizar disponibilidade;
* consultar preço;
* iniciar solicitação de recarga;
* acompanhar sessão;
* acompanhar custo estimado;
* receber comprovante;
* receber alertas de fila ou ociosidade.

Essa camada não foi implementada no protótipo atual para manter foco na prova funcional do dashboard do gestor.

---

## Roadmap da solução

### Etapa atual

* Dashboard web do gestor comercial;
* múltiplos carregadores;
* sessões comerciais simuladas;
* operação comercial;
* energia e sustentabilidade;
* relatórios;
* recomendações determinísticas;
* dados locais;
* testes automatizados.

### Próximas evoluções

1. Integração oficial com dados do SEMS+;
2. persistência de dados em backend e banco;
3. autenticação e perfis de acesso;
4. gateway de pagamento;
5. interface do usuário final;
6. relatórios exportáveis reais;
7. histórico contínuo de sessões;
8. modelos preditivos;
9. validação de comandos possíveis sobre carregadores;
10. integração com protocolos ou adapters quando aplicável;
11. logs, auditoria e segurança operacional.

---

## Como executar

Instale as dependências:

```bash
npm install
```

Execute o projeto em ambiente de desenvolvimento:

```bash
npm run dev
```

Gere a versão de produção:

```bash
npm run build
```

Visualize a build localmente:

```bash
npm run preview
```

---

## Como testar

Execute os testes unitários:

```bash
npm run test
```

Execute os testes end-to-end:

```bash
npm run test:e2e
```

Execute a validação de build:

```bash
npm run build
```

---

## Validações realizadas

O projeto foi estruturado para validar:

* cálculo de tarifa;
* autonomia estimada;
* estado energético;
* origem energética estimada;
* fila;
* sessões;
* status financeiro;
* relatórios;
* recomendações;
* navegação entre telas;
* ausência de rotas fora do escopo, como interface de motorista;
* consistência visual e funcional do dashboard.

---

## Equipe

* Tiago Pimentel Muniz — RM 574148
* Gustavo Curis de Francisco — RM 569704
* Caio César Portela França — RM 573127
* Lourenço Borges da Silva — RM 569515
* Davi Teodoro Novais — RM 571022

---

## Conclusão

O ChargeGrid Intelligence demonstra como uma camada comercial pode evoluir a operação de recarga veicular dentro do ecossistema GoodWe.

A solução não tenta substituir o SEMS+. Pelo contrário, parte da leitura de que o SEMS+ já é a base técnica e energética da operação. O ChargeGrid adiciona a camada que transforma dados de planta, carregadores e sessões em indicadores comerciais, decisões energéticas, relatórios, recomendações e visão de negócio.

A versão atual comprova a viabilidade inicial dessa direção por meio de uma aplicação web funcional, visualmente integrada ao padrão do SEMS+, com múltiplos carregadores, operação comercial, sustentabilidade aplicada, relatórios e lógica determinística de decisão.

A formulação final da proposta é:

> O ChargeGrid transforma a infraestrutura de recarga em uma operação gerenciável, sustentável e monetizável.

