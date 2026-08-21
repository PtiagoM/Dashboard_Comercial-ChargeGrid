# ChargeGrid Intelligence

## Texto explicativo completo do sistema atual

Este documento descreve o ChargeGrid Intelligence como ele esta organizado agora: fluxo geral, telas, perfis, dados, permissoes, botoes e consequencias de cada acao.

O sistema foi reorganizado para representar uma rede comercial GoodWe conectada. A estrutura principal e:

GoodWe -> Estabelecimento -> Ponto de Recarga -> Carregador -> Sessao -> Motorista -> Pagamento -> Dados -> Inteligencia

O SEMS+ continua sendo a referencia visual e conceitual para monitoramento energetico. O ChargeGrid usa essa identidade para administrar a operacao comercial da recarga: clientes, pontos fisicos, carregadores, sessoes, filas, energia, pagamentos, relatorios e inteligencia.

## Fonte unica de dados

Todas as experiencias usam a mesma base local persistida no navegador.

Entidades principais:

- `accounts`: contas de acesso e perfil de permissao.
- `users`: pessoas vinculadas as contas.
- `establishments`: clientes GoodWe.
- `locations`: pontos fisicos de recarga.
- `chargers`: carregadores instalados nos pontos.
- `sessions`: sessoes de recarga ativas ou encerradas.
- `queues`: filas por ponto.
- `payments`: autorizacoes e capturas de pagamento.
- `energyByLocation`: leitura energetica independente por ponto.
- `energyByEstablishment`: consolidado energetico do estabelecimento.
- `financeLedger`: movimentacao financeira consolidada.
- `chargerMovements`: historico de transferencia de carregadores.
- `alerts`, `predictions`, `events`: bases preparadas para inteligencia, eventos e previsoes.

Quando a GoodWe cria um estabelecimento, ponto, carregador ou conta, esses dados entram nessa base. Quando o motorista inicia uma recarga, a sessao tambem entra nessa mesma base. Por isso o estabelecimento e a GoodWe enxergam o mesmo carregador em uso, a mesma sessao, a mesma energia consumida e a mesma receita.

## Perfis e login

### Conta GoodWe

- Email: `goodwe@teste.com`
- Senha: `teste`
- Perfil: administrador da rede.
- Destino apos login: `#/mvp/overview`

A GoodWe visualiza e administra toda a rede. Pode criar estabelecimentos, criar contas, cadastrar pontos, cadastrar carregadores, transferir equipamentos, usar simulador e acompanhar todos os dados.

### Conta Estabelecimento

- Email: `estabelecimento@teste.com`
- Senha: `teste`
- Perfil: gestor de estabelecimento.
- Destino apos login: `#/mvp/overview`

O estabelecimento visualiza apenas os dados vinculados ao seu `establishmentId`. Ele monitora pontos, carregadores, sessoes, energia, financeiro, inteligencia e relatorios. Ele nao cadastra estrutura da rede.

### Conta Motorista

- Email: `usuario@teste.com`
- Senha: `teste`
- Perfil: usuario de recarga.
- Destino apos login: `#/drive/home`

O motorista encontra pontos, escolhe carregador, valida pagamento, inicia recarga, acompanha sessao e consulta historico.

### Visitante sem conta

O visitante usa o fluxo publico `#/quick/charger/:chargerId`, como se tivesse escaneado um QR Code no carregador. Ele nao precisa entrar no sistema.

## Tela de Login

Rota: `#/login`

Objetivo: identificar o perfil e direcionar para a experiencia correta.

Elementos principais:

- Bloco de marca GoodWe ChargeGrid Intelligence.
- Texto conceitual explicando que o SEMS+ monitora energia e o ChargeGrid organiza a recarga comercial.
- Campo `E-mail`.
- Campo `Senha`.
- Botao `Acessar`.
- Lista `Conta inicial` com botoes de login rapido.
- Link `Abrir ChargeGrid Quick`, quando existe carregador cadastrado.

### Botao Acessar

Valida email e senha. Se a conta existir e estiver ativa:

- GoodWe vai para `#/mvp/overview`.
- Estabelecimento vai para `#/mvp/overview`, mas com escopo limitado.
- Motorista vai para `#/drive/home`.

Se a credencial estiver errada, exibe erro no card.

### Botoes de login rapido

Cada botao preenche automaticamente email e senha no formulario:

- `GOODWE · goodwe@teste.com`
- `ESTABELECIMENTO · estabelecimento@teste.com`
- `USUARIO · usuario@teste.com`

Eles nao entram sozinhos. Eles apenas preenchem os campos para facilitar a demonstracao.

### Link Abrir ChargeGrid Quick

Abre o fluxo publico de QR Code usando o primeiro carregador disponivel na base.

## Estrutura visual comum GoodWe e Estabelecimento

As telas administrativas usam a casca visual inspirada no SEMS+:

- Sidebar esquerda com logo SEMS+.
- Menu vertical por icones.
- Tooltip com nome de cada secao.
- Topbar com promocao `Hub Comercial ChargeGrid`.
- Botoes superiores de pesquisa, alarmes, mensagens e idioma.
- Chip de perfil.
- Nome do usuario.
- Avatar.
- Cabecalho da pagina com titulo, subtitulo e tempo de atualizacao.
- Botao `Atualizar dados`.
- Bolinha do assistente de IA no canto inferior direito.

### Botao Atualizar dados

Executa um `TICK` simulado:

- Avanca o tempo interno.
- Atualiza sessoes ativas.
- Soma energia e valor consumido.
- Pode finalizar sessao automaticamente se atingir limite financeiro.
- Atualiza carga dos carregadores.
- Recalcula energia dos pontos.
- Recalcula energia consolidada do estabelecimento.
- Atualiza estados energeticos.

### Botao Sair

Fica no rodape da sidebar. Vai para `#/logout`, limpa o usuario atual e retorna ao login.

### Bolinha do assistente

Abre a lateral `Agente de IA GoodWe` para GoodWe e Estabelecimento. Para motorista e Quick a bolinha aparece visualmente, mas a abertura do drawer depende de perfil administrativo.

## Menu GoodWe

Rotas principais:

- `#/mvp/overview`: Visao Geral.
- `#/mvp/establishments`: Estabelecimentos.
- `#/mvp/new-establishment`: Cadastro de estabelecimento.
- `#/mvp/establishment?est=:id`: Pasta do estabelecimento.
- `#/mvp/locations`: Pontos de Recarga.
- `#/mvp/new-location?est=:id`: Cadastro de ponto.
- `#/mvp/location?est=:id&loc=:id`: Detalhes do ponto.
- `#/mvp/chargers`: Carregadores.
- `#/mvp/charger?est=:id&loc=:id&charger=:id`: Detalhes do carregador.
- `#/mvp/sessions`: Sessoes.
- `#/mvp/energy`: Demanda e Energia.
- `#/mvp/pricing`: Tarifacao e Pagamentos.
- `#/mvp/ai`: Inteligencia Artificial.
- `#/mvp/reports`: Relatorios.
- `#/admin/simulator`: Simulador.
- `#/mvp/settings`: Configuracoes.

## Tela GoodWe: Visao Geral

Rota: `#/mvp/overview`

Objetivo: mostrar a rede inteira em uma visao executiva.

Conteudo:

- Mapa mundi com pontos fisicos cadastrados.
- Card lateral no estilo SEMS+ com total de pontos, potencia instalada e energia entregue.
- Indicadores principais da rede.
- Potencia e ocupacao.
- Receita e cobranca.
- Alarmes comerciais.
- Acao recomendada pela IA.
- Centro de decisao.

### Mapa mundi

Mostra pontos fisicos, nao carregadores individuais. Um ponto com cinco carregadores aparece como um unico marcador. O clique no marcador seleciona o ponto.

Se o Google Maps estiver disponivel por variavel local, o mapa real carrega. Se nao estiver, aparece o fallback visual do mundo com marcadores calculados por latitude e longitude.

### Marcadores do mapa

Botao/acessao: marcador com `select-map-location`.

Efeito:

- Atualiza `selectedMapLocationId`.
- Destaca aquele ponto no resumo.
- Mantem a ideia de ponto fisico como unidade principal do mapa.

### Card SEMS do mapa

Mostra:

- `Station Number`: quantidade de pontos cadastrados.
- `Capacity` em kWp: soma da potencia nominal dos carregadores.
- `Capacity` em kWh: energia entregue pelas sessoes.

O pequeno botao de seta no `Station Number` e visual, representando expansao no estilo SEMS+.

### KPIs executivos

Mostram:

- Disponiveis.
- Em uso.
- Sessoes acontecendo.
- Locais cadastrados.
- Receita GoodWe.
- Energia entregue.
- Fila comercial.
- Status da carteira.

### Botao Analisar ponto

Aparece na prioridade da inteligencia quando existe ponto prioritario.

Efeito:

- Abre `#/mvp/location?est=:establishmentId&loc=:locationId`.
- Leva a GoodWe direto para o ponto que precisa de analise.

### Cadastro rapido ainda presente na visao

A tela tambem possui um bloco legado de cadastro de estabelecimento e acesso. O fluxo mais limpo e dedicado fica em `#/mvp/new-establishment`, mas esse bloco tambem dispara `CREATE_ESTABLISHMENT`.

Botao:

- `Criar estabelecimento com login`.

Efeito:

- Cria estabelecimento.
- Cria usuario gestor.
- Cria conta vinculada.
- Redireciona para a pasta do estabelecimento.

## Tela GoodWe: Estabelecimentos

Rota: `#/mvp/establishments`

Objetivo: administrar os clientes GoodWe.

Conteudo:

- Cabecalho `Estabelecimentos`.
- Botao `Cadastrar novo estabelecimento`.
- Cards visuais de estabelecimentos.
- Imagem do cliente.
- Nome.
- Cidade/estado.
- Tipo de cliente.
- Quantidade de pontos.
- Quantidade de carregadores.
- Quantidade em uso.
- Quantidade disponivel.
- Status geral.
- Fila.
- Conta vinculada.

### Botao Cadastrar novo estabelecimento

Abre `#/mvp/new-establishment`.

### Botao Abrir pasta

Abre `#/mvp/establishment?est=:id`.

Efeito:

- Entra no centro administrativo do cliente.
- Mantem a GoodWe no escopo daquele estabelecimento.

## Tela GoodWe: Cadastrar Novo Estabelecimento

Rota: `#/mvp/new-establishment`

Objetivo: cadastrar o cliente GoodWe e criar a conta do gestor.

Formulario dividido em tres blocos:

### 1. Dados empresariais

Campos:

- Nome comercial.
- Razao social.
- CNPJ.
- Telefone.
- Email.
- Responsavel.
- Status.

### 2. Dados gerais

Campos:

- Cidade.
- Estado.
- Endereco.
- Numero.
- Complemento.
- CEP.
- Tipo de cliente.
- Data de entrada.
- Tarifa por kWh.
- Imagem principal.
- Observacoes.
- Informacoes internas.

### 3. Conta do estabelecimento

Campos:

- Nome do gestor.
- Email de acesso.
- Senha temporaria.
- Status da conta.

### Botao Cancelar

Volta para `#/mvp/establishments`.

### Botao Criar estabelecimento

Dispara `CREATE_ESTABLISHMENT`.

Validacoes:

- Exige dados obrigatorios do estabelecimento.
- Exige email e senha da conta.
- Bloqueia CNPJ duplicado.
- Bloqueia email de acesso duplicado.
- Apenas GoodWe pode executar.

Consequencias:

- Cria registro em `establishments`.
- Cria energia padrao em `energyByEstablishment`.
- Cria usuario gestor em `users`.
- Cria conta do estabelecimento em `accounts`.
- Vincula a conta ao `establishmentId`.
- Seleciona o estabelecimento criado.
- Redireciona para `#/mvp/establishment?est=:novoId`.

Importante: esse cadastro nao cria ponto automaticamente. O ponto deve ser criado dentro da pasta do estabelecimento.

## Tela GoodWe: Pasta do Estabelecimento

Rota: `#/mvp/establishment?est=:id`

Objetivo: ser o centro administrativo de um cliente.

Topo:

- Imagem do estabelecimento.
- Nome.
- Dados principais.
- Quantidade de pontos.
- Quantidade de carregadores.
- Status.
- Conta vinculada.

Abas internas:

- Resumo.
- Pontos.
- Contas de acesso.
- Operacao.
- Historico administrativo.

### Aba Pontos

Mostra os pontos do estabelecimento como cards visuais.

Cada card mostra:

- Imagem do ponto.
- Nome do ponto.
- Cidade/estado.
- Endereco.
- Total de carregadores.
- Disponiveis.
- Em uso.
- Offline.
- Energia.
- Health score.
- Sessoes.

Botao:

- `Abrir ponto`.

Efeito:

- Abre `#/mvp/location?est=:establishmentId&loc=:locationId`.

### Botao Cadastrar novo ponto

Abre `#/mvp/new-location?est=:establishmentId`.

### Aba Contas de acesso

Mostra tabela de gestores:

- Nome.
- Email.
- Status.
- Perfil.
- Ultimo acesso.

Possui area `Criar conta de gestor`.

Campos:

- Nome.
- Email.
- Senha temporaria.
- Cargo.
- Telefone.
- Status.

Botao:

- `Criar conta`.

Efeito:

- Dispara `CREATE_ESTABLISHMENT_ACCOUNT`.
- Cria usuario.
- Cria conta.
- Vincula a conta ao mesmo estabelecimento.
- Garante que a conta veja apenas aquele cliente.

### Area Administrar contas

Para cada conta aparecem botoes:

- `Desativar` ou `Reativar`.
- `Redefinir senha`.

`Desativar`:

- Dispara `UPDATE_ACCOUNT_STATUS` com status `Inativo`.
- A conta fica bloqueada para login.

`Reativar`:

- Dispara `UPDATE_ACCOUNT_STATUS` com status `Ativo`.
- A conta volta a poder acessar.

`Redefinir senha`:

- Dispara `RESET_ACCOUNT_PASSWORD`.
- Gera senha temporaria no formato `GoodWe@####`.
- Mostra a senha em mensagem de alerta.

### Aba Operacao

Mostra indicadores do estabelecimento:

- Disponiveis.
- Em uso.
- Sessoes ativas.
- Receita.

### Aba Historico administrativo

Mostra transferencias e alteracoes estruturais:

- Carregador.
- Origem.
- Destino.
- Responsavel.
- Data.

Esse historico vem de `chargerMovements`.

## Tela GoodWe: Cadastrar Novo Ponto

Rota: `#/mvp/new-location?est=:id`

Objetivo: cadastrar um ponto fisico de recarga dentro de um estabelecimento.

O formulario ja vem vinculado ao estabelecimento selecionado.

### 1. Identificacao

Campos:

- Nome do ponto.
- Estabelecimento.
- Descricao.

O campo Estabelecimento e exibido desabilitado para mostrar o vinculo.

### 2. Localizacao

Campos:

- Endereco.
- Numero.
- Complemento.
- CEP.
- Cidade.
- Estado.

O sistema tenta geocodificar o endereco. Se a API do Google Maps estiver configurada, usa geocodificacao real. Se nao estiver, usa a base local de coordenadas conhecidas.

### 3. Imagens do ponto

Campos:

- Imagem de capa.
- Galeria: fachada.
- Galeria: carregadores.

Essas imagens sao reaproveitadas nos cards, detalhes, visao do estabelecimento, motorista e Quick.

### 4. Operacao

Campos:

- Horario de funcionamento.
- Status.
- Observacoes.

### Botao Cancelar

Volta para a pasta do estabelecimento.

### Botao Salvar ponto

Dispara `CREATE_LOCATION`.

Validacoes:

- Exige estabelecimento existente.
- Exige nome, endereco, cidade, estado e CEP.
- Apenas GoodWe pode executar.

Consequencias:

- Cria registro em `locations`.
- Cria energia independente em `energyByLocation`.
- Seleciona o estabelecimento.
- Seleciona o ponto.
- Seleciona o ponto no mapa.
- Redireciona para `#/mvp/location?est=:establishmentId&loc=:locationId`.

## Tela GoodWe: Pontos de Recarga Global

Rota: `#/mvp/locations`

Objetivo: visualizar todos os pontos fisicos da rede GoodWe.

Conteudo:

- Filtros.
- Modo mapa/resumo visual.
- Cards de pontos.

Filtros:

- Estabelecimento.
- Status.

### Botao Filtrar

Dispara `network-location-filters`.

Efeito:

- Atualiza `networkEstablishmentFilter`.
- Atualiza `networkLocationStatusFilter`.
- Refaz a lista de pontos exibidos.

### Botao Abrir ponto

Em cada card, abre o detalhe do ponto.

## Tela GoodWe: Detalhes do Ponto

Rota: `#/mvp/location?est=:id&loc=:id`

Objetivo: mostrar a ficha completa da estacao fisica.

Topo:

- Imagem grande do ponto.
- Nome do ponto.
- Estabelecimento.
- Endereco.
- Cidade/estado.
- Total de carregadores.
- Sessoes ativas.
- Estado energetico.
- Health score.

Navegacao interna:

- `Resumo`.
- `Carregadores`.
- `Operacao`.
- `Energia`.
- `Historico`.

### Resumo do ponto

Mostra:

- Carregadores instalados.
- Disponiveis.
- Em uso.
- Offline.
- Sessoes hoje.
- Energia entregue.
- Fila.
- Receita.

### Carregadores instalados

Mostra cards visuais dos equipamentos.

Cada card mostra:

- Imagem do equipamento.
- ID interno.
- Status.
- Modelo.
- Potencia.
- Sessao atual ou ausencia de sessao.
- Health score.
- Energia entregue hoje.

Botao:

- `Ver equipamento`.

Efeito:

- Abre `#/mvp/charger?est=:establishmentId&loc=:locationId&charger=:chargerId`.

### Botao Adicionar carregador

Leva para a area `Cadastro de carregador` na propria pagina.

### Cadastro de carregador

Formulario dividido em:

Identificacao:

- Nome do equipamento.
- ID interno.
- Numero de serie.
- Modelo.

Caracteristicas tecnicas:

- Potencia nominal.
- Numero de portas.
- Tipo de conexao.
- Firmware.
- Status.
- Data de instalacao.

Vinculo e imagem:

- Estabelecimento exibido automaticamente.
- Ponto exibido automaticamente.
- Imagem do modelo.
- Dados tecnicos.

### Botao Cadastrar carregador

Dispara `CREATE_CHARGER`.

Validacoes:

- Apenas GoodWe pode executar.
- Exige local existente.
- O `establishmentId` do carregador precisa ser igual ao estabelecimento do ponto.
- Exige identificacao, serial, modelo e potencia.

Consequencias:

- Cria registro em `chargers`.
- Vincula ao ponto e ao estabelecimento.
- Seleciona carregador.
- Seleciona ponto.
- Seleciona ponto no mapa.
- Redireciona de volta para a pagina do ponto.

### Operacao

Mostra:

- Sessoes em andamento.
- Usuarios em fila.
- Horario de funcionamento.
- Tarifa do estabelecimento.
- Receita movimentada no ponto.

### Energia

Mostra a energia independente daquele ponto:

- Demanda.
- Limite contratado.
- Solar.
- Bateria.
- Carga dos carregadores.
- Margem.

### Historico

Mostra transferencias do ponto:

- Carregador.
- Origem.
- Destino.
- Responsavel.
- Data.

## Tela GoodWe: Detalhes do Carregador

Rota: `#/mvp/charger?est=:id&loc=:id&charger=:id`

Objetivo: mostrar a ficha individual do equipamento.

Topo:

- Imagem do carregador.
- ID interno.
- Modelo.
- Ponto.
- Estabelecimento.
- Status.
- Potencia nominal.
- Health score.

### Resumo

Mostra:

- Potencia atual.
- Energia entregue hoje.
- Utilizacao.

### Sessao atual

Mostra:

- Motorista.
- Duracao.
- Valor atual.

Se nao houver sessao, aparece `Sem sessao ativa`.

### Inteligencia

Mostra diagnostico simples:

- Se o health score estiver baixo, indica anomalia e risco operacional alto.
- Se estiver normal, indica comportamento dentro do padrao esperado.

### Historico de sessoes

Tabela:

- Sessao.
- Motorista.
- Inicio.
- Energia.
- Valor.
- Status.

### Transferir carregador

Disponivel apenas para GoodWe.

Campos:

- Ponto de destino.
- Motivo.
- Responsavel.

Botao:

- `Confirmar transferencia`.

Efeito:

- Dispara `TRANSFER_CHARGER`.
- Bloqueia transferencia se o carregador estiver em uso.
- Atualiza `locationId` e `establishmentId` do carregador.
- Registra origem, destino, data, motivo e responsavel em `chargerMovements`.
- Redireciona para o ponto de destino.

## Tela GoodWe: Carregadores Globais

Rota: `#/mvp/chargers`

Objetivo: visualizar carregadores de toda a rede.

Conteudo:

- Seletor de estabelecimento.
- Lista/tabela de carregadores.
- Atalho para detalhes.
- Cadastro rapido por estabelecimento e ponto.

### Botao Selecionar estabelecimento

Dispara `select-charger-establishment`.

Efeito:

- Seleciona o estabelecimento.
- Seleciona automaticamente o primeiro ponto desse estabelecimento.
- Atualiza a lista de pontos e carregadores relacionados.

### Botao Selecionar

Nos cards/listas compactas, seleciona um carregador no estado da UI.

### Botao Cadastrar carregador

Dispara `CREATE_CHARGER` pelo formulario global.

Efeito:

- Cria carregador no ponto escolhido.
- Redireciona para a pagina do ponto.

Observacao: a experiencia principal recomendada continua sendo cadastrar carregador dentro da pagina do ponto, porque o vinculo fisico fica mais claro.

## Tela GoodWe e Estabelecimento: Sessoes

Rota: `#/mvp/sessions`

Objetivo: acompanhar utilizacao comercial.

Conteudo:

- Indicadores de sessoes.
- Filtros.
- Tabela/lista de sessoes.
- Status de pagamento.
- Motorista.
- Carregador.
- Valor.
- Energia.

### Botao Abrir sessao

Seleciona a sessao no estado da UI.

### Filtros de sessao

Atualizam `selectedSessionFilter` para filtrar o conjunto exibido.

## Tela GoodWe e Estabelecimento: Demanda e Energia

Rota: `#/mvp/energy`

Objetivo: mostrar a condicao energetica por ponto e o consolidado do estabelecimento.

Conteudo:

- Demanda.
- Limite contratado.
- Carga dos carregadores.
- Solar.
- Bateria.
- Margem disponivel.
- Estado: Favoravel, Alerta ou Critico.
- Cards por ponto.

Cada ponto possui sua propria energia. Isso permite que um ponto esteja favoravel enquanto outro esta critico.

### Botao Abrir ponto

Abre o detalhe do ponto daquele card energetico.

## Tela GoodWe e Estabelecimento: Tarifacao e Pagamentos

Rota: `#/mvp/pricing`

Objetivo: mostrar regra comercial, preco por kWh, sessoes pagas e movimentacao.

Conteudo:

- Tarifa base do estabelecimento.
- Pagamentos.
- Receita movimentada.
- Participacao GoodWe.
- Ledger financeiro.
- Sessoes pendentes/liquidadas.

O pagamento nasce quando a sessao inicia e e capturado quando a sessao encerra.

## Tela GoodWe e Estabelecimento: Inteligencia Artificial

Rota: `#/mvp/ai`

Objetivo: analisar a rede usando a mesma hierarquia de dados.

Conteudo:

- Agente visual GoodWe AI.
- Topicos internos.
- Campo de pergunta.
- Cards de prioridades.
- Health score por ponto.
- Previsao de demanda.
- Risco de saturacao.
- Anomalias.

### Botoes do agente

- Expandir agente: visual.
- Fechar agente: fecha o drawer quando aberto.
- Menu do agente: visual.
- Nova pergunta: visual.
- Topicos como `Wi-Fi offline`, `LEDs indicadores`, `Geracao anormal`.
- `Usina/Dispositivos`.
- Botao de envio `↑`.

### Botao de topico

Dispara `select-ai-topic`.

Efeito:

- Atualiza `selectedAiTopic`.
- Troca o contexto da resposta/analise.

### Campo de pergunta

Formulario `assistant-question`.

Efeito:

- Salva a pergunta em `aiChatQuestion`.
- Marca topico como `custom`.
- Exibe mensagem de que a resposta foi gerada a partir dos dados internos.

### Botao Investigar

Nos cards de inteligencia, abre a pagina do ponto relacionado.

## Tela GoodWe e Estabelecimento: Relatorios

Rota: `#/mvp/reports`

Objetivo: concentrar historico e leitura gerencial.

Conteudo:

- Periodo.
- Cards de relatorio.
- Indicadores de operacao.
- Indicadores financeiros.
- Indicadores energeticos.

### Toggle Assinatura de relatorios

Botao visual `Assinatura de relatorios`.

### Botao Meus relatorios

Botao visual para area de relatorios.

### Botao Aplicar periodo

Dispara `mvp-report-filter`.

Efeito:

- Atualiza `reportPeriod`.
- Refaz a leitura dos cards conforme o periodo selecionado.

## Tela GoodWe: Configuracoes

Rota: `#/mvp/settings`

Objetivo: informar parametros gerais e integracoes.

Conteudo:

- Google Maps: chave carregada por variavel local e nao exposta no repositorio.
- Persistencia: dados compartilhados entre perfis no armazenamento local.
- Perfis: total de contas e escopos.

## Menu Estabelecimento

O estabelecimento usa a mesma interface visual, mas com menu reduzido:

- `#/mvp/overview`: Visao Geral.
- `#/mvp/locations`: Meus Pontos.
- `#/mvp/chargers`: Carregadores.
- `#/mvp/sessions`: Sessoes.
- `#/mvp/energy`: Demanda e Energia.
- `#/mvp/pricing`: Tarifacao e Pagamentos.
- `#/mvp/ai`: Inteligencia Artificial.
- `#/mvp/reports`: Relatorios.

Ele nao tem:

- Cadastro de estabelecimento.
- Cadastro de ponto.
- Cadastro de carregador.
- Transferencia de carregador.
- Simulador.
- Configuracoes GoodWe.

Se tentar acessar ponto de outro estabelecimento por URL, o roteador bloqueia e retorna para a home permitida.

## Tela Estabelecimento: Visao Geral

Rota: `#/mvp/overview`

Objetivo: monitorar a operacao do proprio estabelecimento.

Conteudo:

- Quantidade de pontos.
- Quantidade de carregadores.
- Disponiveis.
- Em uso.
- Offline.
- Sessoes acontecendo.
- Receita.
- Energia.
- Fila.
- Status energetico.
- Principal alerta.
- Cards dos pontos do estabelecimento.

### Botao Abrir monitoramento

Abre `#/mvp/location?est=:id&loc=:id`.

Efeito:

- Leva para a pagina do ponto em modo somente monitoramento.

## Tela Estabelecimento: Meus Pontos

Rota: `#/mvp/locations`

Objetivo: listar apenas os pontos vinculados ao estabelecimento logado.

Conteudo:

- Cards com imagem do ponto.
- Nome.
- Endereco.
- Cidade/estado.
- Total de carregadores.
- Disponiveis.
- Em uso.
- Offline.
- Energia.
- Health score.
- Sessoes.

### Botao Abrir monitoramento

Abre a pagina do ponto.

Nao existe botao para cadastrar ponto.

## Tela Estabelecimento: Ponto em Monitoramento

Rota: `#/mvp/location?est=:id&loc=:id`

Objetivo: ver a mesma ficha do ponto, mas sem comandos estruturais.

Mostra:

- Imagem.
- Endereco.
- Resumo.
- Carregadores.
- Sessoes.
- Fila.
- Energia.
- Historico.
- Financeiro relacionado.
- Inteligencia.

Nao mostra:

- `Adicionar carregador`.
- `Cadastro de carregador`.
- `Transferir carregador`.
- Edicao administrativa.

### Botao Ver equipamento

Abre o detalhe do carregador em modo monitoramento.

## Tela Estabelecimento: Detalhes do Carregador

Rota: `#/mvp/charger?est=:id&loc=:id&charger=:id`

Objetivo: monitorar um equipamento proprio.

Mostra:

- Imagem do equipamento.
- Modelo.
- Status.
- Ponto.
- Potencia.
- Health score.
- Resumo.
- Sessao atual.
- Inteligencia.
- Historico de sessoes.

Nao mostra:

- Transferencia de carregador.

## Fluxo Motorista

Rotas:

- `#/drive/home`
- `#/drive/payment`
- `#/drive/current`
- `#/drive/history`

Visual:

- Topbar `ChargeGrid Drive`.
- Botao `Sair`.
- Navegacao inferior.
- Bolinha do assistente.

## Tela Motorista: Inicio

Rota: `#/drive/home`

Objetivo: encontrar pontos de recarga e escolher um carregador.

Conteudo:

- Saudacao com nome do motorista.
- Lista de pontos ativos.
- Imagem do ponto.
- Nome.
- Estabelecimento.
- Endereco.
- Carregadores disponiveis.
- Ocupados/offline.
- Tarifa.
- Distancia.
- Opcoes de carregadores.

### Opcao de carregador

Cada item mostra:

- ID interno.
- Modelo.
- Potencia.
- Disponibilidade ou tempo estimado.

Ao clicar:

- Vai para `#/drive/payment?charger=:chargerId`.

## Tela Motorista: Pagamento

Rota: `#/drive/payment?charger=:id`

Objetivo: validar pagamento antes de iniciar sessao.

Conteudo:

- Imagem do ponto.
- Ponto.
- Carregador.
- Status.
- Potencia.
- Tarifa.
- Status da validacao.
- Seletor de limite financeiro.
- Seletor de forma de pagamento.

Limites:

- R$ 30.
- R$ 50.
- R$ 80.
- R$ 100.

Pagamentos:

- Cartao.
- Pix.

### Botao Validar pagamento

Dispara `driver-validate-payment`.

Efeito:

- Le o status simulado de pagamento.
- Salva `driverPaymentState`.
- Se aprovado, libera o botao `Iniciar recarga`.
- Se recusado, bloqueia inicio de sessao.

### Botao Iniciar recarga

Aparece apenas quando o pagamento esta aprovado.

Dispara `START_SESSION`.

Validacoes:

- Carregador precisa existir.
- Status precisa ser `available` ou `reserved`.
- Pagamento precisa estar aprovado.
- Energia do ponto nao pode estar critica.

Consequencias:

- Cria sessao ativa em `sessions`.
- Cria pagamento em `payments`.
- Muda carregador para `charging`.
- Liga sessao ao carregador.
- Atualiza potencia atual.
- Aumenta demanda do ponto.
- Recalcula energia do ponto.
- Recalcula energia do estabelecimento.
- Redireciona para `#/drive/current`.

Se a energia estiver critica, o motorista entra em fila e a sessao nao inicia.

## Tela Motorista: Recarga Atual

Rota: `#/drive/current`

Objetivo: acompanhar a sessao ativa.

Se nao houver recarga ativa:

- Mostra `Sem recarga ativa`.
- Botao `Ir para pagamento`.

Se houver recarga ativa, mostra:

- Tempo decorrido.
- Energia entregue.
- Potencia atual.
- Tarifa aplicada.
- Valor acumulado.
- Status.
- Carregador.
- Estabelecimento.
- Saldo restante.

### Botao Encerrar recarga

Dispara `END_SESSION`.

Consequencias:

- Finaliza a sessao.
- Consolida valor final.
- Captura pagamento.
- Muda carregador para `available`.
- Remove sessao ativa do carregador.
- Reduz carga energetica do ponto.
- Recalcula energia.
- Registra no financeiro.
- Libera proximo item da fila, se existir.

## Tela Motorista: Historico

Rota: `#/drive/history`

Objetivo: mostrar finalizacoes e comprovantes.

Tabela:

- Data.
- Carregador.
- Energia.
- Duracao.
- Valor final.
- Pagamento.
- Comprovante.

### Botao Comprovante

Botao visual de comprovante na demonstracao.

## Fluxo Quick por QR Code

Rotas:

- `#/quick/charger/:chargerId`
- `#/quick/payment/:chargerId`
- `#/quick/session/:sessionId`

Objetivo: permitir recarga de oportunidade sem aplicativo e sem login.

## Tela Quick: Carregador

Rota: `#/quick/charger/:chargerId`

Conteudo:

- Nome do ponto.
- Estabelecimento.
- Endereco.
- Imagem do ponto.
- Carregador.
- Status.
- Potencia.
- Tarifa.
- Fila do ponto.

### Botao Continuar para pagamento

Abre `#/quick/payment/:chargerId`.

## Tela Quick: Pagamento

Rota: `#/quick/payment/:chargerId`

Conteudo:

- Imagem do ponto.
- Ponto.
- Carregador.
- Status.
- Potencia.
- Tarifa.
- Status validacao.
- Limite de gasto.
- Pagamento.

### Botao Validar pagamento

Dispara `quick-validate-payment`.

Efeito:

- Salva `quickPaymentState`.
- Se aprovado, exibe `Iniciar recarga`.
- Se recusado, bloqueia inicio.

### Botao Iniciar recarga

Dispara `START_SESSION` com:

- `driverId`: `guest-qr`.
- `driverName`: `Visitante QR`.
- `source`: `quick`.

Consequencias:

- Cria sessao ativa compartilhada.
- Cria pagamento.
- Atualiza carregador.
- Atualiza energia.
- Redireciona para `#/quick/session/:sessionId`.

## Tela Quick: Acompanhamento

Rota: `#/quick/session/:sessionId`

Se a sessao esta ativa, mostra:

- Recarga em andamento.
- Carregador.
- Estabelecimento.
- Tempo.
- Energia.
- Tarifa.
- Valor.
- Pagamento.

### Botao Finalizar recarga

Dispara `END_SESSION`.

Efeito:

- Finaliza sessao.
- Captura pagamento.
- Libera carregador.
- Atualiza dados para GoodWe, estabelecimento e motorista.

Se a sessao ja estiver finalizada, mostra:

- `Recarga finalizada`.
- Botao `Comprovante simples`.
- Link `Criar conta apos a recarga`.

## Tela Simulador Administrativo

Rota: `#/admin/simulator`

Acesso: apenas GoodWe.

Objetivo: controlar a demonstracao alterando a mesma fonte de dados usada pelos perfis.

Conteudo:

- Seletor de estabelecimento.
- Seletor de ponto.
- Controles para iniciar sessao.
- Controles para status de carregador.
- Controles energeticos.
- Controles de fila e pagamento.
- Tabela de sessoes ativas.
- Tabela de fila atual.

### Botao Aplicar escopo

Dispara `simulator-scope`.

Efeito:

- Atualiza `simulatorEstablishmentId`.
- Atualiza `simulatorLocationId`.
- Todos os controles passam a atuar naquele ponto.

### Formulario Iniciar sessao

Campos:

- Carregador.
- Driver.
- Veiculo.
- Limite.
- Pagamento.

Botao:

- `Iniciar`.

Efeito:

- Dispara `START_SESSION`.
- Cria uma sessao simulada naquele carregador.
- Altera a visao da GoodWe, do estabelecimento e do motorista quando aplicavel.

### Formulario Status do carregador

Campos:

- Carregador.
- Status.
- Potencia atual.

Botao:

- `Aplicar`.

Efeito:

- Dispara `SET_CHARGER_STATUS`.
- Atualiza status do equipamento.
- Pode colocar como disponivel, carregando, reservado, limitado ou offline.

### Formulario Ajuste energetico

Campos:

- Demanda base.
- Geracao solar.
- SOC bateria.

Botao:

- `Atualizar energia`.

Efeito:

- Dispara `UPDATE_ENERGY`.
- Atualiza energia do ponto.
- Recalcula estado energetico.
- Sincroniza consolidado do estabelecimento.

### Formulario Fila e pagamento

Campos:

- Nome motorista.
- Veiculo.
- Preferencia de carregador.

Botao:

- `Adicionar fila`.

Efeito:

- Dispara `JOIN_QUEUE`.
- Cria item de fila no ponto selecionado.

### Botao Pagamentos: Aprovado

Dispara `SET_SIMULATION_PAYMENT` com status `Aprovado`.

Efeito:

- As proximas validacoes de pagamento no Drive ou Quick serao aprovadas.

### Botao Pagamentos: Recusado

Dispara `SET_SIMULATION_PAYMENT` com status `Recusado`.

Efeito:

- As proximas validacoes de pagamento serao recusadas.
- Sessoes nao serao iniciadas.

### Botao Gerar pico

Dispara `SIMULATE_PEAK`.

Efeito:

- Aumenta demanda base do ponto.
- Recalcula margem.
- Pode levar o ponto para alerta.

### Botao Gerar critico

Dispara `SIMULATE_CRITICAL`.

Efeito:

- Reduz bateria.
- Aumenta demanda perto do limite contratado.
- Coloca o ponto em estado critico.
- Novas sessoes podem ir para fila.

### Botao Favoravel

Dispara `SIMULATE_FAVORABLE`.

Efeito:

- Reduz demanda base.
- Aumenta solar.
- Aumenta bateria.
- Recalcula o estado para favoravel quando possivel.
- Tenta liberar fila.

### Tabela Sessoes ativas

Colunas:

- Sessao.
- Motorista.
- Carregador.
- Valor atual.
- Pagamento.
- Acao.

Botao:

- `Encerrar`.

Efeito:

- Dispara `END_SESSION`.
- Finaliza a sessao selecionada.

### Tabela Fila atual

Colunas:

- ID.
- Usuario.
- Carregador provavel.
- Status.

## Assistente de IA GoodWe

Acionado pela bolinha no canto inferior direito.

Quando aberto para GoodWe ou Estabelecimento, aparece como painel lateral ocupando parte da tela, sem cobrir a tela inteira.

Conteudo:

- Titulo `Agente de IA GoodWe`.
- Avatar/bolinha visual.
- Mensagem de boas-vindas.
- Topicos internos.
- Entrada de pergunta.
- Botao de envio.

Botoes:

- `Fechar agente`: fecha o drawer.
- `Expandir agente`: visual.
- `Menu do agente`: visual.
- `Nova pergunta`: visual.
- Topicos: selecionam contexto.
- `Usina/Dispositivos`: seleciona o contexto de usina/dispositivos.
- `↑`: envia a pergunta.

O agente consulta o mesmo contexto hierarquico:

- GoodWe analisa rede inteira.
- Estabelecimento analisa apenas seus pontos.
- Ponto analisa energia, fila, sessoes e carregadores.
- Carregador analisa status, utilizacao, sessoes e health score.

## Regras de permissao

### GoodWe pode

- Visualizar toda a rede.
- Criar estabelecimento.
- Criar conta de estabelecimento.
- Criar ponto.
- Criar carregador.
- Transferir carregador.
- Visualizar sessoes.
- Visualizar energia.
- Visualizar financeiro.
- Visualizar inteligencia.
- Visualizar relatorios.
- Usar simulador.
- Ver configuracoes.

### Estabelecimento pode

- Ver sua propria visao geral.
- Ver seus pontos.
- Ver seus carregadores.
- Ver suas sessoes.
- Ver sua energia.
- Ver seu financeiro.
- Ver sua inteligencia.
- Ver seus relatorios.

### Estabelecimento nao pode

- Criar estabelecimento.
- Criar ponto.
- Criar carregador.
- Transferir carregador.
- Acessar outro estabelecimento por URL.
- Acessar simulador.
- Acessar configuracoes GoodWe.

### Motorista pode

- Ver pontos ativos.
- Escolher carregador.
- Validar pagamento.
- Iniciar recarga.
- Acompanhar recarga.
- Encerrar recarga.
- Consultar historico.

### Visitante Quick pode

- Abrir carregador por QR.
- Ver ponto e tarifa.
- Validar pagamento.
- Iniciar recarga.
- Acompanhar sessao.
- Finalizar sessao.
- Criar conta depois, como acao visual futura.

## Fluxo completo de demonstracao

1. Entrar como GoodWe.
2. Abrir `Estabelecimentos`.
3. Clicar em `Cadastrar novo estabelecimento`.
4. Preencher Shopping FIAP e criar conta `estabelecimento@teste.com`.
5. Clicar em `Criar estabelecimento`.
6. O sistema abre a pasta do Shopping FIAP.
7. Clicar em `Cadastrar novo ponto`.
8. Criar `Shopping FIAP Aclimacao`, com endereco e imagem.
9. O ponto aparece na pasta, na lista global e no mapa.
10. Abrir o ponto.
11. Clicar em `Adicionar carregador`.
12. Cadastrar cinco carregadores.
13. Cada carregador aparece em card visual dentro do ponto.
14. Criar outro ponto, por exemplo `Shopping FIAP Paulista`.
15. Cadastrar dois carregadores.
16. Voltar para a visao geral.
17. O mapa passa a mostrar os pontos fisicos, nao cada carregador.
18. Sair.
19. Entrar como `estabelecimento@teste.com`.
20. O sistema mostra apenas os pontos do Shopping FIAP.
21. Abrir Aclimacao.
22. Ver os cinco carregadores sem botoes administrativos.
23. Sair.
24. Entrar como `usuario@teste.com`.
25. Abrir Inicio do motorista.
26. Escolher um ponto.
27. Escolher um carregador disponivel.
28. Validar pagamento.
29. Clicar em `Iniciar recarga`.
30. Acompanhar a recarga atual.
31. Voltar para a conta do estabelecimento.
32. O carregador aparece em uso.
33. A sessao aparece ativa.
34. A demanda do ponto aumenta.
35. Voltar para a GoodWe.
36. A rede tambem mostra a sessao e os indicadores atualizados.
37. A inteligencia passa a considerar ocupacao, energia, fila, health score e receita.

## Consequencias conectadas

- Criar estabelecimento gera cliente e conta.
- Criar ponto gera local fisico, energia propria e marcador no mapa.
- Criar carregador gera equipamento dentro do ponto.
- Transferir carregador muda ponto, estabelecimento se necessario e historico.
- Iniciar sessao muda carregador para em uso.
- Iniciar sessao aumenta demanda do ponto.
- Finalizar sessao libera carregador.
- Finalizar sessao captura pagamento.
- Finalizar sessao atualiza financeiro.
- Estado critico bloqueia nova sessao e pode gerar fila.
- Estado favoravel tenta liberar fila.
- Imagem do ponto aparece em GoodWe, estabelecimento, motorista e Quick.
- Conta de estabelecimento sempre consulta dados criados pela GoodWe.

## Estado atual da proposta

O ChargeGrid agora funciona como uma plataforma unica e conectada:

- A GoodWe administra a rede.
- O estabelecimento monitora a infraestrutura recebida.
- O ponto representa o local fisico.
- O carregador pertence ao ponto.
- O motorista usa o carregador.
- A sessao gera energia, valor e pagamento.
- A energia reage por ponto.
- Os dados alimentam dashboards, relatorios e inteligencia.

Essa organizacao evita telas desconectadas. Cada cadastro ou acao operacional gera efeito no restante do sistema.
