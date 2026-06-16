import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { JO } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "JO"

export const Jordania: Country = {
  id: "jordan",
  slug: "jordania",
  name: " Jordaniana de Futebol",
  shortName: "Jordânia",
  flag: "🇯🇴",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 0,
  wins: 0,
  goals: 0,
  history:
    "A Seleção Jordaniana de Futebol, gerida pela Associação de Futebol da Jordânia (JFA) e conhecida popularmente como 'Al-Nashama' (Os Cavalheiros), vive a era mais gloriosa, competitiva e midiática de toda a sua história no cenário esportivo. Historicamente considerada uma força intermediária no Oriente Médio, a Jordânia chocou o continente e encantou o planeta ao alcançar a histórica e inédita final da Copa da Ásia de 2023 (disputada no início de 2024), eliminando gigantes como o Iraque e a poderosa Coreia do Sul antes de ficar com o vice-campeonato diante do Catar. Tradicionalmente caracterizada por um futebol de extraordinária disciplina defensiva, contragolpes cirúrgicos e uma entrega física incansável, a seleção passou a adotar um modelo mais agressivo e criativo. Sob a liderança técnica do experiente Jamal Sellami e impulsionada pelo talento monumental de craques como Mousa Al-Tamari, a Jordânia entra consolidada no ciclo de 2026 como uma das equipes mais perigosas do continente e forte candidata a carimbar uma vaga inédita na Copa do Mundo da FIFA.",
  theme: {
    primary: "#CE1126",
    secondary: "#FFFFFF",
    accent: "#000000",
  },
  coach: {
    name: "Jamal Sellami",
    nationality: "Marroquina",
    since: 2024,
  },
  players: JO,
  timeline: [
    {
      year: 1949,
      event: "Fundação oficial da Associação de Futebol da Jordânia (JFA) na capital Amã.",
    },
    {
      year: 1956,
      event:
        "Filiação oficial da federação nacional junto à FIFA para ingressar nas competições mundiais.",
    },
    {
      year: 1997,
      event:
        "Conquista de forma histórica a medalha de ouro nos Jogos Pan-Árabes realizados em Beirute, repetindo o feito em 1999.",
    },
    {
      year: 2004,
      event:
        "Estreia de gala na Copa da Ásia sob o comando de Mahmoud El-Gohary, alcançando as quartas de final de forma invicta.",
    },
    {
      year: 2011,
      event:
        "Retorna ao palco continental na Copa da Ásia no Catar e repete a façanha de chegar às quartas de final do torneio.",
    },
    {
      year: 2014,
      event:
        "Realiza sua melhor campanha histórica em Eliminatórias, alcançando a repescagem intercontinental da Copa do Mundo contra o Uruguai.",
    },
    {
      year: 2019,
      event:
        "Surpreende na Copa da Ásia ao vencer a então campeã Austrália na fase de grupos e avançar como líder de sua chave.",
    },
    {
      year: 2024,
      event:
        "Escreve o capítulo mais bonito de sua história ao eliminar a Coreia do Sul e alcançar a grande final inédita da Copa da Ásia.",
    },
  ],
};
