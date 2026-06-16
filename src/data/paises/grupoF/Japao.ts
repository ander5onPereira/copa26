import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { JP } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "JP"

export const Japao: Country = {
  id: "japan",
  slug: "japao",
  name: " Japonesa de Futebol",
  shortName: "Japão",
  flag: "🇯🇵",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 25,
  wins: 7,
  goals: 25,
  history:
    "A Seleção Japonesa de Futebol, gerida pela Associação de Futebol do Japão (JFA) e amplamente conhecida como 'Samurais Azuis', é a maior potência soberana e o projeto de maior sucesso do futebol asiático na era moderna. Maior vencedor da história da Copa da Ásia com quatro títulos, o país revolucionou sua estrutura competitiva a partir da criação da J-League nos anos 1990 e de um planejamento estratégico de longo prazo. Desde sua estreia em Copas do Mundo em 1998, o Japão classificou-se para todas as edições seguintes, alcançando as oitavas de final em quatro oportunidades (2002, 2010, 2018 e 2022). Na Copa do Mundo do Catar, os Samurais Azuis encantaram o planeta ao vencerem de forma histórica as potências Alemanha e Espanha, liderando o 'grupo da morte'. Caracterizada tradicionalmente por um futebol de extraordinária disciplina tática, altíssima velocidade de transição, refino técnico e intensidade coletiva, a equipe comandada por Hajime Moriyasu conta com estrelas que protagonizam o cenário europeu. O Japão chega ao ciclo de 2026 afirmado na elite do esporte e focado em quebrar a barreira das oitavas de final para buscar uma inédita campanha de quartas de final em um Mundial.",
  theme: {
    primary: "#0000FF",
    secondary: "#FFFFFF",
    accent: "#FFD700",
  },
  coach: {
    name: "Hajime Moriyasu",
    nationality: "Japonesa",
    since: 2018,
  },
  players: JP,
  timeline: [
    {
      year: 1921,
      event: "Fundação oficial da Associação de Futebol do Japão (JFA) na capital Tóquio.",
    },
    {
      year: 1929,
      event:
        "Filiação oficial da federação nacional junto à FIFA para ingressar no cenário internacional.",
    },
    {
      year: 1968,
      event:
        "Conquista de forma histórica a medalha de bronze nos Jogos Olímpicos da Cidade do México.",
    },
    {
      year: 1992,
      event:
        "Ergue seu primeiro título inédito da Copa da Ásia jogando em casa, iniciando sua dinastia continental.",
    },
    {
      year: 1998,
      event:
        "Estreia oficialmente na fase final da Copa do Mundo da FIFA na edição realizada na França.",
    },
    {
      year: 2002,
      event:
        "Sedia de forma histórica a primeira Copa do Mundo na Ásia em conjunto com a Coreia do Sul, alcançando as oitavas de final.",
    },
    {
      year: 2011,
      event:
        "Sagra-se tetracampeão da Copa da Ásia no Catar ao bater a Austrália na prorrogação, isolando-se como maior vencedor do torneio.",
    },
    {
      year: 2018,
      event:
        "Faz grande campanha no Mundial da Rússia, travando um duelo épico contra a badalada Bélgica nas oitavas de final.",
    },
    {
      year: 2022,
      event:
        "Choca o mundo no Catar ao liderar seu grupo após vencer as campeãs mundiais Alemanha e Espanha por 2 a 1.",
    },
  ],
};
