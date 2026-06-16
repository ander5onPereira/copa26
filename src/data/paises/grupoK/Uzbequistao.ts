import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { UZ } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "UZ"

export const Uzbequistao: Country = {
  id: "uzbekistan",
  slug: "uzbequistao",
  name: " Uzbeque de Futebol",
  shortName: "Uzbequistão",
  flag: "🇺🇿",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 0,
  wins: 0,
  goals: 0,
  history:
    "A Seleção Uzbeque de Futebol, gerida pela Associação de Futebol do Uzbequistão (UFA) e conhecida popularmente como 'Os Lobos Brancos', é amplamente considerada a força mais técnica, consistente e estruturada da Ásia Central. Após a dissolução da União Soviética, o país chocou o continente logo em sua primeira competição oficial ao conquistar de forma invicta os Jogos Asiáticos de 1994. No cenário da Copa da Ásia, sua melhor campanha ocorreu em 2011, quando alcançou as semifinais. Caracterizada tradicionalmente por um futebol que alia a força física e a disciplina tática da escola do Leste Europeu com o refino técnico e a criatividade de seus meio-campistas, a seleção passou por processos consistentes de evolução em suas categorias de base. Sob o comando tático do esloveno Srečko Katanec e liderada em campo pelo artilheiro Eldor Shomurodov, a equipe adota um modelo de jogo compacto e vertical. Batendo na trave em diversas eliminatórias anteriores, o Uzbequistão entra no ciclo de 2026 consolidado como um dos favoritos a carimbar uma vaga inédita e histórica na Copa do Mundo da FIFA.",
  theme: {
    primary: "#0099B5",
    secondary: "#FFFFFF",
    accent: "#1EB53A",
  },
  coach: {
    name: "Srečko Katanec",
    nationality: "Eslovena",
    since: 2021,
  },
  players: UZ,
  timeline: [
    {
      year: 1946,
      event:
        "Fundação original da Federação Uzbeque de Futebol sob a administração do sistema soviético.",
    },
    {
      year: 1992,
      event:
        "Disputa sua primeira partida internacional oficial como nação independente após o fim da União Soviética.",
    },
    {
      year: 1994,
      event:
        "Filiação oficial da federação nacional junto à FIFA e à Confederação Asiática de Futebol (AFC).",
    },
    {
      year: 1994,
      event:
        "Choca o continente de forma monumental ao conquistar a medalha de ouro nos Jogos Asiáticos de Hiroshima de forma invicta.",
    },
    {
      year: 2004,
      event:
        "Realiza grande campanha de estreia na fase eliminatória da Copa da Ásia, alcançando as quartas de final.",
    },
    {
      year: 2006,
      event:
        "Protagoniza uma polêmica histórica nas Eliminatórias contra o Bahrein, tendo uma vitória anulada pela FIFA por erro de direito do árbitro.",
    },
    {
      year: 2011,
      event:
        "Alcança o ápice de sua história continental ao terminar na quarta colocação geral da Copa da Ásia disputada no Catar.",
    },
    {
      year: 2014,
      event:
        "Fica a apenas um gol de garantir a classificação direta para o Mundial do Brasil, caindo na repescagem asiática nos pênaltis contra a Jordânia.",
    },
    {
      year: 2024,
      event:
        "Alcança as quartas de final da Copa da Ásia de forma invicta no tempo regulamentar, caindo nos pênaltis diante do campeão e anfitrião Catar.",
    },
  ],
};
