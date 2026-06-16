import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { FR } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "FR"

export const Franca: Country = {
  id: "france",
  slug: "franca",
  name: "Francesa de Futebol",
  shortName: "França",
  flag: "🇫🇷",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 2,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 73,
  wins: 39,
  goals: 136,
  history:
    "A Seleção Francesa de Futebol, conhecida mundialmente como 'Les Bleus', é uma das maiores potências do futebol moderno. Fundada em 1904, a equipe francesa teve momentos de destaque ao longo do século XX, com a geração de Michel Platini nos anos 1980, mas foi em 1998 que alcançou a glória máxima. Jogando em casa e liderada por Zinedine Zidane, a França conquistou sua primeira Copa do Mundo ao derrotar o Brasil na final. Duas décadas depois, em 2018, na Rússia, os franceses alcançaram o bicampeonato mundial com uma equipe jovem e extremamente talentosa, comandada por Didier Deschamps e brilhando com o jovem Kylian Mbappé. A França também se destaca pelo seu forte histórico na Eurocopa e na UEFA Nations League, além de ser reconhecida internacionalmente por possuir uma das categorias de base mais prolíficas do planeta, exportando craques de nível mundial continuamente. Caracterizada por um estilo de jogo tático, físico e de transições em velocidade máxima, a seleção francesa mantém-se firmemente no topo do futebol global, entrando como uma das principais favoritas para a disputa da Copa do Mundo da FIFA de 2026.",
  theme: {
    primary: "#002395",
    secondary: "#FFFFFF",
    accent: "#ED2939",
  },
  coach: {
    name: "Didier Deschamps",
    nationality: "Francesa",
    since: 2012,
  },
  players: FR,
  timeline: [
    {
      year: 1904,
      event:
        "Fundação oficial da Seleção Francesa de Futebol e disputa de sua primeira partida internacional contra a Bélgica.",
    },
    {
      year: 1930,
      event:
        "Participação na primeira Copa do Mundo da história no Uruguai, marcando o primeiro gol do torneio com Lucien Laurent.",
    },
    {
      year: 1958,
      event:
        "Alcança o terceiro lugar na Copa do Mundo da Suécia, com Just Fontaine estabelecendo o recorde histórico de 13 gols em uma única edição.",
    },
    {
      year: 1984,
      event:
        "Conquista do primeiro grande título de sua história ao vencer a Eurocopa em casa, sob a liderança do craque Michel Platini.",
    },
    {
      year: 1998,
      event:
        "Consagra-se Campeã do Mundo pela primeira vez na história ao sediar o torneio e golear o Brasil por 3 a 0 na grande final.",
    },
    {
      year: 2000,
      event:
        "Conquista o bicampeonato da Eurocopa com um gol de ouro histórico contra a Itália na final.",
    },
    {
      year: 2006,
      event:
        "Chega à final da Copa do Mundo na Alemanha, terminando com o vice-campeonato após disputa de pênaltis contra a Itália.",
    },
    {
      year: 2018,
      event:
        "Ganha o Bicampeonato Mundial na Rússia com uma grande campanha, superando a Croácia na final por 4 a 2.",
    },
    {
      year: 2021,
      event:
        "Conquista o título inédito da UEFA Nations League ao derrotar a Espanha na partida decisiva.",
    },
    {
      year: 2022,
      event:
        "Alcança o vice-campeonato na Copa do Mundo do Catar após uma final lendária e disputa por pênaltis contra a Argentina.",
    },
  ],
};
