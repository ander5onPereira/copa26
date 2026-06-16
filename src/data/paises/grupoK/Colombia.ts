import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CO } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CO"

export const Colombia: Country = {
  id: "colombia",
  slug: "colombia",
  name: " Colombiana de Futebol",
  shortName: "Colômbia",
  flag: "🇨🇴",
  flagCode: flagCode,
  continent: "América do Sul",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 22,
  wins: 9,
  goals: 32,
  history:
    "A Seleção Colombiana de Futebol, gerida pela Federação Colombiana de Futebol (FCF) e conhecida mundialmente como 'Los Cafeteros', é uma das equipes mais técnicas, talentosas e carismáticas do continente sul-americano. O país viveu uma era romântica inesquecível na década de 1990 sob a batuta de Carlos Valderrama e Freddy Rincón, mas atingiu seu ápice estatístico na Copa do Mundo da FIFA de 2014, no Brasil, ao alcançar de forma brilhante as quartas de final com o artilheiro James Rodríguez. No cenário continental, a maior glória da Colômbia consolidou-se em 2001, quando conquistou a Copa América de forma invicta e sem sofrer um único gol jogando diante de sua torcida. Caracterizada historicamente pelo futebol de passes curtos e refinados, ginga e muita criatividade, a seleção passou por uma fantástica revolução competitiva sob o comando tático do argentino Néstor Lorenzo. Apresentando um modelo de jogo moderno, caracterizado por transições verticais devastadoras, forte intensidade física e agressividade pelos lados do campo, a Colômbia alcançou a grande final da Copa América em 2024. Impulsionada por uma invencibilidade histórica e uma nova safra de craques mundiais, a equipe chega ao ciclo de 2026 consolidada como uma das forças mais temidas das Eliminatórias Sul-Americanas.",
  theme: {
    primary: "#FCD116",
    secondary: "#003893",
    accent: "#CE1126",
  },
  coach: {
    name: "Néstor Lorenzo",
    nationality: "Argentina",
    since: 2022,
  },
  players: CO,
  timeline: [
    {
      year: 1924,
      event: "Fundação oficial da Federação Colombiana de Futebol (FCF) na cidade de Barranquilla.",
    },
    {
      year: 1936,
      event: "Afiliada oficialmente como membro internacional da FIFA e da CONMEBOL.",
    },
    {
      year: 1962,
      event:
        "Estreia histórica em Copas do Mundo da FIFA na edição do Chile, empatando em 4 a 4 com a poderosa União Soviética.",
    },
    {
      year: 1990,
      event:
        "Retorna ao Mundial após 28 anos e alcança as oitavas de final na Itália com uma geração de futebol vistoso.",
    },
    {
      year: 1993,
      event:
        "Aplica uma goleada histórica de 5 a 0 sobre a Argentina em Buenos Aires pelas Eliminatórias da Copa do Mundo.",
    },
    {
      year: 2001,
      event:
        "Conquista seu maior título ao erguer a Copa América de forma invicta e sem sofrer gols jogando em casa.",
    },
    {
      year: 2014,
      event:
        "Alcança a melhor campanha de sua história em Copas do Mundo ao chegar às quartas de final no Brasil com James Rodríguez artilheiro.",
    },
    {
      year: 2024,
      event:
        "Sob o comando de Néstor Lorenzo, quebra o recorde histórico de invicta da seleção e atinge a final da Copa América nos Estados Unidos.",
    },
  ],
};
