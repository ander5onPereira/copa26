import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { IR } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "IR"

export const Iran: Country = {
  id: "iran",
  slug: "ira",
  name: " Iraniana de Futebol",
  shortName: "Irã",
  flag: "🇮🇷",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 18,
  wins: 3,
  goals: 13,
  history:
    "A Seleção Iraniana de Futebol, gerida pela Federação de Futebol da República Islâmica do Irã (FFIRI) e amplamente conhecida como 'Team Melli' (A Seleção do Povo), é uma das forças mais tradicionais, consistentes e respeitadas do futebol asiático. Dona de três títulos consecutivos da Copa da Ásia (1968, 1972 e 1976), a equipe estabeleceu uma sólida reputação competitiva no cenário mundial ao se classificar para seis edições da Copa do Mundo da FIFA. Embora nunca tenha avançado para a fase de mata-mata, o Irã coleciona momentos marcantes em mundiais, como a histórica vitória sobre os Estados Unidos em 1998 e os triunfos imponentes contra Marrocos (2018) e País de Gales (2022). Tradicionalmente caracterizada por uma solidez defensiva quase intransponível, alto rigor tático, intensidade física e atacantes letais no jogo aéreo e de transição, a equipe é comandada pelo técnico local Amir Ghalenoei. Contando com estrelas que brilham nos principais eixos do futebol europeu, o Irã entra no ciclo de 2026 focado em carimbar sua vaga no Mundial e alcançar a inédita classificação para as oitavas de final.",
  theme: {
    primary: "#FFFFFF",
    secondary: "#FF0000",
    accent: "#007A3D",
  },
  coach: {
    name: "Amir Ghalenoei",
    nationality: "Iraniana",
    since: 2023,
  },
  players: IR,
  timeline: [
    {
      year: 1920,
      event:
        "Fundação oficial da federação nacional, estabelecendo as primeiras estruturas organizadas de futebol no país.",
    },
    {
      year: 1948,
      event:
        "Filiação oficial da federação nacional junto à FIFA, permitindo a inserção do Irã em competições mundiais.",
    },
    {
      year: 1968,
      event:
        "Conquista seu primeiro título da Copa da Ásia ao vencer todos os jogos no torneio disputado em solo natal.",
    },
    {
      year: 1972,
      event:
        "Sagra-se bicampeão invicto da Copa da Ásia na Tailândia, superando a Coreia do Sul na prorrogação da final.",
    },
    {
      year: 1976,
      event:
        "Alcança o tricampeonato consecutivo e histórico da Copa da Ásia jogando diante de sua torcida em Teerã.",
    },
    {
      year: 1978,
      event:
        "Estreia de forma oficial e inédita na fase final da Copa do Mundo da FIFA, realizada na Argentina.",
    },
    {
      year: 1998,
      event:
        "Conquista sua primeira vitória em Copas do Mundo ao bater os Estados Unidos por 2 a 1 na França, em uma das partidas mais emblemáticas da história do esporte.",
    },
    {
      year: 2014,
      event:
        "Inicia uma era de enorme estabilidade defensiva global e consolidação tática sob o comando do técnico Carlos Queiroz.",
    },
    {
      year: 2022,
      event:
        "Disputa a Copa do Mundo do Catar, conquistando uma grande e emocionante vitória por 2 a 0 contra o País de Gales na fase de grupos.",
    },
    {
      year: 2024,
      event:
        "Alcança as semifinais da Copa da Ásia, eliminando o favorito Japão nas quartas de final antes de cair em um duelo épico contra o anfitrião Catar.",
    },
  ],
};
