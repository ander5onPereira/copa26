import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CV } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CV"

export const CaboVerde: Country = {
  id: "cape-verde",
  slug: "cabo-verde",
  name: " Cabo-Verdiana de Futebol",
  shortName: "Cabo Verde",
  flag: "🇨🇻",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 0,
  wins: 0,
  goals: 0,
  history:
    "A Seleção Cabo-Verdiana de Futebol, gerida pela Federação Cabo-Verdiana de Futebol (FCF) e carinhosamente apelidada de 'Os Tubarões Azuis', é uma das histórias de ascensão mais fantásticas e inspiradoras do futebol africano no século XXI. Representando um arquipélago de pouco mais de 500 mil habitantes, Cabo Verde contornou suas limitações demográficas ao mapear e integrar com maestria o talento de atletas da enorme diáspora cabo-verdiana espalhada pela Europa e pelas Américas. A seleção chocou o continente logo em sua estreia na Copa das Nações Africanas (CAN) em 2013, ao alcançar as quartas de final de forma heroica. Historicamente caracterizada por um futebol de muita agilidade, refino técnico, transições em velocidade e uma paixão contagiante, a equipe atingiu maturidade competitiva sob o comando tático de Bubista. Após uma campanha monumental na CAN de 2024, onde encantou a África e caiu apenas nos pênaltis nas quartas de final, Cabo Verde entra no ciclo de 2026 focada em desafiar os gigantes continentais e brigar pelo sonho inédito de se classificar para uma Copa do Mundo.",
  theme: {
    primary: "#002A66",
    secondary: "#FFFFFF",
    accent: "#CE1126",
  },
  coach: {
    name: "Bubista",
    nationality: "Cabo-Verdiana",
    since: 2020,
  },
  players: CV,
  timeline: [
    {
      year: 1982,
      event: "Fundação oficial da Federação Cabo-Verdiana de Futebol (FCF) na capital Praia.",
    },
    {
      year: 1986,
      event:
        "Filiação oficial da federação junto à FIFA, permitindo a participação em torneios internacionais.",
    },
    {
      year: 2000,
      event:
        "Conquista o título da Taça Amílcar Cabral, seu primeiro troféu de relevância regional no oeste africano.",
    },
    {
      year: 2002,
      event:
        "Disputa suas primeiras eliminatórias para a Copa do Mundo da FIFA, iniciando o processo de maturação da equipe.",
    },
    {
      year: 2013,
      event:
        "Estreia histórica na fase final da Copa das Nações Africanas (CAN), chocando o continente ao eliminar Angola e Marrocos para chegar às quartas de final.",
    },
    {
      year: 2014,
      event:
        "Alcança a sua melhor colocação histórica no Ranking da FIFA, assumindo a 27ª posição mundial e a liderança entre os países lusófonos.",
    },
    {
      year: 2022,
      event:
        "Retorna à CAN em Camarões e avança com autoridade para a fase eliminatória de oitavas de final.",
    },
    {
      year: 2024,
      event:
        "Realiza uma campanha brilhante e invicta na fase de grupos da CAN, liderando uma chave com Egito e Gana, caindo de pé nas quartas de final diante da África do Sul.",
    },
  ],
};
