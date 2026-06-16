import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { MX } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "MX";

export const Mexico: Country = {
  id: "mexico",
  slug: "mexico",
  name: " Mexicana de Futebol",
  shortName: "México",
  flag: "🇲🇽",
  flagCode: flagCode,
  continent: "América do Norte, Central e Caribe",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 60,
  wins: 17,
  goals: 62,
  history:
    "A Seleção Mexicana de Futebol, conhecida popularmente como 'El Tri', possui uma das trajetórias mais ricas e apaixonantes do futebol mundial. Sendo a força mais dominante da CONCACAF, o México construiu sua história com base em uma imensa paixão popular e uma consistência notável em competições internacionais. O país teve a honra de sediar a Copa do Mundo da FIFA em duas ocasiões históricas, em 1970 e 1986, edições em que alcançou sua melhor marca de sempre ao atingir as quartas de final. No cenário continental, o México ostenta uma hegemonia incontestável com múltiplos títulos da Copa Ouro, além de ter conquistado a Copa das Confederações da FIFA em 1999 diante de sua torcida em um Azteca lotado. Reconhecida por seu estilo de jogo dinâmico, técnico, de posse de bola qualificada e muita intensidade pelos lados do campo, a seleção passou recentemente por ajustes estratégicos em seu comando técnico sob a liderança do experiente Javier Aguirre. Atuando como um dos três países anfitriões do torneio mundial, o México chega consolidado e impulsionado por sua massiva e calorosa torcida para quebrar barreiras históricas no ciclo da Copa do Mundo da FIFA de 2026.",
  theme: {
    primary: "#006847",
    secondary: "#FFFFFF",
    accent: "#CE1126",
  },
  coach: {
    name: "Javier Aguirre",
    nationality: "Mexicana",
    since: 2024,
  },
  players: MX,
  timeline: [
    {
      year: 1922,
      event: "Fundação oficial da Federação Mexicana de Futebol (FMF).",
    },
    {
      year: 1930,
      event:
        "Participação na partida inaugural da primeira Copa do Mundo da FIFA na história, realizada no Uruguai.",
    },
    {
      year: 1965,
      event:
        "Conquista o seu primeiro título oficial do Campeonato da CONCACAF (precursor da Copa Ouro).",
    },
    {
      year: 1970,
      event:
        "O México sedia a Copa do Mundo pela primeira vez e alcança as quartas de final em campanha histórica.",
    },
    {
      year: 1986,
      event:
        "Sedia o Mundial pela segunda vez e repete sua melhor campanha ao atingir a fase de quartas de final sob o brilho de Hugo Sánchez.",
    },
    {
      year: 1993,
      event:
        "Participa como convidado da Copa América pela primeira vez e surpreende ao alcançar o vice-campeonato na Equador.",
    },
    {
      year: 1999,
      event:
        "Conquista seu maior título internacional ao vencer a Copa das Confederações da FIFA derrotando o Brasil na final no Estádio Azteca.",
    },
    {
      year: 2012,
      event:
        "Ganha a medalha de ouro inédita nos Jogos Olímpicos de Londres ao superar a Seleção Brasileira em Wembley.",
    },
    {
      year: 2023,
      event:
        "Ergue seu nono título histórico da Copa Ouro da CONCACAF ao vencer o Panamá na grande final.",
    },
    {
      year: 2024,
      event:
        "Anúncio oficial do retorno de Javier Aguirre para liderar o comando técnico rumo ao ciclo mundialista.",
    },
  ],
};
