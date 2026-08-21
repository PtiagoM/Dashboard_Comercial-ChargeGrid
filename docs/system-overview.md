# ChargeGrid Intelligence - Visao Desenvolvida do Sistema

## 1. Visao Geral

O sistema atual e um painel comercial e operacional para a rede ChargeGrid integrada ao universo visual SEMS+/GoodWe. Ele organiza, em uma unica experiencia, a gestao da GoodWe, o monitoramento do estabelecimento, a jornada do motorista e o fluxo publico por QR Code. A interface usa uma identidade escura, tecnica e executiva, com sidebar lateral, paineis translúcidos, mapa mundial real via Google Maps, icones inspirados no SEMS+ e uma assistente de IA lateral para perguntas internas.

A plataforma nao e apenas um dashboard visual. Ela simula um fluxo completo de negocio: a GoodWe cadastra clientes, locais e carregadores; o estabelecimento acompanha operacao, sessoes, energia e financeiro; o motorista escolhe carregador, valida pagamento e acompanha a recarga; visitantes conseguem iniciar uma sessao por QR Code sem login. Ha tambem um simulador administrativo para demonstracoes, permitindo criar cenarios de pico, fila, pagamentos recusados e alteracoes energeticas.

## 2. Perfis de Acesso

O sistema trabalha com tres perfis principais.

**GoodWe**

Perfil administrativo e comercial. A GoodWe enxerga a rede inteira, cadastra estabelecimentos, cria locais, vincula carregadores, acompanha sessoes, receitas, energia, relatorios e usa o agente de IA para perguntas internas sobre a operacao.

Conta demo:

- Email: `goodwe@teste.com`
- Senha: `teste`

**Estabelecimento**

Perfil do cliente que recebeu a estrutura cadastrada pela GoodWe. Ele nao cria a rede inteira, mas monitora os locais vinculados ao seu estabelecimento, acompanha carregadores, sessoes, energia, pagamentos, relatorios e IA.

Conta demo:

- Email: `estabelecimento@teste.com`
- Senha: `teste`

**Usuario/Motorista**

Perfil final de motorista. Ele acessa a interface Drive, escolhe um carregador, valida pagamento, inicia a recarga e acompanha historico.

Conta demo:

- Email: `usuario@teste.com`
- Senha: `teste`

## 3. Tela de Login

A tela de login apresenta a marca ChargeGrid Intelligence associada ao SEMS+/GoodWe. O lado institucional explica a proposta: o SEMS+ monitora energia e a ChargeGrid organiza a operacao comercial da recarga.

Na area de acesso, o usuario entra com email e senha. Tambem ha atalhos de contas demo para preencher credenciais rapidamente. Apos o login, o sistema redireciona cada perfil para sua area correta:

- GoodWe vai para `#/mvp/overview`
- Estabelecimento vai para `#/mvp/overview`
- Motorista vai para `#/drive/home`

Se alguem tentar acessar uma rota sem permissao, o sistema redireciona automaticamente para a tela correta daquele perfil ou para o login.

## 4. Estrutura Visual Principal

As telas administrativas usam um shell desktop inspirado no SEMS+:

- sidebar fixa na esquerda com logo GoodWe/SEMS+
- icones verticais para navegacao
- topbar com busca, alarmes, mensagens, idioma, perfil e avatar
- cabecalho da pagina com titulo, subtitulo e horario de atualizacao
- botao de atualizar dados
- bolinha flutuante da assistente de IA no canto direito

A experiencia visual prioriza leitura operacional: paineis escuros, mapas, tabelas, indicadores, status tabs, cards compactos e graficos de apoio. A interface evita uma pagina de marketing; a primeira tela ja e a operacao em si.

## 5. Painel GoodWe

### 5.1 Visao Geral

Rota: `#/mvp/overview`

A GoodWe inicia em um dashboard comercial com mapa mundial. O mapa mostra onde existem pontos com carregadores GoodWe cadastrados. Ele usa Google Maps real quando a chave `VITE_GOOGLE_MAPS_API_KEY` esta presente no `.env.local`.

O comportamento do mapa foi ajustado para representar pontos, nao quantidade de carregadores:

- de longe, pontos proximos sao agrupados em uma bolinha numerada
- o numero da bolinha representa quantidade de locais/pontos agrupados
- ao aproximar, o cluster se abre e cada local aparece como marcador individual
- clicar em um cluster aproxima a camera
- clicar em um ponto individual seleciona aquele local

Ao lado do mapa ha um painel no estilo SEMS, com:

- Station Number: quantidade de locais cadastrados
- Capacity em kWp: potencia total dos carregadores
- Capacity em kWh: energia entregue consolidada

Abaixo, aparecem paineis comerciais e operacionais:

- Rede comercial
- Disponiveis
- Em uso
- Sessoes acontecendo
- Locais cadastrados
- Receita GoodWe
- Energia entregue
- Fila comercial
- Status da carteira
- Potencia
- Revenue
- Alarmes comerciais
- IA comercial com recomendacao principal

### 5.2 Estabelecimentos

Rota: `#/mvp/establishments`

Esta tela concentra a carteira de clientes/estabelecimentos. A GoodWe consegue visualizar clientes cadastrados, status, quantidade de locais, carregadores, sessoes, fila e receita.

Tambem ha formulario para cadastrar um novo estabelecimento com:

- nome
- razao social
- CNPJ
- responsavel
- telefone
- email
- cidade, estado, endereco, numero, complemento e CEP
- tarifa base por kWh
- status
- observacoes
- nome, email, senha e status da conta do gestor

Ao cadastrar um estabelecimento, o sistema tambem cria o local principal e uma conta de acesso para o cliente. O endereco informado passa pelo geocoding do Google Maps quando a chave esta configurada, permitindo que esse novo ponto apareca no mapa mundial.

### 5.3 Pasta do Estabelecimento

Rota: `#/mvp/establishment?est=<id>`

A pasta do estabelecimento mostra uma visao detalhada daquele cliente. Ela traz resumo operacional, dados cadastrais, contas vinculadas e locais. A GoodWe consegue abrir cada local, criar novas contas de estabelecimento e acompanhar a relacao entre cliente, locais e equipamentos.

Essa tela e o centro administrativo do cliente: e onde se entende a estrutura criada para ele e como os pontos de recarga estao distribuidos.

### 5.4 Detalhe do Local

Rota: `#/mvp/location?est=<id>&loc=<id>`

Mostra uma unidade especifica dentro de um estabelecimento. Exibe dados do local, endereco, carregadores vinculados, resumo de uso, sessoes e historico.

Para a GoodWe, a tela tambem inclui formularios administrativos:

- cadastrar novo carregador naquele local
- transferir carregador entre locais
- consultar historico de movimentacao

Para o estabelecimento, a mesma tela funciona em modo monitoramento, sem permissoes administrativas de criacao ou transferencia.

### 5.5 Carregadores

Rota: `#/mvp/chargers`

Lista e detalha os carregadores da rede. A tela possui filtros por local e status, abas de dispositivos no estilo SEMS e tabela com:

- equipamento
- local
- status
- potencia nominal
- potencia atual
- sessao atual
- energia do dia
- utilizacao
- link de detalhe

A GoodWe pode cadastrar novos carregadores e vincula-los a estabelecimentos/locais. O estabelecimento apenas monitora os equipamentos dos seus proprios locais.

### 5.6 Sessoes

Rota: `#/mvp/sessions`

Exibe sessoes ativas e historico consolidado. A tela permite acompanhar:

- motorista
- carregador
- local
- energia entregue
- valor consumido
- status de pagamento
- tempo de sessao

Tambem existe acao para encerrar uma sessao ativa. Ao encerrar, o sistema consolida energia, valor financeiro e libera o carregador.

### 5.7 Demanda e Energia

Rota: `#/mvp/energy`

Tela de leitura energetica do estabelecimento ou rede selecionada. Mostra demanda base, geracao solar, bateria, limite operacional e margem disponivel. Ela ajuda a decidir se e seguro liberar novas sessoes, manter fila ou limitar carregadores.

O sistema possui cenarios simulados que alteram demanda, estado critico, pico e situacao favoravel.

### 5.8 Tarifacao e Pagamentos

Rota: `#/mvp/pricing`

Mostra a logica de receita e pagamentos. A tela reune tarifas, pagamentos aprovados, pendentes, recusados, valores movimentados, receita do estabelecimento e participacao GoodWe.

Ela serve para demonstrar que a plataforma nao olha apenas energia, mas tambem viabilidade comercial da recarga.

### 5.9 Inteligencia Artificial

Rota: `#/mvp/ai`

Tela dedicada ao GoodWe AI Agent. O agente tambem pode abrir como painel lateral ao clicar na bolinha flutuante da interface.

O agente responde perguntas internas com base nos dados simulados do sistema. Ele tem topicos como:

- Station/Devices
- Indicator Lights
- Demand Forecast
- Sessions/Payments
- Queue/Energy
- Pergunta interna customizada

Quando aberto como drawer lateral, ele ocupa apenas a direita da tela e mantem o dashboard visivel a esquerda. Isso replica a experiencia do SEMS+: uma assistente contextual que ajuda sem tirar o usuario da operacao atual.

### 5.10 Relatorios

Rota: `#/mvp/reports`

Central de relatorios com visual SEMS. Mostra cards de relatorio comercial e relatorio de carregadores, filtros de periodo e tabelas consolidadas de operacao.

Os relatorios cobrem sessoes, energia, receita, pagamentos e comparativos por estabelecimento/local.

## 6. Painel do Estabelecimento

O estabelecimento usa a mesma rota base `#/mvp`, mas com menu e permissoes diferentes. Ele nao acessa cadastro global de clientes nem estrutura de outros estabelecimentos.

### 6.1 Visao Geral

Rota: `#/mvp/overview`

Mostra a operacao daquele estabelecimento:

- carregadores disponiveis
- carregadores em uso
- sessoes ativas
- receita
- energia
- fila
- resumo por local
- recomendacao operacional

### 6.2 Meus Locais

Rota: `#/mvp/locations`

Lista os locais atribuidos pela GoodWe. O estabelecimento consegue abrir cada local para monitorar carregadores e operacao, mas nao criar locais globais.

### 6.3 Carregadores, Sessoes, Energia, Tarifacao, IA e Relatorios

Essas telas existem tambem para o estabelecimento, sempre filtradas pelo seu proprio cadastro. O foco e monitoramento:

- ver status dos carregadores
- acompanhar sessoes em andamento
- entender consumo energetico
- acompanhar receita e pagamentos
- perguntar ao agente de IA
- consultar relatorios

## 7. Interface do Motorista - ChargeGrid Drive

Rota base: `#/drive`

A interface do motorista e mobile-first e possui navegacao inferior:

- Inicio
- Pagamento
- Recarga Atual
- Historico

### 7.1 Inicio

Rota: `#/drive/home`

Mostra os carregadores disponiveis no contexto do Shopping FIAP, com status, potencia, tarifa e tempo estimado. O motorista pode selecionar um carregador para pagamento ou abrir o fluxo publico QR daquele equipamento.

### 7.2 Pagamento

Rota: `#/drive/payment?charger=<id>`

Antes de iniciar a recarga, o motorista escolhe:

- limite financeiro
- forma de pagamento: cartao ou Pix

O sistema valida o pagamento de forma simulada. Se o pagamento for aprovado, aparece o botao para iniciar recarga.

### 7.3 Recarga Atual

Rota: `#/drive/current`

Mostra a sessao ativa do usuario:

- tempo decorrido
- energia entregue
- potencia atual
- tarifa aplicada
- valor acumulado
- carregador
- estabelecimento
- saldo restante

O motorista pode encerrar a recarga. Ao encerrar, o sistema atualiza financeiro, energia e historico.

### 7.4 Historico

Rota: `#/drive/history`

Lista recargas finalizadas do usuario, com data, carregador, energia, duracao, valor final, pagamento e comprovante.

## 8. Fluxo Publico por QR Code - ChargeGrid Quick

Rota base: `#/quick`

O Quick e o fluxo sem login. Ele representa o motorista visitante que escaneia um QR Code no carregador e inicia a recarga sem precisar criar conta antes.

### 8.1 Pagina do Carregador

Rota: `#/quick/charger/<chargerId>`

Mostra:

- carregador
- estabelecimento
- status
- potencia
- tarifa
- fila

O usuario segue para pagamento.

### 8.2 Pagamento Quick

Rota: `#/quick/payment/<chargerId>`

O visitante escolhe limite de gasto e metodo de pagamento. Apos validacao aprovada, pode iniciar a recarga.

### 8.3 Acompanhamento Publico

Rota: `#/quick/session/<sessionId>`

Mostra a recarga em andamento ou finalizada, com carregador, estabelecimento, tempo, energia, tarifa, valor e status do pagamento. Se a sessao ainda estiver ativa, ha botao para finalizar.

Quando a recarga termina, aparece a opcao de criar conta depois da recarga.

## 9. Simulador Administrativo

Rota: `#/admin/simulator`

Disponivel para perfil GoodWe. E uma ferramenta interna para demonstracao, nao uma tela de usuario comum.

Ela permite:

- iniciar sessao manualmente
- alterar status de carregador
- definir potencia atual
- ajustar demanda base, geracao solar e bateria
- adicionar motorista na fila
- simular pagamento aprovado ou recusado
- gerar pico energetico
- gerar estado critico
- encerrar sessoes ativas

Essa tela e importante para apresentar o sistema em tempo real, pois permite criar eventos e ver as outras telas reagirem.

## 10. Fluxos Principais do Sistema

### 10.1 Fluxo de Cadastro GoodWe

1. GoodWe entra no sistema.
2. Acessa a tela de estabelecimentos.
3. Cadastra um novo cliente e uma conta de gestor.
4. O sistema cria o estabelecimento, local principal e acesso.
5. O endereco e geocodificado com Google Maps quando a API esta configurada.
6. O ponto aparece no mapa mundial.
7. A GoodWe abre a pasta do estabelecimento e cadastra carregadores.
8. O estabelecimento passa a enxergar automaticamente seus locais e carregadores.

### 10.2 Fluxo de Monitoramento do Estabelecimento

1. Gestor do estabelecimento faz login.
2. Entra na visao geral filtrada pelo proprio estabelecimento.
3. Consulta locais, carregadores e sessoes.
4. Acompanha energia, pagamentos e relatorios.
5. Usa a IA para perguntas internas sobre operacao.
6. Nao consegue acessar dados de outros estabelecimentos.

### 10.3 Fluxo do Motorista Logado

1. Motorista entra em `#/drive/home`.
2. Escolhe um carregador.
3. Vai para pagamento.
4. Define limite e metodo.
5. Valida pagamento.
6. Inicia a recarga.
7. Acompanha a sessao em tempo real.
8. Finaliza a recarga.
9. Consulta historico e comprovante.

### 10.4 Fluxo do Visitante por QR Code

1. Visitante escaneia o QR Code.
2. Abre `#/quick/charger/<id>`.
3. Confere status, tarifa e fila.
4. Valida pagamento.
5. Inicia a sessao.
6. Acompanha a recarga por link publico.
7. Finaliza a sessao.
8. Pode criar conta depois.

### 10.5 Fluxo de IA

1. Usuario GoodWe ou estabelecimento clica na bolinha da IA.
2. O drawer lateral abre sem sair da tela atual.
3. Usuario escolhe um topico ou digita pergunta.
4. O agente cruza dados internos: locais, carregadores, sessoes, pagamentos, fila e energia.
5. A resposta aparece contextualizada para tomada de decisao.

## 11. Dados e Estado

O sistema usa um estado demo persistido em `localStorage`. Isso permite que cadastros, sessoes, alteracoes de status e simulacoes continuem existindo durante a navegacao.

O estado inicial inclui:

- contas demo
- usuarios
- contratos
- estabelecimentos
- locais
- carregadores
- sessoes
- filas
- pagamentos
- energia
- configuracoes de UI

As acoes principais do store incluem login, logout, criacao de estabelecimento, criacao de local, criacao de carregador, transferencia de carregador, inicio de sessao, encerramento de sessao, fila, simulacoes de pico e atualizacao de energia.

## 12. Google Maps

O mapa real usa a variavel:

```env
VITE_GOOGLE_MAPS_API_KEY=sua_chave_aqui
```

Essa chave deve ficar em `.env.local` no computador ou como variavel segura no ambiente de deploy. Ela nao deve ser commitada no GitHub. O repositório mantem apenas `.env.example` como referencia.

Se o Google Maps nao carregar, existe fallback visual em SVG para manter a tela funcional.

## 13. Estado Atual do Produto

Hoje o sistema ja apresenta uma simulacao completa e navegavel do ChargeGrid Intelligence:

- interface GoodWe no estilo SEMS+
- mapa mundial real com pontos de carregadores
- agrupamento de pontos por proximidade
- cadastro de clientes, locais e carregadores
- monitoramento por estabelecimento
- sessoes, fila, energia e pagamentos
- agente lateral de IA
- relatorios
- jornada do motorista logado
- fluxo publico por QR Code
- simulador administrativo para demonstracoes

O produto atual funciona como prototipo operacional de ponta a ponta. Ele mostra como a GoodWe poderia administrar uma rede de recarga, como o estabelecimento acompanharia sua operacao e como o motorista final iniciaria e finalizaria uma recarga com controle financeiro.

## 14. Hierarquia Comercial Conectada

A aplicacao agora segue a cadeia unica:

```text
GoodWe
  -> Estabelecimento
    -> Ponto de recarga
      -> Carregador
        -> Sessao
          -> Motorista
            -> Pagamento
              -> Dados e inteligencia
```

O estabelecimento representa o cliente GoodWe. O ponto representa o local fisico, possui endereco, coordenadas, imagem, horario e condicao energetica propria. O carregador pertence a um ponto por vez e preserva seu historico quando transferido.

As telas GoodWe foram separadas em visao geral, estabelecimentos, pontos globais, carregadores, sessoes, energia, pagamentos, inteligencia, relatorios, simulador e configuracoes. O cadastro de estabelecimento e o cadastro de ponto usam paginas dedicadas e formularios divididos por secoes.

A pasta do estabelecimento concentra pontos, contas, operacao e historico. A ficha do ponto concentra resumo, cards dos carregadores, operacao, energia e movimentacoes. O perfil Estabelecimento reutiliza essas mesmas entidades em modo somente leitura.

O motorista agora inicia a jornada pelo ponto fisico. A imagem cadastrada pela GoodWe e reaproveitada na selecao do ponto, no pagamento e no fluxo publico por QR Code. Ao iniciar uma sessao, carregador, demanda do ponto, indicadores, financeiro e inteligencia consultam o mesmo estado persistido.

O simulador GoodWe permite selecionar estabelecimento e ponto antes de alterar sessao, carregador, energia, fila ou pagamento. As simulacoes escrevem na mesma fonte de dados utilizada pelas demais experiencias.
