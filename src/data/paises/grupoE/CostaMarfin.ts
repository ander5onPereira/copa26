import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CI } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CI"

export const CostaMarfin: Country = {
  id: "ivory-coast",
  slug: "costa-do-marfim",
  name: " Marfinense de Futebol",
  shortName: "Costa do Marfim",
  flag: "🇨🇮",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 2,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 9,
  wins: 3,
  goals: 13,
  history:
    "A Seleção Marfinense de Futebol, gerida pela Federação Marfinense de Futebol (FIF) e mundialmente conhecida como 'Os Elefantes', é uma das maiores e mais temidas potências do continente africano. O país viveu uma era de ouro inesquecível entre as décadas de 2000 e 2010 sob a liderança do lendário atacante Didier Drogba, carimbando três participações consecutivas em Copas do Mundo da FIFA (2006, 2010 e 2014) e encantando o planeta com um futebol físico e extremamente técnico. Tricampeã da Copa das Nações Africanas (1992, 2015 e 2024), a seleção protagonizou uma das jornadas mais milagrosas da história do futebol na CAN de 2023 (disputada em 2024): após quase cair na fase de grupos em casa e demitir o técnico no meio do torneio, a equipe ressurgiu sob o comando de Emerse Faé para erguer a taça diante de sua torcida em Abidjan. Caracterizada tradicionalmente pela potência física devastadora, transições velozes e atletas de refino técnico espalhados pela elite do futebol europeu, a Costa do Marfim chega consolidada e rejuvenescida no ciclo de 2026 para brigar pelo retorno ao palco do Mundial.",
  theme: {
    primary: "#FF8200",
    secondary: "#FFFFFF",
    accent: "#009A44",
  },
  coach: {
    name: "Emerse Faé",
    nationality: "Marfinense",
    since: 2024,
  },
  players:CI,
  timeline: [
    {
      year: 1960,
      event: "Fundação oficial da Federação Marfinense de Futebol (FIF) na cidade de Abidjan.",
    },
    {
      year: 1964,
      event:
        "Afiliação oficial da federação nacional junto à FIFA e à Confederação Africana de Futebol (CAF).",
    },
    {
      year: 1992,
      event:
        "Conquista seu primeiro título inédito da Copa das Nações Africanas (CAN) no Senegal, batendo Gana em uma disputa de pênaltis interminável (11 a 10).",
    },
    {
      year: 2005,
      event:
        "Liderada por Didier Drogba, a seleção conquista uma emocionante classificação inédita para o Mundial e faz um apelo histórico que ajudou a paralisar a guerra civil no país.",
    },
    {
      year: 2006,
      event:
        "Estreia oficialmente na Copa do Mundo da FIFA na Alemanha, caindo de pé no chamado 'Grupo da Morte' contra Argentina e Holanda.",
    },
    {
      year: 2014,
      event:
        "Encerra o ciclo da sua primeira grande 'Geração de Ouro' ao carimbar sua terceira participação consecutiva em Copas do Mundo no Brasil.",
    },
    {
      year: 2015,
      event:
        "Sagra-se bicampeã da CAN na Guiné Equatorial ao superar novamente a seleção de Gana nos pênaltis, sob a batuta de Yaya Touré.",
    },
    {
      year: 2024,
      event:
        "Protagoniza uma campanha milagrosa jogando em casa, supera crises internas e ergue o tricampeonato da CAN ao vencer a Nigéria de virada na grande final.",
    },
  ],
};
