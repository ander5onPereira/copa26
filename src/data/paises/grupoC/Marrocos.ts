import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { MA } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "MA"

export const Marrocos: Country = {
  id: "morocco",
  slug: "marrocos",
  name: " Marroquina de Futebol",
  shortName: "Marrocos",
  flag: "🇲🇦",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 23,
  wins: 5,
  goals: 20,
  history:
    "A Seleção Marroquina de Futebol, gerida pela Federação Real Marroquina de Futebol (FRMF) e conhecida como 'Os Leões do Atlas', é uma das equipes mais tradicionais, técnicas e históricas do continente africano. Marrocos chocou e encantou o planeta na Copa do Mundo da FIFA de 2022, no Catar, ao realizar uma campanha épica e sem precedentes, tornando-se a primeira seleção africana e árabe a alcançar as semifinais de um Mundial na história. No cenário continental, a maior glória do país consolidou-se em 1976, quando ergueu o troféu da Copa das Nações Africanas (CAN). Caracterizada tradicionalmente por um futebol de refino técnico, criatividade no meio-campo e forte disciplina coletiva, a seleção atingiu um patamar de elite global sob o comando tático de Walid Regragui. Combinando uma organização defensiva asfixiante, transições velozes e atletas de padrão mundial que atuam como protagonistas nos principais eixos do futebol europeu, Marrocos chega ao ciclo de 2026 consolidado como uma potência respeitada e com a responsabilidade de se preparar para sediar o Mundial de 2030.",
  theme: {
    primary: "#C1272D",
    secondary: "#FFFFFF",
    accent: "#006233",
  },
  coach: {
    name: "Walid Regragui",
    nationality: "Marroquina",
    since: 2022,
  },
  players: MA,
  timeline: [
    {
      year: 1956,
      event:
        "Fundação oficial da Federação Real Marroquina de Futebol (FRMF) após a independência do país.",
    },
    {
      year: 1960,
      event: "Filiação oficial da federação nacional junto à FIFA para competições internacionais.",
    },
    {
      year: 1970,
      event:
        "Estreia histórica em Copas do Mundo da FIFA na edição realizada no México, tornando-se uma das pioneiras africanas na era moderna.",
    },
    {
      year: 1976,
      event:
        "Conquista seu maior e inédito título continental ao erguer a taça da Copa das Nações Africanas (CAN) na Etiópia.",
    },
    {
      year: 1986,
      event:
        "Faz história no México ao se tornar a primeira seleção africana a avançar para as oitavas de final de uma Copa do Mundo, liderando um grupo com Inglaterra, Polônia e Portugal.",
    },
    {
      year: 1998,
      event:
        "Realiza uma campanha memorável na Copa do Mundo da França, encantando com um futebol técnico, apesar de eliminada na primeira fase.",
    },
    {
      year: 2018,
      event:
        "Retorna ao maior palco do futebol mundial na Rússia após um jejum de 20 anos longe das Copas.",
    },
    {
      year: 2022,
      event:
        "Choca o mundo no Catar ao eliminar Espanha e Portugal, alcançando de forma inédita e histórica a quarta colocação na Copa do Mundo.",
    },
    {
      year: 2023,
      event:
        "Marrocos é anunciado oficialmente pela FIFA como uma das sedes conjuntas da histórica Copa do Mundo de 2030.",
    },
  ],
};
