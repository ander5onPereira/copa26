import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CW } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CW"

export const Curacao: Country = {
  id: "curacao",
  slug: "curacao",
  name: " Curaçauense de Futebol",
  shortName: "Curaçao",
  flag: "🇨🇼",
  flagCode: flagCode,
  continent: "América do Norte, Central e Caribe",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 0,
  wins: 0,
  goals: 0,
  history:
    "A Seleção Curaçauense de Futebol, gerida pela Federação de Futebol de Curaçao (FFK), é uma das histórias de transformação mais intrigantes e ambiciosas da CONCACAF no século XXI. Como sucessora oficial das Antilhas Holandesas perante a FIFA após a dissolução política do território em 2010, Curaçao redefiniu sua identidade esportiva. A grande virada de chave ocorreu com o mapeamento em massa de jogadores profissionais da elite holandesa e europeia com raízes familiares na ilha. Sob o comando técnico do lendário holandês Patrick Kluivert e, posteriormente, de Remko Bicentini, a seleção chocou a região ao conquistar a Copa do Caribe de 2017 e se consolidar na elite da Liga das Nações da CONCACAF. Caracterizada tradicionalmente por um estilo de jogo moderno, que alia a disciplina tática e o refino técnico da escola de futebol dos Países Baixos à velocidade e força física caribenhas, a equipe vive um novo capítulo. Focada no ciclo de 2026, com o aumento de vagas na região e as potências continentais pré-classificadas como sedes, Curaçao enxerga a oportunidade perfeita para buscar uma vaga inédita e histórica na Copa do Mundo da FIFA.",
  theme: {
    primary: "#002B7F",
    secondary: "#FFFFFF",
    accent: "#F9E814",
  },
  coach: {
    name: "Dick Advocaat",
    nationality: "Holandesa",
    since: 2024,
  },
  players:CW,
  timeline: [
    {
      year: 1921,
      event: "Fundação oficial da Federação de Futebol de Curaçao (FFK) em Willemstad.",
    },
    {
      year: 1932,
      event:
        "Filiação oficial da federação junto à FIFA, passando posteriormente a competir sob a bandeira das Antilhas Holandesas.",
    },
    {
      year: 2010,
      event:
        "Com a dissolução das Antilhas Holandesas, Curaçao é reconhecida pela FIFA como a única e legítima sucessora histórica dos registros estatísticos do território.",
    },
    {
      year: 2011,
      event:
        "Disputa sua primeira partida oficial no século XXI sob o nome isolado de Curaçao, encarando a República Dominicana.",
    },
    {
      year: 2015,
      event:
        "O astro holandês Patrick Kluivert assume o comando técnico, liderando a reestruturação e a captação de talentos profissionais da diáspora na Europa.",
    },
    {
      year: 2017,
      event:
        "Escreve a página mais gloriosa de sua história ao conquistar o título inédito da Copa do Caribe, batendo a tradicional Jamaica na grande final.",
    },
    {
      year: 2017,
      event:
        "Estreia de forma oficial na fase de grupos da Copa Ouro da CONCACAF, marcando o retorno da ilha aos grandes torneios da região.",
    },
    {
      year: 2019,
      event:
        "Surpreende o continente ao avançar de forma histórica para as quartas de final da Copa Ouro, caindo de pé diante dos Estados Unidos.",
    },
    {
      year: 2024,
      event:
        "A federação anuncia a contratação do experiente técnico holandês Dick Advocaat para liderar o projeto das Eliminatórias para o Mundial de 2026.",
    },
  ],
};
