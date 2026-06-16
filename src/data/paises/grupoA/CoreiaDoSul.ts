import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { KR } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "KR"

export const CoreiaDoSul: Country = {
  id: "south-korea",
  slug: "coreia-do-sul",
  name: " Sul-Coreana de Futebol",
  shortName: "Coreia do Sul",
  flag: "🇰🇷",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances:  getAppearances(flagCode) || 0,
  matchesPlayed: 38,
  wins: 7,
  goals: 39,
  history:
    "A Seleção Sul-Coreana de Futebol, gerida pela Associação de Futebol da Coreia (KFA) e conhecida mundialmente como 'Os Tigres da Ásia', é a equipe com a tradição mais sólida e o maior número de participações consecutivas do continente asiático em Copas do Mundo da FIFA. O país chocou o planeta em 2002 ao sediar o Mundial em conjunto com o Japão e realizar uma campanha lendária e histórica, alcançando a quarta colocação sob a batuta de Guus Hiddink. No cenário continental, a Coreia do Sul foi a primeira campeã da história da Copa da Ásia, ostentando dois títulos (1956 e 1960). Caracterizada historicamente por uma impressionante resistência física, velocidade devastadora nos contra-ataques, disciplina tática e uma entrega coletiva incansável, a seleção passou por processos de reformulação técnica. Liderada em campo pelo craque de impacto global Son Heung-min e contando com uma forte safra de atletas que atuam nos principais eixos do futebol europeu, a Coreia do Sul chega estável e consolidada no ciclo de 2026 para carimbar sua décima segunda participação em mundiais.",
  theme: {
    primary: "#E4002B",
    secondary: "#FFFFFF",
    accent: "#00205B",
  },
  coach: {
    name: "Hong Myung-bo",
    nationality: "Sul-Coreana",
    since: 2024,
  },
  players: KR,
  timeline: [
    {
      year: 1928,
      event: "Fundação oficial da Associação de Futebol da Coreia (KFA) em Seul.",
    },
    {
      year: 1948,
      event:
        "Afiliada oficialmente como membro internacional da FIFA após a fundação da república.",
    },
    {
      year: 1954,
      event:
        "Estreia histórica em Copas do Mundo da FIFA na edição realizada na Suíça, sendo a primeira nação asiática independente a alcançar o torneio na era moderna.",
    },
    {
      year: 1956,
      event:
        "Sagra-se a primeira campeã da história da Copa da Ásia na edição inaugural realizada em Hong Kong.",
    },
    {
      year: 1960,
      event:
        "Ergue o bicampeonato da Copa da Ásia de forma consecutiva jogando diante de sua torcida.",
    },
    {
      year: 1986,
      event:
        "Classifica-se para a Copa do Mundo do México, iniciando uma sequência ininterrupta e recordista de participações no continente asiático.",
    },
    {
      year: 2002,
      event:
        "Sedia a Copa do Mundo em conjunto com o Japão e assombra o planeta ao eliminar Itália e Espanha, alcançando uma histórica quarta colocação geral.",
    },
    {
      year: 2018,
      event:
        "Protagoniza o 'Milagre de Kazan' na Copa do Mundo da Rússia ao derrotar e eliminar a então campeã mundial Alemanha por 2 a 0 na fase de grupos.",
    },
    {
      year: 2022,
      event:
        "Garante uma classificação emocionante para as oitavas de final da Copa do Mundo no Catar após vencer a seleção de Portugal de virada.",
    },
    {
      year: 2024,
      event:
        "A lenda nacional Hong Myung-bo assume o comando técnico para capitanear o projeto de transição e estabilidade rumo às Eliminatórias de 2026.",
    },
  ],
};
