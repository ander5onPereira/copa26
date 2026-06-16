import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { ES } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "ES"

export const Espanha: Country = {
  id: "spain",
  slug: "espanha",
  name: "Espanhola de Futebol",
  shortName: "Espanha",
  flag: "🇪🇸",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 67,
  wins: 34,
  goals: 108,
  history:
    "A Seleção Espanhola de Futebol, conhecida mundialmente como 'La Roja', é uma das equipes de maior destaque técnico e tático do cenário global. Controlada pela Real Federação Espanhola de Futebol (RFEF), a equipe revolucionou o esporte no início do século XXI com o estilo de jogo 'Tiki-Taka', caracterizado pela posse de bola obsessiva, passes curtos e movimentação constante. Essa filosofia levou o país ao período mais glorioso de sua história, conquistando de forma consecutiva as Eurocopas de 2008 e 2012 e a Copa do Mundo da FIFA de 2010 na África do Sul, com um gol histórico de Andrés Iniesta na prorrogação. Após um período de transição, a Espanha reencontrou sua melhor forma tática adotando um estilo mais vertical, dinâmico e veloz sob o comando técnico de Luis de la Fuente. Com a explosão de jovens talentos de nível internacional e a conquista da UEFA Nations League de 2023 seguida pelo título invicto da Eurocopa de 2024 na Alemanha, a seleção espanhola reafirmou sua soberania no continente europeu. Apresentando um dos modelos de jogo coletivo mais vistosos e eficientes do mundo, 'La Roja' chega consolidada como uma das principais potências favoritas ao título da Copa do Mundo de 2026.",
  theme: {
    primary: "#C60B1E",
    secondary: "#F1BF00",
    accent: "#002B7F",
  },
  coach: {
    name: "Luis de la Fuente",
    nationality: "Espanhola",
    since: 2023,
  },
  players: ES,
  timeline: [
    {
      year: 1913,
      event: "Fundação oficial da Real Federação Espanhola de Futebol (RFEF).",
    },
    {
      year: 1920,
      event:
        "Estreia internacional da seleção nos Jogos Olímpicos de Antuérpia, conquistando a medalha de prata.",
    },
    {
      year: 1934,
      event:
        "Primeira participação oficial em uma Copa do Mundo da FIFA, alcançando as quartas de final na Itália.",
    },
    {
      year: 1954,
      event:
        "Conquista da quarta colocação na Copa do Mundo realizada no Brasil, sua melhor marca por mais de meio século.",
    },
    {
      year: 1964,
      event:
        "Vence o seu primeiro grande título internacional ao conquistar a Eurocopa jogando em casa, derrotando a União Soviética.",
    },
    {
      year: 1982,
      event: "A Espanha sedia a Copa do Mundo da FIFA pela primeira vez em sua história.",
    },
    {
      year: 2008,
      event:
        "Conquista o bicampeonato da Eurocopa na Áustria e Suíça sob o comando de Luis Aragonés, iniciando a era de ouro do Tiki-Taka.",
    },
    {
      year: 2010,
      event:
        "Consagra-se Campeã do Mundo pela primeira vez na história na Copa do Mundo da África do Sul, batendo a Holanda na final.",
    },
    {
      year: 2012,
      event:
        "Alcança o tricampeonato da Eurocopa na Polônia e Ucrânia com uma goleada histórica por 4 a 0 sobre a Itália na decisão.",
    },
    {
      year: 2023,
      event:
        "Conquista de forma inédita o título da UEFA Nations League ao superar a Croácia na disputa por pênaltis.",
    },
    {
      year: 2024,
      event:
        "Conquista o tetracampeonato histórico da Eurocopa na Alemanha, vencendo todas as 7 partidas da competição.",
    },
  ],
};
