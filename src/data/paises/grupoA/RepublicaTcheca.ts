import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CZ } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CZ";

export const RepublicaTcheca: Country = {
  id: "czech-republic",
  slug: "republica-tcheca",
  name: "Tcheca de Futebol",
  shortName: "República Tcheca",
  flag: "🇨🇿",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 2,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 33,
  wins: 12,
  goals: 44,
  history:
    "A Seleção Tcheca de Futebol possui uma linhagem gloriosa no esporte internacional, herdando as conquistas estatísticas da antiga Tchecoslováquia. Sob a bandeira anterior, o país alcançou as finais das Copas do Mundo da FIFA em 1934 e 1962, terminando com o vice-campeonato mundial, além de conquistar o título histórico da Eurocopa em 1976. Após a separação política em 1993, a República Tcheca estreou de forma espetacular como nação independente ao alcançar a grande final da Eurocopa de 1996 na Inglaterra, revelando craques lendários como Pavel Nedvěd, Karel Poborský e Milan Baroš. Outra geração brilhante encantou o continente em 2004 com um futebol intensamente técnico e ofensivo, parando nas semifinais. Caracterizada historicamente por sua excelente escola técnica, meio-campistas altamente cerebrais e rigorosa organização defensiva, a equipe passou por um recente processo de renovação tática. Sob o comando de Ivan Hašek, a seleção tcheca estruturou uma identidade competitiva baseada no forte jogo aéreo, transições coordenadas e excelente uso da imposição física de seus atletas, que atuam de forma proeminente nos principais campeonatos europeus, focando no retorno estável ao torneio mundial de 2026.",
  theme: {
    primary: "#D7141A",
    secondary: "#FFFFFF",
    accent: "#11457E",
  },
  coach: {
    name: "Ivan Hašek",
    nationality: "Tcheca",
    since: 2024,
  },
  players: CZ,
  timeline: [
    {
      year: 1901,
      event: "Fundação da Federação de Futebol da Boêmia, precursora da associação nacional.",
    },
    {
      year: 1934,
      event:
        "Como Tchecoslováquia, alcança sua primeira final de Copa do Mundo da FIFA, terminando como vice-campeã contra a anfitriã Itália.",
    },
    {
      year: 1962,
      event:
        "Conquista seu segundo vice-campeonato mundial na Copa do Mundo do Chile, sendo derrotada na final pela Seleção Brasileira.",
    },
    {
      year: 1976,
      event:
        "Conquista o título inédito da Eurocopa ao vencer a Alemanha Ocidental nos pênaltis, com a famosa cavadinha histórica de Antonín Panenka.",
    },
    {
      year: 1994,
      event:
        "A Federação de Futebol da República Tcheca (FAČR) é oficialmente restabelecida após a dissolução da Tchecoslováquia.",
    },
    {
      year: 1996,
      event:
        "Estreia como República Tcheca independente em competições principais e conquista o vice-campeonato da Eurocopa na Inglaterra.",
    },
    {
      year: 2004,
      event:
        "Alcança as semifinais da Eurocopa em Portugal jogando um dos futebóis mais elogiados e envolventes do torneio.",
    },
    {
      year: 2006,
      event:
        "Participa de sua única Copa do Mundo da FIFA sob o nome de República Tcheca na edição realizada na Alemanha.",
    },
    {
      year: 2021,
      event:
        "Realiza excelente campanha continental na Eurocopa e elimina a tradicional Holanda nas oitavas de final.",
    },
  ],
};
