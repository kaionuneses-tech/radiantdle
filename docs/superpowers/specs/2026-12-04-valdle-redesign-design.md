# Valdle: Hush, revelação no fim e Mayhem com dois modos

Data: 2026-12-04

## Intenção

O Valdle (jogo diário de adivinhação de agentes de VALORANT + modo Champions Mayhem) está funcional, mas o dono acha que ele está "sem cor/vida". A referência é o Loldle: muitas animações pequenas, que respondem a cada ação. Ao mesmo tempo, o Mayhem precisa de um modo difícil para quem conhece o cenário e de um modo fácil mais informativo (com KDA real).

Sucesso = jogar dá a sensação de um jogo, com cada clique respondendo com movimento, e o Mayhem parece uma transmissão de campeonato, não uma tabela.

## Objetivos

1. **Hush** na lista de agentes: Feminino, Duelista, Radiante*, China, Ásia, 2026.
   *Espécie é suposição (telecinese); as fontes não confirmam.
2. **Revelação no fim (Clássico):** ao acertar, a tela de vitória só aparece depois que o último quadradinho da linha terminou de virar. O campo de busca fica bloqueado assim que o chute certo é feito (não dá para chutar de novo durante a animação). Ao recarregar a página com o jogo do dia já resolvido, mostra direto, sem esperar.
3. **Mayhem com dois modos**, escolhidos numa tela de entrada antes da 1ª rodada:
   - **Fácil:** como hoje (nome do time, evento, ano, 🏆 se foi campeão, agente, rating) **+ KDA real** de cada jogador naquele evento (K/D/A do vlr.gg).
   - **Difícil:** a carta do time mostra **só o nome do time, o ano e os nomes dos jogadores**. Some: nome do evento, 🏆, agentes/ícones, função, rating e KDA. O slot em que o jogador cai só é revelado depois do clique. A escalação durante as partidas também esconde rating/KDA.
   - O modo escolhido fica salvo (localStorage) como padrão da próxima vez, e há um jeito de trocar ao reiniciar.
4. **Escolha de time em cartas** (referência: imagem 6 do Loldle): carta com moldura, logo do time (vlr.gg) ou a TAG estilizada se a logo falhar, ano em destaque, jogadores com ícone da função (no fácil). Entrada das 3 cartas em sequência ao girar.
5. **Botão "Sortear de novo" redesenhado:** ícone de girar, rótulo "Sortear de novo", contador de sorteios restantes abaixo do botão (bolinhas ou "3 restantes"), estado esgotado claro.
6. **Escolha de jogador mais bonita:** linha de jogador como cartão com nome grande, agente e função (fácil), rating e KDA; ao escolher, o jogador "voa"/encaixa no slot correspondente com animação de encaixe.
7. **Partida mapa a mapa** (referência: imagens 3 e 4):
   - Cabeçalho "MD3"/"MD5" com placar grande (0–0) que vira a cada mapa.
   - Faixa de mapas M1…M3 (ou M5): o mapa atual pulsa, os jogados mostram placar e cor de vitória/derrota.
   - Para cada mapa, 2–3 frases de narração aparecem uma a uma (verde = jogada do seu time, vermelho = do adversário), usando nomes reais dos jogadores das duas escalações e o nome do mapa (da API de mapas já usada). O resultado de cada mapa continua vindo do cálculo atual (`playMatch`); as frases só narram o que o resultado já decidiu.
   - Botão para pular a animação.
   - Ao fim da série: tela "Série vencida!" / "Eliminado" com brilho radial e placar, antes do botão "Próxima fase".
8. **Mais vida no geral:** animações pequenas que respondem a ações, como chute entrando, hover/foco nas cartas, slot sendo preenchido, contador de tentativas, vitória com o retrato do agente entrando. Um único momento orquestrado no carregamento (logo + abas).

## Não-objetivos

- Não migrar para framework/build. Não separar em vários arquivos.
- Não mudar a regra de vitória do Mayhem (logística atual, faixas de força por fase).
- Não adicionar jogadores de Hush ao `data.js` (os dados vêm de eventos passados).
- Não adicionar modos novos ao Clássico (ex.: habilidade, citação).

## Anti-objetivos

- Animação que atrapalha jogar: nada que bloqueie um chute por mais de ~2 s; tudo pulável/curto; `prefers-reduced-motion` desliga movimento.
- Modo difícil que vaze informação (ex.: ícone de agente, cor de função, tooltip, `alt` de imagem).
- KDA inventado. Se o vlr.gg não tiver o dado de um jogador, mostrar "—", nunca um número estimado.

## Restrições

- Continua um `index.html` + `data.js` estáticos, abrindo direto no navegador, sem servidor.
- Imagens continuam vindo de valorant-api.com (agentes, mapas) e, novo, logos do vlr.gg (owlcdn). Tudo precisa degradar bem se a imagem não carregar.
- `data.js` mantém o formato de linha atual com campos a mais no fim: `TAG jogador agente rating K D A` (KDA total do jogador no evento). O parser aceita linhas sem KDA.
- Logos: um mapa `TEAM_LOGOS` (TAG → URL) em `data.js`.
- Mobile até 360 px, foco de teclado visível, leitor de tela não recebe informação escondida no modo difícil.

## Abordagens consideradas

1. **HTML + JS puro, tudo no `index.html` (escolhida).** Mantém o site como está, sem build; animações em CSS + um pouco de JS para a sequência da partida. Custo: arquivo cresce para ~700 linhas.
2. Separar em `style.css`/`classic.js`/`mayhem.js`. Mais organizado, mas mistura reestruturação com mudança visual. Rejeitada pelo dono.
3. React/Vite. Peso de build/Node desproporcional ao site. Descartada.

## Direção visual (frontend-design)

O tema é a interface do próprio VALORANT: tela de seleção de agentes, HUD de round, transmissão de campeonato. A paleta e as fontes atuais (Anton + Barlow, vermelho #ff4655, teal #17d3c4, fundo #0f1923) já são a marca do jogo e ficam.

- **Cor:** `--bg #0f1923`, `--red #ff4655` (ação/adversário), `--teal #17d3c4` (seu time/seleção), `--ok #1f9e5e`, `--part #d4892a`, `--gold #f2c94c` (só para título/campeão). Nada de novos acentos.
- **Tipo:** Anton para placares, títulos e nomes de times (o placar grande da partida é o elemento tipográfico principal); Barlow para o resto. Texto em sentence case nos rótulos novos; caixa alta só onde a interface do jogo usa (títulos, placar).
- **Onde gastar a ousadia:** na **partida mapa a mapa**, que vira a "transmissão". O resto fica contido: cartas com cantos cortados (o `clip-path` já usado), sem sombras genéricas, sem gradientes decorativos.
- **Movimento:** responde a ações (virar, encaixar, sortear, pontuar). Um único momento no carregamento. Respeita `prefers-reduced-motion`.

Esboço da partida:

```
┌──────────────────────────────────────────────┐
│ Quartas · MD3                    1  –  0     │
│ [M1 Ascent 13–9 ✓] [M2 Bind ●] [M3 —]        │
│ ▌ aspas abre o bomb B sozinho               │  verde
│ ▌ NRG segura o retake no 11–11              │  vermelho
│ ▌ ...                                        │
│                         [Pular]              │
└──────────────────────────────────────────────┘
```

Esboço da carta de time (fácil / difícil):

```
┌ ◤ LOGO  LOUD          🏆 ┐   ┌ ◤ LOGO  LOUD        ┐
│ Champions 2026            │   │ 2026                 │
│ ◆ lukxo  Chamber 1.22     │   │ lukxo                │
│ ◆ erde   Omen    1.21     │   │ erde                 │
└───────────────────────────┘   └──────────────────────┘
```

(No difícil a logo do time continua, pois identifica o time, não o evento.)

## KDA: coleta

Script único (fora do site, rodado uma vez) que, para cada evento de `EVENTS`, abre a página de estatísticas do evento no vlr.gg, pega K, D, A de cada jogador e acrescenta à linha correspondente do `data.js` (casando por TAG + nome do jogador). Relata quais linhas não casaram; essas ficam sem KDA ("—" no site). Também coleta a URL da logo de cada TAG para `TEAM_LOGOS`.

## Publicação

Ao terminar: criar repositório no GitHub (conta logada no `gh`), commitar `index.html`, `data.js` e os docs, e dar push. `graphify-out/` e `.claude/` ficam fora (`.gitignore`). Ativar GitHub Pages para o site abrir por link.

## Decisões do dono

- Hush com os dados acima; vitória só depois do último quadradinho.
- Mayhem: fácil = hoje + KDA real (opção A, vlr.gg); difícil = só ano (nome do time e jogadores visíveis).
- Abordagem 1 (HTML+JS puro num arquivo).
- Publicar no GitHub ao terminar: repositório **público**, nome **`radiantdle`** (escolha de quem escreveu, a pedido do dono de não usar "valdle"), GitHub Pages em `kaionuneses-tech.github.io/radiantdle`. O script de coleta do KDA vai junto em `tools/`.
- **Difícil, slot ocupado:** o clique é sempre liberado. Se a função do jogador e o Flex já estão cheios, a carta treme, aparece "Sem vaga de <função>" e o jogador escolhe outro do mesmo time (a rodada não é gasta). `spin()` continua oferecendo só times com pelo menos um jogador encaixável.

## Decisões de quem escreveu (revisar)

- **Difícil, telas depois da escolha:** o slot preenchido mostra só nome do jogador + TAG + ano; o cabeçalho do adversário mostra nome do time + ano; a tela "Pronto para o torneio" esconde rating/química; a tela final revela tudo (agentes, eventos, rating, KDA) como recompensa.
- **Tela de modo:** aparece antes de toda run nova, com o modo salvo já marcado.
- **Hush e a resposta do dia:** adicionar a Hush muda a resposta diária (`seed % AGENTS.length`). Aceito, porque o site ainda não está publicado.

## Deixado para quem constrói

- Texto exato das frases de narração (banco de modelos com nomes inseridos).
- Durações e curvas das animações, dentro dos anti-objetivos.
- Como o jogador "voa" até o slot (FLIP ou só pop no slot).
- Formato exato do contador de sorteios.
