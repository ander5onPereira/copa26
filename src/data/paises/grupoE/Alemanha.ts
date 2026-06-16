import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { DE } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "DE"

export const Alemanha: Country = {
  id: "germany",
  slug: "alemanha",
  name: " Alemã de Futebol",
  shortName: "Alemanha",
  flag: "🇩🇪",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 4,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 112,
  wins: 68,
  goals: 232,
  history:
    "A Seleção Alemã de Futebol, gerida pela Federação Alemã de Futebol (DFB) e apelidada de 'Die Mannschaft', é uma das equipes mais bem-sucedidas do esporte global. Com quatro títulos mundiais e três Eurocopas, a Alemanha construiu uma reputação histórica baseada em disciplina tática, consistência física, frieza em decisões e um forte espírito coletivo. O primeiro triunfo mundial ocorreu em 1954, no famoso 'Milagre de Berna', superando a lendária Hungria. Os títulos de 1974 e 1990 consolidaram o país como superpotência futebolística, guiado por lendas como Franz Beckenbauer e Lothar Matthäus. O tetracampeonato foi alcançado em 2014, no Brasil, após uma campanha impecável marcada pelo futebol de posse de bola refinado de Joachim Löw e a goleada histórica sobre os anfitriões na semifinal. Conhecida por sua impressionante regularidade de chegar às fases finais das grandes competições, a equipe germânica passou por um profundo processo de renovação geracional nos últimos anos sob o comando de Julian Nagelsmann. Atualmente mesclando jovens talentos de elite mundial a atletas consolidados do futebol europeu, a seleção alemã reconquistou sua competitividade e figura como um dos elencos mais robustos e temidos rumo à Copa do Mundo da FIFA de 2026.",
  theme: {
    primary: "#FFFFFF",
    secondary: "#000000",
    accent: "#DD0000",
  },
  coach: {
    name: "Julian Nagelsmann",
    nationality: "Alemã",
    since: 2023,
  },
  players:DE,
  timeline: [
    {
      year: 1900,
      event: "Fundação oficial da Federação Alemã de Futebol (DFB) na cidade de Leipzig.",
    },
    {
      year: 1934,
      event:
        "Conquista a terceira colocação em sua primeira participação em Copas do Mundo, na Itália.",
    },
    {
      year: 1954,
      event:
        "Vence sua primeira Copa do Mundo ao derrotar a Hungria na final da Suíça, evento eternizado como o 'Milagre de Berna'.",
    },
    {
      year: 1972,
      event:
        "Conquista seu primeiro título da Eurocopa derrotando a União Soviética na final na Bélgica.",
    },
    {
      year: 1974,
      event:
        "Ganha o bicampeonato mundial jogando em casa, superando o 'Carrossel Holandês' comandado por Cruyff.",
    },
    {
      year: 1990,
      event:
        "Alcança o tricampeonato mundial na Itália, com uma vitória por 1 a 0 sobre a Argentina, antes da unificação total das ligas nacionais.",
    },
    {
      year: 1996,
      event:
        "Conquista a Eurocopa na Inglaterra com o primeiro 'Gol de Ouro' da história das competições de seleções, marcado por Oliver Bierhoff.",
    },
    {
      year: 2014,
      event:
        "Torna-se tetracampeã mundial no Brasil, sendo a primeira seleção europeia a vencer o torneio no continente americano.",
    },
    {
      year: 2017,
      event:
        "Conquista de forma invicta a Copa das Confederações da FIFA na Rússia utilizando uma equipe majoritariamente jovem.",
    },
    {
      year: 2024,
      event:
        "Sedia a Eurocopa de 2024, alcançando as quartas de final e consolidando o processo de reformulação total do elenco.",
    },
  ],
};
