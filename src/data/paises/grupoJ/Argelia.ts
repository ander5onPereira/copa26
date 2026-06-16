import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { DZ } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "DZ"

export const Argelia: Country = {
  id: "algeria",
  slug: "argelia",
  name: " Argelina de Futebol",
  shortName: "Argélia",
  flag: "🇩🇿",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 1,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 13,
  wins: 3,
  goals: 13,
  history:
    "A Seleção Argelina de Futebol, gerida pela Federação Argelina de Futebol (FAF) e amplamente conhecida como 'Les Fennecs' (As Raposas do Deserto), é uma das potências mais técnicas e tradicionais do futebol africano. Bicampeã da Copa das Nações Africanas (1990 e 2019), a Argélia possui uma rica história em Copas do Mundo da FIFA. Em sua estreia em 1982, chocou o planeta ao derrotar a poderosa Alemanha Ocidental por 2 a 1, sendo posteriormente eliminada no polêmico 'Jogo da Vergonha' entre alemães e austríacos. Em 2014, no Brasil, a equipe realizou sua melhor campanha ao avançar de forma inédita para as oitavas de final, onde caiu na prorrogação após endurecer o jogo contra a futura campeã Alemanha. Caracterizada historicamente por um estilo de jogo envolvente, refinamento técnico, posse de bola e enorme paixão popular, a seleção passou recentemente por uma reformulação. Sob o comando tático do experiente Vladimir Petković, as Raposas do Deserto buscam reencontrar a estabilidade e aproveitar o ciclo de 2026 para carimbar o retorno ao grande palco do futebol mundial.",
  theme: {
    primary: "#006633",
    secondary: "#FFFFFF",
    accent: "#D21034",
  },
  coach: {
    name: "Vladimir Petković",
    nationality: "Suíça",
    since: 2024,
  },
  players:DZ,
  timeline: [
    {
      year: 1962,
      event:
        "Fundação oficial da Federação Argelina de Futebol (FAF) logo após a independência do país.",
    },
    {
      year: 1964,
      event:
        "Filiação oficial da federação nacional junto à FIFA e à Confederação Africana de Futebol (CAF).",
    },
    {
      year: 1980,
      event:
        "Alcança sua primeira final na Copa das Nações Africanas (CAN), terminando com o vice-campeonato diante da Nigéria.",
    },
    {
      year: 1982,
      event:
        "Estreia monumental na Copa do Mundo da FIFA na Espanha, batendo a poderosa Alemanha Ocidental por 2 a 1 na fase de grupos.",
    },
    {
      year: 1990,
      event:
        "Conquista seu primeiro título inédito da Copa das Nações Africanas jogando em casa, superando a Nigéria na grande decisão em Argel.",
    },
    {
      year: 2010,
      event:
        "Retorna ao palco do Mundial após 24 anos ao eliminar o arquirrival Egito em um jogo desempate histórico e dramático no Sudão.",
    },
    {
      year: 2014,
      event:
        "Escreve sua página mais bonita em Copas do Mundo ao avançar para as oitavas de final no Brasil, caindo na prorrogação contra a futura campeã Alemanha.",
    },
    {
      year: 2019,
      event:
        "Sagra-se bicampeã da CAN no Egito de forma invicta, derrotando a seleção do Senegal por 1 a 0 na grande final.",
    },
    {
      year: 2024,
      event:
        "A federação anuncia o técnico Vladimir Petković para liderar um novo projeto de reestruturação focado nas Eliminatórias da Copa do Mundo.",
    },
  ],
};
