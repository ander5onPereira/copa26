import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { QA } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "QA"
export const Catar: Country = {
  id: "qatar",
  slug: "catar",
  name: " Catari de Futebol",
  shortName: "Catar",
  flag: "🇶🇦",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances:  getAppearances(flagCode) || 0,
  matchesPlayed: 3,
  wins: 0,
  goals: 1,
  history:
    "A Seleção Catari de Futebol, gerida pela Associação de Futebol do Catar (QFA) e conhecida como 'Al-Annabi' (Os Marrons), transformou-se em uma das forças mais proeminentes e ascendentes do futebol asiático no século XXI. O salto competitivo do país é fruto de um investimento maciço e de longo prazo na base, centralizado na renomada Aspire Academy. O ápice desse projeto consolidou-se com a conquista histórica e invicta da Copa da Ásia em 2019, nos Emirados Árabes Unidos. Três anos depois, o Catar viveu o maior momento de sua história desportiva ao sediar a Copa do Mundo da FIFA de 2022, estreando no maior palco do esporte global. Demonstrando que o sucesso continental não era efêmero, a seleção alcançou o bicampeonato da Copa da Ásia em 2024, jogando em casa sob o brilho individual de Akram Afif. Caracterizada por um estilo de jogo coletivo muito entrosado, com transições em velocidade e forte disciplina tática, a equipe comandada pelo técnico espanhol Tintín Márquez chega ao ciclo de 2026 focada em carimbar sua primeira classificação em campo para um Mundial.",
  theme: {
    primary: "#8A1538",
    secondary: "#FFFFFF",
    accent: "#5c0e25",
  },
  coach: {
    name: "Tintín Márquez",
    nationality: "Espanhola",
    since: 2023,
  },
  players: QA,
  timeline: [
    {
      year: 1960,
      event: "Fundação oficial da Associação de Futebol do Catar (QFA).",
    },
    {
      year: 1972,
      event:
        "Filiação da federação nacional junto à FIFA e à Confederação Asiática de Futebol (AFC).",
    },
    {
      year: 1984,
      event: "Estreia oficial na fase final da Copa da Ásia, realizada em Singapura.",
    },
    {
      year: 1992,
      event:
        "Conquista seu primeiro título da Copa do Golfo, quebrando a hegemonia dos rivais regionais.",
    },
    {
      year: 2019,
      event:
        "Sagra-se Campeão Asiático pela primeira vez na história de forma invicta, sofrendo apenas um gol no torneio.",
    },
    {
      year: 2021,
      event:
        "Participa como convidado da Copa Ouro da CONCACAF, alcançando uma grande campanha até as semifinais.",
    },
    {
      year: 2022,
      event:
        "O Catar sedia de forma histórica a Copa do Mundo da FIFA, marcando sua estreia oficial na competição mundial.",
    },
    {
      year: 2024,
      event:
        "Conquista o bicampeonato da Copa da Ásia jogando em casa, consolidando-se como potência continental.",
    },
  ],
};
