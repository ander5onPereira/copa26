import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { SN } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "SN"

export const Senegal: Country = {
  id: "senegal",
  slug: "senegal",
  name: " Senegalesa de Futebol",
  shortName: "Senegal",
  flag: "🇸🇳",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 12,
  wins: 5,
  goals: 16,
  history:
    "A Seleção Senegalesa de Futebol, gerida pela Federação Senegalesa de Futebol (FSF) e amplamente conhecida como 'Os Leões da Teranga', consolidou-se como uma das forças mais temidas, respeitadas e fisicamente dominantes do futebol mundial no século XXI. Senegal assombrou o planeta logo em sua estreia em Copas do Mundo, em 2002, ao derrotar a então campeã França na partida de abertura e avançar até as quartas de final. O maior ápice de sua história continental ocorreu em 2022, quando a geração liderada pelo craque Sadio Mané ergueu o tão sonhado e inédito troféu da Copa das Nações Africanas (CAN). Caracterizada tradicionalmente por uma imposição física avassaladora, combatividade extrema no meio-campo e transições ofensivas velozes, a equipe passou por uma grande evolução tática. Mesclando estrelas consolidadas internacionalmente com jovens talentos lapidados nas principais ligas europeias, Senegal mantém sua competitividade de elite no ciclo rumo à Copa do Mundo da FIFA de 2026, focada em se afirmar novamente como a principal potência do continente africano.",
  theme: {
    primary: "#00853F",
    secondary: "#FFFFFF",
    accent: "#E31B23",
  },
  coach: {
    name: "Aliou Cissé",
    nationality: "Senegalesa",
    since: 2015,
  },
  players: SN,
  timeline: [
    {
      year: 1960,
      event:
        "Fundação oficial da Federação Senegalesa de Futebol (FSF) após a independência do país.",
    },
    {
      year: 1964,
      event:
        "Filiação oficial da federação nacional junto à FIFA e à Confederação Africana de Futebol (CAF).",
    },
    {
      year: 1965,
      event:
        "Estreia oficial na fase final da Copa das Nações Africanas (CAN), terminando em uma honrosa quarta colocação.",
    },
    {
      year: 2002,
      event:
        "Ano dourado: alcança a final da CAN de forma inédita e choca o mundo na Copa do Mundo da Coreia e Japão ao vencer a França e atingir as quartas de final.",
    },
    {
      year: 2018,
      event:
        "Retorna à Copa do Mundo da FIFA na Rússia após 16 anos, sendo eliminada de forma cruel na fase de grupos pelo critério de cartões amarelos (Fair Play).",
    },
    {
      year: 2019,
      event:
        "Alcança sua segunda final histórica na Copa das Nações Africanas, terminando com o vice-campeonato diante da Argélia.",
    },
    {
      year: 2022,
      event:
        "Conquista seu maior e inédito título continental ao erguer a taça da Copa das Nações Africanas nos pênaltis contra o Egito.",
    },
    {
      year: 2022,
      event:
        "Classifica-se para a Copa do Mundo do Catar e supera a fase de grupos, alcançando as oitavas de final da competição.",
    },
  ],
};
