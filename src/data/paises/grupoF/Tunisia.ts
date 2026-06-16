import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { TN } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "TN";

export const Tunisia: Country = {
  id: "tunisia",
  slug: "tunisia",
  name: " Tunisiana de Futebol",
  shortName: "Tunísia",
  flag: "🇹🇳",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 18,
  wins: 3,
  goals: 14,
  history:
    "A Seleção Tunisiana de Futebol, gerida pela Federação Tunisiana de Futebol (FTF) e conhecida popularmente como 'As Águias de Cartago', é uma das equipes mais tradicionais, consistentes e taticamente disciplinadas do continente africano. A Tunísia gravou seu nome na história do futebol mundial em 1978, na Argentina, ao se tornar a primeira seleção africana a vencer uma partida em Copas do Mundo da FIFA. No cenário continental, seu ápice absoluto ocorreu em 2004, quando conquistou de forma memorável a Copa das Nações Africanas (CAN) jogando diante de sua fervorosa torcida. Caracterizada historicamente por uma escola de forte organização defensiva, compactação no meio-campo e um jogo coletivo de muita resiliência, a seleção passou recentemente por processos de renovação tática. Mesclando a experiência de atletas que atuam no futebol europeu e nas competitivas ligas do mundo árabe com jovens talentos promissores, a Tunísia entra no ciclo de 2026 focada em manter sua regularidade competitiva e brigar firmemente para carimbar mais um retorno ao palco do Mundial.",
  theme: {
    primary: "#E21121",
    secondary: "#FFFFFF",
    accent: "#000000",
  },
  coach: {
    name: "Kais Yaâkoubi",
    nationality: "Tunisiana",
    since: 2024,
  },
  players: TN,
  timeline: [
    {
      year: 1957,
      event:
        "Fundação oficial da Federação Tunisiana de Futebol (FTF) após a independência do país.",
    },
    {
      year: 1960,
      event:
        "Filiação oficial da federação nacional junto à FIFA e à Confederação Africana de Futebol (CAF).",
    },
    {
      year: 1965,
      event:
        "Sedia a Copa das Nações Africanas (CAN) pela primeira vez e alcança um histórico vice-campeonato.",
    },
    {
      year: 1978,
      event:
        "Faz história na Copa do Mundo da Argentina ao vencer o México por 3 a 1, registrando a primeira vitória de uma seleção africana na história do torneio.",
    },
    {
      year: 1996,
      event:
        "Realiza grande campanha na CAN na África do Sul, alcançando sua segunda final continental.",
    },
    {
      year: 1998,
      event:
        "Retorna à Copa do Mundo da FIFA na França, iniciando uma sequência de três participações consecutivas em mundiais.",
    },
    {
      year: 2004,
      event:
        "Conquista seu maior e inédito título ao erguer a taça da Copa das Nações Africanas jogando em casa após vencer o Marrocos na final.",
    },
    {
      year: 2018,
      event:
        "Quebra um jejum de 12 anos e retorna ao palco mundial na Copa do Mundo da Rússia, conquistando uma vitória sobre o Panamá.",
    },
    {
      year: 2022,
      event:
        "Realiza uma campanha digna na Copa do Mundo do Catar, alcançando uma vitória histórica e marcante por 1 a 0 sobre a então campeã mundial França.",
    },
  ],
};
