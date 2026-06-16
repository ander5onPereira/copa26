import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { PY } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "PY"

export const Paraguai: Country = {
  id: "paraguay",
  slug: "paraguai",
  name: " Paraguaia de Futebol",
  shortName: "Paraguai",
  flag: "🇵🇾",
  flagCode: flagCode,
  continent: "América do Sul",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 27,
  wins: 7,
  goals: 30,
  history:
    "A Seleção Paraguaia de Futebol, gerida pela Associação Paraguaia de Futebol (APF) e conhecida popularmente como 'La Albirroja', possui uma identidade inconfundível baseada na garra, na resiliência psicológica e em uma lendária escola de solidez defensiva. Bicampeão da Copa América (1953 e 1979), o Paraguai viveu o período de maior consistência de sua história entre 1998 e 2010, quando se classificou para quatro Copas do Mundo consecutivas. O ápice dessa era ocorreu na África do Sul, em 2010, ao alcançar as quartas de final de forma inédita e travar um duelo épico contra a futura campeã Espanha. Após um período de entressafra e ausência nos últimos mundiais, a seleção recuperou sua essência combativa e competitiva sob o comando tático do argentino Gustavo Alfaro. Adotando um modelo de jogo de forte compactação, marcação asfixiante e transições cirúrgicas, o Paraguai voltou a ser um adversário temido no continente, conquistando vitórias expressivas contra potências regionais e firmando-se como forte candidato às vagas para a Copa do Mundo da FIFA de 2026.",
  theme: {
    primary: "#D52B1E",
    secondary: "#FFFFFF",
    accent: "#0038A8",
  },
  coach: {
    name: "Gustavo Alfaro",
    nationality: "Argentina",
    since: 2024,
  },
  players:PY,
  timeline: [
    {
      year: 1906,
      event: "Fundação oficial da Liga Paraguaia de Futebol, precursora da atual APF.",
    },
    {
      year: 1925,
      event: "Afiliação oficial da federação nacional junto à FIFA e à CONMEBOL.",
    },
    {
      year: 1930,
      event: "Participação na edição inaugural da Copa do Mundo da FIFA realizada no Uruguai.",
    },
    {
      year: 1953,
      event:
        "Conquista seu primeiro título inédito da Copa América ao derrotar o Brasil na final em Lima.",
    },
    {
      year: 1979,
      event:
        "Ergue o bicampeonato da Copa América após vencer a seleção do Chile em uma emocionante decisão em três jogos.",
    },
    {
      year: 1998,
      event:
        "Retorna aos mundiais na França com a lendária geração de José Luis Chilavert, caindo nas oitavas para a futura campeã no gol de ouro.",
    },
    {
      year: 2004,
      event:
        "Conquista a medalha de prata nos Jogos Olímpicos de Atenas, a maior glória olímpica da história do esporte no país.",
    },
    {
      year: 2010,
      event:
        "Alcança a melhor campanha de sua história em Copas do Mundo ao atingir as quartas de final na África do Sul.",
    },
    {
      year: 2011,
      event:
        "Chega à final da Copa América na Argentina demonstrando enorme resiliência defensiva e espírito competitivo.",
    },
    {
      year: 2024,
      event:
        "Anuncia a contratação do técnico Gustavo Alfaro, iniciando uma arrancada histórica de recuperação nas Eliminatórias.",
    },
  ],
};
