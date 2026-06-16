import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { NL } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "NL"

export const Holanda: Country = {
  id: "netherlands",
  slug: "holanda",
  name: " Neerlandesa de Futebol",
  shortName: "Holanda",
  flag: "🇳🇱",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 3,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 55,
  wins: 32,
  goals: 96,
  history:
    "A Seleção Neerlandesa de Futebol, amplamente conhecida como 'Laranja Mecânica', possui uma das trajetórias mais influentes e revolucionárias da história do esporte mundial. Gerida pela Real Associação de Futebol dos Países Baixos (KNVB), a equipe transformou a dinâmica tática global na década de 1970 com a introdução do 'Futebol Total', um sistema inovador de intensa movimentação e troca de posições liderado por Johan Cruyff e o técnico Rinus Michels. Apesar de encantar o planeta, o país bateu na trave ao alcançar os vice-campeonatos mundiais consecutivos em 1974 e 1978. A consagração continental veio em 1988, com a conquista da Eurocopa sob o brilho da lendária geração de Marco van Basten, Ruud Gullit e Frank Rijkaard. Em 2010, os neerlandeses alcançaram sua terceira final de Copa do Mundo, terminando novamente com o vice-campeonato. Atualmente comandada por Ronald Koeman, a Holanda mescla uma defesa de elite mundial, reconhecida pela imposição física e excelente saída de bola, com um meio-campo criativo e atacantes de velocidade. Mantendo viva sua essência ofensiva combinada com uma sólida organização estrutural, a seleção chega consolidada entre as grandes potências para buscar o inédito título na Copa do Mundo de 2026.",
  theme: {
    primary: "#FF6600",
    secondary: "#FFFFFF",
    accent: "#002147",
  },
  coach: {
    name: "Ronald Koeman",
    nationality: "Neerlandesa",
    since: 2023,
  },
  players: NL,
  timeline: [
    {
      year: 1889,
      event: "Fundação oficial da Real Associação de Futebol dos Países Baixos (KNVB).",
    },
    {
      year: 1934,
      event:
        "Primeira participação oficial em uma edição de Copa do Mundo da FIFA, realizada na Itália.",
    },
    {
      year: 1974,
      event:
        "Apresenta o 'Futebol Total' ao mundo na Alemanha e alcança o vice-campeonato mundial em final contra os anfitriões.",
    },
    {
      year: 1978,
      event:
        "Chega à sua segunda final consecutiva de Copa do Mundo, terminando novamente com o vice-campeonato diante da Argentina.",
    },
    {
      year: 1888,
      event:
        "Conquista o maior título de sua história ao se sagrar campeã da Eurocopa na Alemanha, vencendo a União Soviética na final.",
    },
    {
      year: 1998,
      event:
        "Realiza grande campanha na Copa do Mundo da França, alcançando as semifinais e terminando na quarta colocação.",
    },
    {
      year: 2010,
      event:
        "Alcança a terceira final de Copa do Mundo de sua história na África do Sul, sofrendo o revés na prorrogação contra a Espanha.",
    },
    {
      year: 2014,
      event:
        "Conquista a terceira colocação na Copa do Mundo do Brasil após golear os donos da casa por 3 a 0 na disputa final.",
    },
    {
      year: 2024,
      event:
        "Alcança as semifinais da Eurocopa na Alemanha com grande desempenho coletivo de sua linha ofensiva.",
    },
  ],
};
