import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { SE } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "SE"

export const Suecia: Country = {
  id: "sweden",
  slug: "suecia",
  name: " Sueca de Futebol",
  shortName: "Suécia",
  flag: "🇸🇪",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 1,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 51,
  wins: 19,
  goals: 80,
  history:
    "A Seleção Sueca de Futebol, gerida pela Associação Sueca de Futebol (SvFF) e carinhosamente conhecida como 'Blågult' (Azul e Amarelo), é uma das equipes mais tradicionais do continente europeu. O país viveu seu momento de maior orgulho desportivo em 1958, quando sediou a Copa do Mundo da FIFA e alcançou a grande final, terminando com o honroso vice-campeonato mundial diante do Brasil de Pelé e Garrincha. Além desse feito, os suecos conquistaram a medalha de bronze em duas outras ocasiões: na Copa do Mundo de 1950, realizada no Brasil, e na histórica campanha de 1994, nos Estados Unidos, com uma geração brilhante comandada por Tomas Brolin e Martin Dahlin. Historicamente reconhecida por sua formidável força física, disciplina tática rigorosa e solidez defensiva, a seleção passou recentemente por uma profunda revolução em sua identidade futebolística sob o comando técnico do dinamarquês Jon Dahl Tomasson. A equipe abandonou o clássico estilo pragmático para adotar uma postura ofensiva, propositiva e de alta pressão. Contando com uma linha de frente jovem de nível internacional absoluto que brilha intensamente nas principais ligas europeias, a Suécia entra renovada e ambiciosa no ciclo para carimbar seu retorno ao protagonismo global.",
  theme: {
    primary: "#006AA7",
    secondary: "#FECC00",
    accent: "#004B75",
  },
  coach: {
    name: "Jon Dahl Tomasson",
    nationality: "Dinamarquesa",
    since: 2024,
  },
  players:SE,
  timeline: [
    {
      year: 1904,
      event:
        "Fundação oficial da Associação Sueca de Futebol (SvFF) e participação na fundação da FIFA.",
    },
    {
      year: 1934,
      event: "Estreia oficial em Copas do Mundo da FIFA na edição realizada na Itália.",
    },
    {
      year: 1948,
      event:
        "Conquista histórica da medalha de ouro nos Jogos Olímpicos de Londres com o lendário trio de ataque Gre-No-Li.",
    },
    {
      year: 1950,
      event: "Alcança a terceira colocação na Copa do Mundo realizada em território brasileiro.",
    },
    {
      year: 1958,
      event:
        "A Suécia sedia a Copa do Mundo e consagra-se Vice-Campeã Mundial em final histórica contra o Brasil.",
    },
    {
      year: 1992,
      event:
        "Sedia a Eurocopa pela primeira vez e alcança as semifinais da maior competição do continente.",
    },
    {
      year: 1994,
      event:
        "Realiza campanha espetacular na Copa do Mundo dos Estados Unidos, faturando a medalha de bronze.",
    },
    {
      year: 2018,
      event:
        "Alcança de forma consistente as quartas de final na Copa do Mundo disputada em solo russo.",
    },
    {
      year: 2024,
      event:
        "Anúncio do técnico Jon Dahl Tomasson para liderar a revolução tática e renovação ofensiva da seleção.",
    },
  ],
};
