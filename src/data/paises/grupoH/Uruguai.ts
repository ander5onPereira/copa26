import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { UY } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "UY"

export const Uruguai: Country = {
  id: "uruguay",
  slug: "uruguai",
  name: " Uruguaia de Futebol",
  shortName: "Uruguai",
  flag: "🇺🇾",
  flagCode: flagCode,
  continent: "América do Sul",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 59,
  wins: 25,
  goals: 89,
  history:
    "A Seleção Uruguaia de Futebol, conhecida mundialmente como 'La Celeste', ostenta uma das camisas mais pesadas e gloriosas do esporte global. Pioneiro no futebol mundial, o Uruguai dominou as primeiras décadas do século XX conquistando duas medalhas de ouro olímpicas com status de mundiais e sediando e vencendo a primeira Copa do Mundo da FIFA em 1930. Em 1950, protagonizou o maior feito da história das Copas ao derrotar o Brasil em um Maracanã lotado, evento eternizado como o 'Maracanazo', garantindo seu bicampeonato mundial. A essência do futebol uruguaio é historicamente definida pela 'Garra Charrúa', uma combinação inabalável de determinação mística, entrega física absoluta e solidez defensiva intransponível. Após um período de entressafra, a seleção reencontrou o protagonismo no século XXI sob o comando de Óscar Tabárez, revelando atacantes lendários como Diego Forlán, Luis Suárez e Edinson Cavani. Atualmente comandada pelo estrategista argentino Marcelo Bielsa, a equipe passou por uma profunda modernização tática, unindo a clássica combatividade a um estilo de jogo contemporâneo baseado em altíssima intensidade, pressão asfixiante e transições em velocidade máxima. Contando com uma nova geração que brilha nos principais gramados europeus, o Uruguai chega consolidado como um concorrente temível rumo à Copa do Mundo de 2026.",
  theme: {
    primary: "#43A1D5",
    secondary: "#FFFFFF",
    accent: "#000000",
  },
  coach: {
    name: "Marcelo Bielsa",
    nationality: "Argentina",
    since: 2023,
  },
  players: UY,
  timeline: [
    {
      year: 1900,
      event: "Fundação oficial da Associação Uruguaia de Futebol (AUF).",
    },
    {
      year: 1924,
      event:
        "Conquista da medalha de ouro nos Jogos Olímpicos de Paris, encantando a Europa com seu nível técnico.",
    },
    {
      year: 1928,
      event:
        "Bicampeonato olímpico conquistado em Amsterdã, consolidando a soberania uruguaia antes da era das Copas.",
    },
    {
      year: 1930,
      event:
        "Sedia a primeira Copa do Mundo da FIFA da história e consagra-se campeão ao vencer a Argentina na final em Montevidéu.",
    },
    {
      year: 1950,
      event:
        "Conquista o bicampeonato mundial ao derrotar o Brasil de virada por 2 a 1 no Maracanã, no feito conhecido como Maracanazo.",
    },
    {
      year: 1954,
      event:
        "Alcança a quarta colocação na Copa do Mundo da Suíça em sua primeira participação em solo europeu.",
    },
    {
      year: 1970,
      event:
        "Realiza grande campanha na Copa do Mundo do México, terminando na quarta colocação geral do torneio.",
    },
    {
      year: 2010,
      event:
        "Retorna às semifinais do Mundial na África do Sul, terminando em quarto lugar com atuação brilhante de Diego Forlán.",
    },
    {
      year: 2011,
      event:
        "Conquista de forma histórica sua 15ª Copa América na Argentina, isolando-se como maior vencedor da época.",
    },
    {
      year: 2024,
      event:
        "Apresenta grande futebol sob comando de Marcelo Bielsa e conquista a terceira colocação na Copa América dos Estados Unidos.",
    },
  ],
};
