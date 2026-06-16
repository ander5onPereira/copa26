import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { US } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "US"

export const EUA: Country = {
  id: "united-states",
  slug: "estados-unidos",
  name: " Estados-Unidense de Futebol",
  shortName: "Estados Unidos",
  flag: "🇺🇸",
  flagCode: flagCode,
  continent: "América do Norte, Central e Caribe",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 37,
  wins: 9,
  goals: 40,
  history:
    "A Seleção de Futebol dos Estados Unidos, conhecida popularmente como 'The Stars & Stripes', possui uma trajetória rica em crescimento e consolidação no cenário esportivo internacional. Um dos países pioneiros na história das Copas do Mundo da FIFA, os norte-americanos alcançaram a terceira colocação na edição inaugural em 1930, no Uruguai, seu melhor resultado histórico. Após décadas de menor visibilidade, o esporte passou por uma revolução estrutural definitiva a partir de 1994, quando o país sediou o Mundial e despertou uma paixão massiva pelo 'soccer'. Desde então, os Estados Unidos tornaram-se uma potência incontestável na CONCACAF, conquistando múltiplos títulos da Copa Ouro e da Liga das Nações. Caracterizada tradicionalmente por sua impressionante preparação atlética, entrega física e espírito coletivo competitivo, a seleção evoluiu imensamente na qualidade técnica de seus atletas nas últimas gerações. Sob o comando estratégico do renomado treinador Mauricio Pochettino, a equipe moldou uma identidade tática baseada em intensidade, pressão alta e transições ofensivas velozes. Contando com uma safra de jogadores jovens de nível internacional que atuam nos principais clubes das ligas de elite europeias, os Estados Unidos chegam focados e consolidados para fazer história como um dos países anfitriões da Copa do Mundo da FIFA de 2026.",
  theme: {
    primary: "#0A1C2A",
    secondary: "#FFFFFF",
    accent: "#CC0000",
  },
  coach: {
    name: "Mauricio Pochettino",
    nationality: "Argentina",
    since: 2024,
  },
  players:US,
  timeline: [
    {
      year: 1913,
      event:
        "Fundação oficial da Federação de Futebol dos Estados Unidos (USSF) e filiação à FIFA.",
    },
    {
      year: 1930,
      event:
        "Participação na primeira Copa do Mundo no Uruguai, alcançando a histórica terceira colocação geral.",
    },
    {
      year: 1950,
      event:
        "Protagoniza um dos maiores épicos dos mundiais ao vencer a poderosa Inglaterra por 1 a 0 na Copa do Mundo realizada no Brasil.",
    },
    {
      year: 1991,
      event:
        "Conquista a edição inaugural da Copa Ouro da CONCACAF jogando em território nacional.",
    },
    {
      year: 1994,
      event:
        "Os Estados Unidos sediam a Copa do Mundo da FIFA pela primeira vez, alcançando a fase de oitavas de final.",
    },
    {
      year: 2002,
      event:
        "Realiza sua melhor campanha na era moderna das Copas do Mundo ao chegar às quartas de final na Coreia do Sul e Japão.",
    },
    {
      year: 2009,
      event:
        "Surpreende o mundo ao eliminar a badalada Espanha e alcançar o vice-campeonato da Copa das Confederações da FIFA na África do Sul.",
    },
    {
      year: 2021,
      event:
        "Conquista o título da primeira edição histórica da Liga das Nações da CONCACAF derrotando o rival México.",
    },
    {
      year: 2024,
      event:
        "Anúncio oficial do técnico argentino Mauricio Pochettino para comandar a equipe rumo ao ciclo do torneio mundial.",
    },
  ],
};
