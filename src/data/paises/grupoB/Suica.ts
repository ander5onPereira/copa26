import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CH } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CH"

export const Suica: Country = {
  id: "switzerland",
  slug: "suica",
  name: " Suíça de Futebol",
  shortName: "Suíça",
  flag: "🇨🇭",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances:  getAppearances(flagCode) || 0,
  matchesPlayed: 41,
  wins: 14,
  goals: 55,
  history:
    "A Seleção Suíça de Futebol, gerida pela Associação Suíça de Futebol (ASF) e apelidada de 'Nati', é amplamente reconhecida como uma das equipes mais consistentes, organizadas e taticamente competitivas do cenário europeu. Com uma sólida infraestrutura de desenvolvimento de atletas que integra com maestria a diversidade cultural do país, a Suíça consolidou sua presença nas fases eliminatórias das grandes competições internacionais no século XXI. Seus melhores registros históricos em Copas do Mundo datam das edições de 1934, 1938 e de 1954, esta última disputada em solo helvético, ocasiões em que alcançou as quartas de final da competição. Caracterizada historicamente por uma organização defensiva intransponível e disciplina tática coletiva rigorosa, a equipe evoluiu consideravelmente nos últimos anos sob o comando técnico de Murat Yakin. A seleção incorporou ao seu repertório um futebol de posse de bola vertical e transições rápidas e qualificadas. Protagonizando vitórias de grande expressão contra gigantes continentais na Eurocopa, a experiente e resiliente equipe suíça, liderada por atletas de prestígio no futebol de elite global, chega ao ciclo de 2026 afirmada como uma oponente altamente perigosa para qualquer adversário mundial.",
  theme: {
    primary: "#D52B1E",
    secondary: "#FFFFFF",
    accent: "#A6192E",
  },
  coach: {
    name: "Murat Yakin",
    nationality: "Suíça",
    since: 2021,
  },
  players: CH,
  timeline: [
    {
      year: 1895,
      event: "Fundação oficial da Associação Suíça de Futebol (ASF) na cidade de Olten.",
    },
    {
      year: 1904,
      event: "Participa ativamente como uma das sete federações fundadoras da FIFA em Paris.",
    },
    {
      year: 1924,
      event:
        "Conquista a medalha de prata nos Jogos Olímpicos de Paris, seu principal feito no período pré-Copas.",
    },
    {
      year: 1934,
      event:
        "Estreia em Copas do Mundo na Itália, alcançando de forma inédita as quartas de final do torneio.",
    },
    {
      year: 1954,
      event:
        "A Suíça sedia a Copa do Mundo da FIFA e alcança as quartas de final na melhor campanha em casa.",
    },
    {
      year: 2006,
      event:
        "Campanha histórica no Mundial da Alemanha, sendo eliminada nas oitavas sem sofrer um único gol no torneio.",
    },
    {
      year: 2021,
      event:
        "Elimina a campeã mundial França e alcança as quartas de final da Eurocopa em feito histórico de superação.",
    },
    {
      year: 2024,
      event:
        "Realiza excelente campanha invicta na fase de grupos da Eurocopa e elimina a tradicional Itália nas oitavas de final.",
    },
  ],
};
