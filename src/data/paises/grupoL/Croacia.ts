import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { HR } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "HR"

export const Croacia: Country = {
  id: "croatia",
  slug: "croacia",
  name: " Croata de Futebol",
  shortName: "Croácia",
  flag: "🇭🇷",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 1,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 30,
  wins: 13,
  goals: 43,
  history:
    "A Seleção Croata de Futebol, gerida pela Federação Croata de Futebol (HNS) e conhecida como 'Vatreni' (Os Ardentes), possui uma das trajetórias mais impressionantes e eficientes do futebol moderno em relação ao seu tempo de independência. Após a dissolução da Iugoslávia na década de 1990, a Croácia estreou em Copas do Mundo da FIFA em 1998, na França, surpreendendo o planeta ao conquistar a terceira colocação sob o brilho do artilheiro Davor Šuker. Duas décadas depois, a seleção atingiu o ápice de sua história ao alcançar de forma heroica a final da Copa do Mundo de 2018, na Rússia. Comandada pelo craque e Bola de Ouro Luka Modrić, a equipe encantou pelo espírito de luta incansável e refinamento técnico, terminando com um histórico vice-campeonato mundial. A consistência da Croácia foi reafirmada na Copa do Mundo de 2022, no Catar, quando eliminaram o favorito Brasil e garantiram mais uma medalha de bronze. Caracterizada por um meio-campo de extrema qualidade técnica, inteligência tática avançada e resiliência psicológica impecável em prorrogações e penalidades, a Croácia sob a liderança duradoura de Zlatko Dalić chega ao ciclo de 2026 consolidada como uma das forças mais respeitadas, competitivas e temidas do futebol global.",
  theme: {
    primary: "#FF0000",
    secondary: "#FFFFFF",
    accent: "#002F6C",
  },
  coach: {
    name: "Zlatko Dalić",
    nationality: "Croata",
    since: 2017,
  },
  players: HR,
  timeline: [
    {
      year: 1912,
      event: "Fundação oficial da Federação Croata de Futebol (HNS) em Zagreb.",
    },
    {
      year: 1992,
      event:
        "Afiliação da Croácia como membro oficial da FIFA e da UEFA após a independência do país.",
    },
    {
      year: 1996,
      event:
        "Estreia internacional em competições principais na Eurocopa, alcançando as quartas de final na Inglaterra.",
    },
    {
      year: 1998,
      event:
        "Estreia histórica em Copas do Mundo da FIFA, conquistando o terceiro lugar na França com Davor Šuker artilheiro do torneio.",
    },
    {
      year: 2008,
      event:
        "Campanha invicta até as quartas de final da Eurocopa na Áustria e Suíça com excelente futebol coletivo.",
    },
    {
      year: 2018,
      event:
        "Consagra-se Vice-Campeã Mundial na Copa do Mundo da Rússia, registrando a maior glória do esporte no país.",
    },
    {
      year: 2022,
      event:
        "Conquista a medalha de bronze na Copa do Mundo do Catar após bater o Marrocos na decisão pelo terceiro lugar.",
    },
    {
      year: 2023,
      event:
        "Alcança a final da UEFA Nations League, terminando com o vice-campeonato continental diante da Espanha nos pênaltis.",
    },
  ],
};
