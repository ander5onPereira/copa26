import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { HT } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "HT"

export const Haiti: Country = {
  id: "haiti",
  slug: "haiti",
  name: " Haitiana de Futebol",
  shortName: "Haiti",
  flag: "🇭🇹",
  flagCode: flagCode,
  continent: "América do Norte, Central e Caribe",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 3,
  wins: 0,
  goals: 2,
  history:
    "A Seleção Haitiana de Futebol, gerida pela Federação Haitiana de Futebol (FHF) e apelidada de 'Les Grenadiers' (Os Granadeiros), possui uma das histórias mais ricas, pioneiras e resilientes do futebol caribenho. O ápice absoluto do esporte no país ocorreu na década de 1970, quando o Haiti chocou o continente ao conquistar o Campeonato da CONCACAF de 1973 e garantir a classificação inédita para a Copa do Mundo da FIFA de 1974, na Alemanha Ocidental. Naquela edição, o atacante Emmanuel Sanon imortalizou seu nome na história dos mundiais ao quebrar a mítica invencibilidade do goleiro italiano Dino Zoff. Após períodos de enorme dificuldade institucional e social provocados por desastres naturais no país, o futebol haitiano ressurgiu como um símbolo inabalável de orgulho e união nacional no século XXI. Caracterizada tradicionalmente por atletas de impressionante vigor físico, velocidade explosiva e técnica refinada forjada nas comunidades locais e na diáspora europeia, a seleção passou por uma sólida estruturação tática. Sob o comando técnico do francês Sébastien Migné, o Haiti combina a experiência de jogadores que atuam em ligas competitivas internacionais com uma mentalidade altamente combativa, chegando ao ciclo de 2026 focada em brigar firmemente por uma vaga histórica de retorno ao Mundial.",
  theme: {
    primary: "#002060",
    secondary: "#FFFFFF",
    accent: "#D62027",
  },
  coach: {
    name: "Sébastien Migné",
    nationality: "Francesa",
    since: 2024,
  },
  players: HT,
  timeline: [
    {
      year: 1904,
      event: "Fundação oficial da Federação Haitiana de Futebol (FHF) na capital Porto Príncipe.",
    },
    {
      year: 1925,
      event:
        "Realiza sua primeira partida internacional oficial registrada contra a seleção da Jamaica.",
    },
    {
      year: 1934,
      event:
        "Filia-se oficialmente à FIFA, participando de suas primeiras eliminatórias para a Copa do Mundo.",
    },
    {
      year: 1957,
      event:
        "Conquista o título da histórica Copa CCCF, consagrando-se como a melhor seleção da região da América Central e Caribe na época.",
    },
    {
      year: 1973,
      event:
        "Sedia e conquista de forma invicta o Campeonato da CONCACAF, garantindo a inédita e histórica vaga na Copa do Mundo.",
    },
    {
      year: 1974,
      event:
        "Estreia na Copa do Mundo da FIFA na Alemanha Ocidental, marcando gols históricos contra a Itália e a Argentina.",
    },
    {
      year: 2007,
      event:
        "Ergue o troféu inédito da Copa das Nações do Caribe ao derrotar a seleção de Trinidad e Tobago na grande final.",
    },
    {
      year: 2019,
      event:
        "Realiza uma campanha monumental e emocionante na Copa Ouro da CONCACAF, eliminando o Canadá e alcançando a fase semifinal.",
    },
    {
      year: 2024,
      event:
        "Anúncio oficial do experiente técnico Sébastien Migné para comandar a reestruturação tática rumo às Eliminatórias de 2026.",
    },
  ],
};
