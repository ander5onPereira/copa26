import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { GB_ENG } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "GB-ENG"

export const Inglaterra: Country = {
  id: "england",
  slug: "inglaterra",
  name: " Inglesa de Futebol",
  shortName: "Inglaterra",
  flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 74,
  wins: 32,
  goals: 104,
  history:
    "A Seleção Inglesa de Futebol, conhecida internacionalmente como 'The Three Lions', carrega o prestígio histórico de representar o país inventor do futebol moderno. Controlada pela Football Association (FA), fundada em 1863, a equipe possui uma trajetória de enorme impacto cultural e desportivo global. O ápice de sua história ocorreu em 1966, quando a Inglaterra sediou a Copa do Mundo da FIFA e conquistou o título mundial ao derrotar a Alemanha Ocidental em uma final épica no Estádio de Wembley. Após décadas de campanhas oscilantes e eliminações traumáticas em disputas por pênaltis, a seleção inglesa passou por uma profunda reestruturação técnica estrutural nas suas categorias de base. Esse processo gerou uma das gerações mais talentosas e valiosas do planeta futebolístico na atualidade. Sob a liderança de craques de elite mundial, os ingleses alcançaram as finais consecutivas da Eurocopa em 2021 e 2024, além de figurarem constantemente entre as quatro melhores seleções do mundo. Caracterizada hoje por um futebol de alta intensidade física, repertório técnico refinado e forte presença ofensiva nas pontas, a Inglaterra chega extremamente sólida e apontada por analistas como uma das favoritas absolutas à conquista do título na Copa do Mundo de 2026.",
  theme: {
    primary: "#FFFFFF",
    secondary: "#00205B",
    accent: "#CE1126",
  },
  coach: {
    name: "Thomas Tuchel",
    nationality: "Alemã",
    since: 2025,
  },
  players: GB_ENG,
  timeline: [
    {
      year: 1863,
      event:
        "Fundação da Football Association (FA) em Londres, estabelecendo as primeiras regras oficiais do esporte.",
    },
    {
      year: 1872,
      event:
        "Realização da primeira partida internacional de futebol da história, entre Inglaterra e Escócia.",
    },
    {
      year: 1950,
      event: "Estreia da Inglaterra em Copas do Mundo da FIFA, na edição realizada no Brasil.",
    },
    {
      year: 1966,
      event:
        "Inglaterra sedia a Copa do Mundo e consagra-se Campeã Mundial ao vencer a Alemanha Ocidental por 4 a 2 na prorrogação.",
    },
    {
      year: 1990,
      event:
        "Alcança a quarta colocação na Copa do Mundo da Itália, liderada pelo talento de Paul Gascoigne.",
    },
    {
      year: 2018,
      event:
        "Chega à semifinal da Copa do Mundo na Rússia com uma equipe renovada, terminando o torneio em quarto lugar.",
    },
    {
      year: 2021,
      event:
        "Alcança a primeira final de Eurocopa de sua história, jogando em Wembley, terminando com o vice-campeonato diante da Itália.",
    },
    {
      year: 2024,
      event:
        "Disputa sua segunda final consecutiva de Eurocopa na Alemanha, ficando com o vice-campeonato frente à Espanha.",
    },
    {
      year: 2025,
      event:
        "Anúncio e início do comando técnico de Thomas Tuchel visando a preparação focada no ciclo do Mundial.",
    },
  ],
};
