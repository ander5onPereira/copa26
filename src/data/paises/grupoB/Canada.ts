import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CA } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CA"
export const Canada: Country = {
  id: "canada",
  slug: "canada",
  name: " Canadense de Futebol",
  shortName: "Canadá",
  flag: "🇨🇦",
  flagCode: flagCode,
  continent: "América do Norte, Central e Caribe",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances:  getAppearances(flagCode) || 0,
  matchesPlayed: 6,
  wins: 0,
  goals: 2,
  history:
    "A Seleção Canadense de Futebol, governada pela Associação Canadense de Futebol (Canada Soccer) e apelidada de 'Les Rouges' (Os Vermelhos), vive o período mais glorioso e revolucionário de toda a sua história desportiva. Após passar décadas sob a sombra do hóquei no gelo e registrar apenas uma participação em Copas do Mundo em 1986, o país estruturou uma geração dourada no século XXI. Liderado por atletas de padrão técnico internacional que atuam nos principais eixos do futebol europeu, o Canadá assombrou o continente ao terminar as Eliminatórias da CONCACAF na primeira colocação geral para o Mundial de 2022. O maior salto competitivo da história da seleção consolidou-se recentemente sob a batuta tática do renomado treinador norte-americano Jesse Marsch. Apresentando um modelo de jogo fascinante pautado em altíssima intensidade física, compactação tática agressiva e transições em velocidade de elite pelos lados do campo, o Canadá alcançou as semifinais de forma inédita em sua primeira participação na Copa América em 2024. Atuando como uma das três nações anfitriãs históricas da Copa do Mundo da FIFA de 2026, a seleção canadense chega consolidada, respeitada internacionalmente e empurrada por uma torcida fervorosa para buscar sua primeira vitória e avançar às fases eliminatórias do torneio mundial.",
  theme: {
    primary: "#DA291C",
    secondary: "#FFFFFF",
    accent: "#000000",
  },
  coach: {
    name: "Jesse Marsch",
    nationality: "Norte-americana",
    since: 2024,
  },
  players: CA,
  timeline: [
    {
      year: 1912,
      event: "Fundação oficial da Associação Canadense de Futebol (Canada Soccer).",
    },
    {
      year: 1913,
      event: "Filiação da federação nacional junto à FIFA como membro oficial internacional.",
    },
    {
      year: 1985,
      event:
        "Conquista o Campeonato da CONCACAF de forma inédita ao derrotar a Jamaica na rodada decisiva.",
    },
    {
      year: 1986,
      event:
        "Estreia histórica em Copas do Mundo da FIFA na edição realizada em território mexicano.",
    },
    {
      year: 2000,
      event:
        "Ergue o troféu histórico da Copa Ouro da CONCACAF de forma surpreendente ao vencer a Colômbia na grande final.",
    },
    {
      year: 2021,
      event:
        "Alcança a fase semifinal da Copa Ouro da CONCACAF apresentando grande futebol coletivo.",
    },
    {
      year: 2022,
      event:
        "Retorna à Copa do Mundo da FIFA após um jejum de 36 anos, terminando as Eliminatórias na liderança continental.",
    },
    {
      year: 2024,
      event:
        "Estreia como convidado na Copa América sob o comando de Jesse Marsch e alcança uma histórica quarta colocação geral.",
    },
  ],
};
