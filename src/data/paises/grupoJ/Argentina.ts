import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { AR } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "AR"

export const Argentina: Country = {
  id: "argentina",
  slug: "argentina",
  name: "Argentina de Futebol",
  shortName: "Argentina",
  flag: "🇦🇷",
  flagCode: flagCode,
  continent: "América do Sul",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 3,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 88,
  wins: 49,
  goals: 152,
  history:
    "A Seleção Argentina de Futebol é uma das equipes mais tradicionais e vitoriosas do futebol mundial. Conhecida como 'La Albiceleste', a equipe possui uma rica história marcada por jogadores lendários, paixão fervorosa e rivalidades históricas. O país conquistou sua primeira Copa do Mundo em 1978, jogando em casa, sob o comando de Mario Kempes. Em 1986, no México, a Argentina alcançou o bicampeonato mundial com uma das exibições individuais mais icônicas da história do esporte, protagonizada por Diego Armando Maradona. Após décadas de bater na trave, incluindo o vice-campeonato em 2014, a consagração máxima da era moderna veio na Copa do Mundo de 2022 no Catar. Liderada por Lionel Messi, a seleção conquistou o tricampeonato em uma das finais mais emocionantes de todos os tempos contra a França. Além do sucesso na Copa do Mundo, a Argentina é uma das maiores vencedoras da história da Copa América, dividindo a hegemonia continental com o Uruguai. A seleção se destaca por revelar constantemente talentos técnicos de nível mundial, mantendo um estilo de jogo caracterizado pela garra e pela extrema habilidade individual, consolidando sua posição no topo do futebol global.",
  theme: {
    primary: "#74ACDF",
    secondary: "#FFFFFF",
    accent: "#F6B426",
  },
  coach: {
    name: "Lionel Scaloni",
    nationality: "Argentina",
    since: 2018,
  },
  players: AR,
  timeline: [
    {
      year: 1893,
      event: "Fundação da Associação do Futebol Argentino (AFA), a mais antiga da América do Sul.",
    },
    {
      year: 1930,
      event:
        "Disputa a primeira final da história das Copas do Mundo, terminando com o vice-campeonato frente ao Uruguai.",
    },
    {
      year: 1978,
      event:
        "Conquista a sua primeira Copa do Mundo jogando em casa, vencendo a Holanda na grande final.",
    },
    {
      year: 1986,
      event:
        "Ganha o bicampeonato mundial no México sob o brilho eterno de Diego Maradona e seus gols históricos.",
    },
    {
      year: 1990,
      event:
        "Alcança a final da Copa do Mundo na Itália, terminando com o vice-campeonato contra a Alemanha.",
    },
    {
      year: 2014,
      event:
        "Chega à final da Copa do Mundo no Brasil, sendo derrotada na prorrogação pela Alemanha no Maracanã.",
    },
    {
      year: 2021,
      event:
        "Quebra um jejum de 28 anos sem títulos principais ao vencer o Brasil na final da Copa América no Maracanã.",
    },
    {
      year: 2022,
      event:
        "Consagra-se Tricampeã do Mundo na Copa do Mundo do Catar após vencer a França nos pênaltis na melhor final da história.",
    },
    {
      year: 2024,
      event:
        "Conquista o bicampeonato consecutivo da Copa América nos Estados Unidos, consolidando sua dinastia mundial.",
    },
  ],
};
