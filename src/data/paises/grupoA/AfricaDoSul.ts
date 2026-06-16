import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { ZA } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode="ZA"
export const AfricaDoSul: Country = {
  id: "south-africa",
  slug: "africa-do-sul",
  name: " Sul-Africana de Futebol",
  shortName: "África do Sul",
  flag: "🇿🇦",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 9,
  wins: 2,
  goals: 11,
  history:
    "A Seleção Sul-Africana de Futebol, gerida pela Associação Sul-Africana de Futebol (SAFA) e carinhosamente apelidada de 'Bafana Bafana' (Garotos, Garotos), possui uma trajetória profundamente entrelaçada com a história política e social de seu país. Após décadas de isolamento internacional devido ao regime do Apartheid, a seleção retornou triunfante nos anos 1990, conquistando de forma monumental a Copa das Nações Africanas (CAN) de 1996 em solo natal, sob o olhar atento de Nelson Mandela. Em 2010, o país fez história ao se tornar a primeira nação africana a sediar uma Copa do Mundo, com o golaço de Siphiwe Tshabalala na abertura tornando-se um marco eterno do esporte. Tradicionalmente caracterizada por um futebol de muita ginga, passes curtos e criatividade técnica, a equipe recuperou seu protagonismo sob o comando do técnico belga Hugo Broos. Apostando em uma base altamente entrosada de atletas que atuam no gigante local Mamelodi Sundowns, a África do Sul conquistou o terceiro lugar na CAN de 2024 e entra firme no ciclo rumo ao Mundial de 2026.",
  theme: {
    primary: "#FFB81C",
    secondary: "#FFFFFF",
    accent: "#007A4B",
  },
  coach: {
    name: "Hugo Broos",
    nationality: "Belga",
    since: 2021,
  },
  players: ZA,
  timeline: [
    {
      year: 1991,
      event:
        "Fundação da moderna SAFA e fim oficial do banimento da FIFA imposto devido ao Apartheid.",
    },
    {
      year: 1992,
      event:
        "Disputa sua primeira partida internacional oficial pós-isolamento, vencendo Camarões por 1 a 0.",
    },
    {
      year: 1996,
      event:
        "Sedia e conquista de forma inédita e histórica a Copa das Nações Africanas (CAN), unificando o país através do esporte.",
    },
    {
      year: 1998,
      event: "Estreia oficialmente na Copa do Mundo da FIFA, na edição realizada na França.",
    },
    {
      year: 2002,
      event:
        "Realiza boa campanha na Copa do Mundo da Coreia e Japão, conquistando sua primeira vitória em mundiais ao bater a Eslovênia por 1 a 0.",
    },
    {
      year: 2009,
      event:
        "Sedia a Copa das Confederações da FIFA, alcançando uma grande semifinal contra a Seleção Brasileira.",
    },
    {
      year: 2010,
      event:
        "África do Sul sedia de forma histórica a primeira Copa do Mundo no continente africano, batendo a França na fase de grupos.",
    },
    {
      year: 2024,
      event:
        "Surpreende o continente com exibições brilhantes do goleiro Ronwen Williams nos pênaltis, conquistando a medalha de bronze na CAN.",
    },
  ],
};
