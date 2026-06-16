import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { NO } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "NO"

export const Noruega: Country = {
  id: "norway",
  slug: "noruega",
  name: " Norueguesa de Futebol",
  shortName: "Noruega",
  flag: "🇳🇴",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 8,
  wins: 2,
  goals: 9,
  history:
    "A Seleção Norueguesa de Futebol, gerida pela Federação Norueguesa de Futebol (NFF) e carinhosamente conhecida como 'Løvene' (Os Leões), vive um dos momentos mais intrigantes e badalados de sua história moderna. O país viveu sua era de ouro nos anos 1990 sob o comando do lendário Egil 'Drillo' Olsen, quando chocou o planeta ao alcançar o segundo lugar no Ranking da FIFA e derrotar a poderosa Seleção Brasileira na Copa do Mundo de 1998, avançando às oitavas de final. Historicamente caracterizada por um futebol de imensa imposição física, forte jogo aéreo, rigor tático e transições diretas, a Noruega passou por uma transformação técnica profunda com o surgimento de talentos geracionais de impacto global. Sob o comando tático de Ståle Solbakken, a equipe busca equilibrar sua conhecida disciplina escandinava com a genialidade e o faro de gol de astros de elite mundial como Erling Haaland e Martin Ødegaard. Focada no ciclo de 2026, a Noruega entra com a ambição máxima de encerrar um longo jejum em grandes torneios e carimbar o retorno histórico à Copa do Mundo.",
  theme: {
    primary: "#BA0C2F",
    secondary: "#FFFFFF",
    accent: "#00205B",
  },
  coach: {
    name: "Ståle Solbakken",
    nationality: "Norueguesa",
    since: 2020,
  },
  players: NO,
  timeline: [
    {
      year: 1902,
      event: "Fundação oficial da Federação Norueguesa de Futebol (NFF) na capital Oslo.",
    },
    {
      year: 1908,
      event:
        "Filiação oficial da federação nacional junto à FIFA, realizando sua estreia internacional contra a Suécia.",
    },
    {
      year: 1936,
      event:
        "Conquista de forma histórica a medalha de bronze nos Jogos Olímpicos de Berlim, eliminando os donos da casa diante de seu público.",
    },
    {
      year: 1938,
      event:
        "Estreia oficialmente na fase final da Copa do Mundo da FIFA na edição realizada na França, endurecendo o jogo contra a futura campeã Itália.",
    },
    {
      year: 1993,
      event:
        "Sob a batuta de Egil 'Drillo' Olsen, alcança a histórica 2ª colocação do Ranking Mundial da FIFA, feito repetido em 1995.",
    },
    {
      year: 1994,
      event:
        "Retorna triunfalmente ao palco mundial na Copa do Mundo dos Estados Unidos após 56 anos de ausência.",
    },
    {
      year: 1998,
      event:
        "Protagoniza um milagre na Copa do Mundo da França ao vencer o Brasil de virada por 2 a 1 na fase de grupos, alcançando as oitavas de final de forma heroica.",
    },
    {
      year: 2000,
      event:
        "Disputa sua primeira e inédita fase final da Eurocopa, realizada na Bélgica e na Holanda.",
    },
    {
      year: 2024,
      event:
        "O atacante estrela Erling Haaland consolida-se de forma isolada como o maior artilheiro da história da seleção nacional.",
    },
  ],
};
