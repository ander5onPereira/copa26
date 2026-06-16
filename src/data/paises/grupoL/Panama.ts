import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { PA } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "PA";

export const Panama: Country = {
  id: "panama",
  slug: "panama",
  name: " Panamenha de Futebol",
  shortName: "Panamá",
  flag: "🇵🇦",
  flagCode: flagCode,
  continent: "América do Norte, Central e Caribe",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 3,
  wins: 0,
  goals: 2,
  history:
    "A Seleção Panamenha de Futebol, gerida pela Federação Panamenha de Futebol (FEPAFUT) e conhecida carinhosamente como 'Los Canaleros' (Os Canalistas), é uma das forças emergentes mais respeitadas e competitivas da CONCACAF no século XXI. Após décadas de menor expressão regional, o Panamá passou por uma estruturação desportiva sólida que culminou em grandes momentos no cenário internacional. O ápice de sua história ocorreu em 2018, quando a seleção realizou o sonho inédito de disputar uma Copa do Mundo da FIFA na Rússia, marcando uma geração de torcedores e atletas. No âmbito continental, o Panamá consolidou-se como um adversário temido, colecionando três vice-campeonatos da Copa Ouro e apresentando grande regularidade. Sob o comando técnico do experiente treinador dinamarquês Thomas Christiansen, a equipe passou por uma profunda evolução tática, abandonando o estilo puramente físico do passado para adotar um modelo baseado em posse de bola refinada, organização coletiva rigorosa e transições rápidas. Com campanhas de destaque recente, incluindo uma histórica participação na Copa América de 2024 onde avançou às quartas de final eliminando o anfitrião Estados Unidos, o Panamá entra firme no ciclo de 2026 focado em carimbar o seu retorno ao torneio mundial.",
  theme: {
    primary: "#DA121A",
    secondary: "#FFFFFF",
    accent: "#072357",
  },
  coach: {
    name: "Thomas Christiansen",
    nationality: "Espanhola/Dinamarquesa",
    since: 2020,
  },
  players: PA,
  timeline: [
    {
      year: 1937,
      event: "Fundação oficial da Federação Panamenha de Futebol (FEPAFUT).",
    },
    {
      year: 1938,
      event: "Disputa sua primeira partida internacional oficial contra a seleção da Venezuela.",
    },
    {
      year: 1951,
      event:
        "Conquista de forma inédita o título do Campeonato CCCF, torneio precursor na região da América Central e Caribe.",
    },
    {
      year: 2005,
      event:
        "Surpreende o continente ao alcançar sua primeira final histórica da Copa Ouro da CONCACAF, perdendo nos pênaltis para os EUA.",
    },
    {
      year: 2009,
      event:
        "Ergue o troféu inédito da Copa Centroamericana ao derrotar a Costa Rica na grande decisão.",
    },
    {
      year: 2013,
      event:
        "Alcança o seu segundo vice-campeonato na Copa Ouro após realizar uma grande campanha eliminando o favorito México.",
    },
    {
      year: 2017,
      event:
        "Garante uma classificação épica com o gol histórico de Román Torres para disputar seu primeiro Mundial.",
    },
    {
      year: 2018,
      event:
        "Estreia oficialmente na Copa do Mundo da FIFA na Rússia, registrando seu primeiro gol na competição diante da Inglaterra.",
    },
    {
      year: 2023,
      event:
        "Chega à sua terceira final de Copa Ouro e consolida a brilhante fase de evolução sob o comando de Thomas Christiansen.",
    },
    {
      year: 2024,
      event:
        "Realiza uma campanha histórica como convidado na Copa América, superando os Estados Unidos e avançando às quartas de final.",
    },
  ],
};
