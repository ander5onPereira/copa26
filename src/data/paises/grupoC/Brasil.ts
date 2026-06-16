import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { BR } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "BR"

export const Brasil: Country = {
  id: "brazil",
  slug: "brasil",
  name: "Seleção Brasileira de Futebol",
  shortName: "Brasil",
  flag: "🇧🇷",
  flagCode: flagCode,
  continent: "América do Sul",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 2,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 114,
  wins: 76,
  goals: 240,
  history:
    "A Seleção Brasileira de Futebol, gerida pela Confederação Brasileira de Futebol (CBF), entra na Copa do Mundo da FIFA 2026 sob uma nova e histórica direção técnica. Comandada pelo vitorioso treinador italiano Carlo Ancelotti, a equipe mescla a tradicional criatividade e verticalidade do futebol brasileiro com uma organização tática europeia de altíssimo nível. Sendo a única seleção a disputar todas as edições do torneio e maior detentora de títulos mundiais, a Canarinho chega à América do Norte com uma convocação extremamente competitiva, focada em quebrar o tabu de 24 anos e erguer o tão sonhado hexacampeonato mundial.",
  theme: {
    primary: "#FFD100",
    secondary: "#FFFFFF",
    accent: "#009B3A",
  },
  coach: {
    name: "Carlo Ancelotti",
    nationality: "Italiana",
    since: 2024,
  },
  players: BR,
  timeline: [
    {
      year: 1914,
      event:
        "Fundação oficial da Federação Brasileira de Sports (embrião da CBF) e disputa do primeiro jogo contra o Exeter City.",
    },
    {
      year: 1923,
      event:
        "Filiação oficial da federação junto à FIFA, integrando o país definitivamente no mapa global do futebol.",
    },
    {
      year: 1930,
      event: "Participa da primeira Copa do Mundo da FIFA na história, realizada no Uruguai.",
    },
    {
      year: 1950,
      event:
        "Sedia sua primeira Copa do Mundo, marcada pela traumática perda do título no episódio do 'Maracanazo' diante do Uruguai.",
    },
    {
      year: 1958,
      event:
        "Conquista seu primeiro título mundial na Suécia, revelando Pelé para o planeta e quebrando o tabu de vencer na Europa.",
    },
    {
      year: 1962,
      event:
        "Sagra-se bicampeão mundial no Chile, com uma atuação histórica e genial de Garrincha após a lesão de Pelé.",
    },
    {
      year: 1970,
      event:
        "Alcança o tricampeonato no México com o 'Esquadrão de Ouro', amplamente considerado o melhor time de futebol de todos os tempos.",
    },
    {
      year: 1994,
      event:
        "Encerra um jejum de 24 anos e conquista o tetracampeonato nos Estados Unidos, liderado pela dupla Romário e Bebeto.",
    },
    {
      year: 2002,
      event:
        "Sagra-se de forma brilhante e invicta o único Pentacampeão Mundial na Coreia e Japão, consagrando a redenção do artilheiro Ronaldo Fenômeno.",
    },
    {
      year: 2024,
      event:
        "Carlo Ancelotti assume oficialmente o comando técnico da Seleção Brasileira para iniciar o ciclo estratégico rumo ao Mundial.",
    },
    {
      year: 2026,
      event:
        "Divulgação da lista oficial da FIFA com os 26 convocados e estreia do Brasil na Copa do Mundo sob a batuta do treinador italiano.",
    },
  ],
};
