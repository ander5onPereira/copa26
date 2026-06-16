import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { SA } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "SA"

export const ArabiaSaudita: Country = {
  id: "saudi-arabia",
  slug: "arabia-saudita",
  name: " Saudita de Futebol",
  shortName: "Arábia Saudita",
  flag: "🇸🇦",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 19,
  wins: 4,
  goals: 14,
  history:
    "A Seleção Saudita de Futebol, gerida pela Federação Saudita de Futebol (SAFF) e amplamente conhecida como 'Os Falcões Verdes', é uma das potências mais tradicionais, vitoriosas e influentes do futebol asiático. Tricampeã da Copa da Ásia (1984, 1988 e 1996), a equipe marcou sua estreia em Copas do Mundo da FIFA em 1994, nos Estados Unidos, com uma campanha histórica rumo às oitavas de final embalada pelo golaço antológico de Saeed Al-Owairan. Em 2022, no Catar, a Arábia Saudita chocou o planeta ao protagonizar uma das maiores zebras da história das Copas ao derrotar a futura campeã Argentina por 2 a 1 na estreia. Caracterizada tradicionalmente por um futebol de refino técnico, passes curtos e enorme paixão, a seleção passou a viver uma nova era tática impulsionada pelo maciço investimento e desenvolvimento da liga local (Saudi Pro League). Atualmente sob o comando do prestigiado técnico Roberto Mancini, os Falcões Verdes combinam a forte química coletiva de atletas acostumados a atuar juntos com a ambição de se consolidar de vez no cenário de elite global do ciclo de 2026, de olho também na preparação como sede da Copa do Mundo de 2034.",
  theme: {
    primary: "#006C35",
    secondary: "#FFFFFF",
    accent: "#000000",
  },
  coach: {
    name: "Roberto Mancini",
    nationality: "Italiana",
    since: 2023,
  },
  players:SA,
  timeline: [
    {
      year: 1956,
      event: "Fundação oficial da Federação Saudita de Futebol (SAFF) na capital Riade.",
    },
    {
      year: 1957,
      event:
        "Afiliação oficial da federação nacional junto à FIFA e à Confederação Asiática de Futebol (AFC).",
    },
    {
      year: 1984,
      event:
        "Estreia monumental na Copa da Ásia, conquistando seu primeiro título inédito ao bater a China na final em Singapura.",
    },
    {
      year: 1988,
      event:
        "Sagra-se bicampeã da Copa da Ásia após derrotar a Coreia do Sul nos pênaltis em Doha.",
    },
    {
      year: 1994,
      event:
        "Estreia histórica em Copas do Mundo da FIFA nos EUA, alcançando as oitavas de final com gol antológico de Saeed Al-Owairan contra a Bélgica.",
    },
    {
      year: 1996,
      event:
        "Ergue o tricampeonato da Copa da Ásia jogando nos Emirados Árabes Unidos ao superar os donos da casa na grande decisão.",
    },
    {
      year: 2006,
      event:
        "Encerra seu primeiro grande ciclo de estabilidade global ao carimbar sua quarta participação consecutiva em Copas do Mundo.",
    },
    {
      year: 2022,
      event:
        "Choca o mundo na Copa do Mundo do Catar ao vencer de virada a poderosa e futura campeã Argentina por 2 a 1 na rodada de abertura.",
    },
    {
      year: 2023,
      event:
        "Anuncia a bombástica contratação do técnico campeão europeu Roberto Mancini para liderar um projeto revolucionário rumo a 2026 e 2034.",
    },
  ],
};
