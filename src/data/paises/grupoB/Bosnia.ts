import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { BA } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "BA"

export const Bosnia: Country = {
  id: "bosnia-and-herzegovina",
  slug: "bosnia-e-herzegovina",
  name: " Bósnia de Futebol",
  shortName: "Bósnia e Herzegovina",
  flag: "🇧🇦",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances:  getAppearances(flagCode) || 0,
  matchesPlayed: 3,
  wins: 1,
  goals: 4,
  history:
    "A Seleção de Futebol da Bósnia e Herzegovina, gerida pela Associação de Futebol da Bósnia e Herzegovina (NFSBiH) e conhecida carinhosamente como 'Zmajevi' (Os Dragões), possui uma história recente marcada por superação e paixão fervorosa. Após a dissolução da Iugoslávia e os anos difíceis de guerra no país, a seleção foi unificada e passou a competir no final dos anos 1990. O ápice absoluto de sua história ocorreu em 2014, quando a Bósnia chocou o continente europeu ao garantir uma classificação direta e inédita para a Copa do Mundo da FIFA no Brasil, liderada por uma geração dourada. Caracterizada historicamente por um futebol de refino técnico no meio-campo, força física na defesa e atacantes de presença imponente na área, a equipe passou recentemente por momentos de instabilidade e transição geracional. Sob o comando técnico do lendário ex-jogador Sergej Barbarez, a Bósnia busca reconstruir sua identidade competitiva para voltar a desafiar as grandes potências do continente europeu.",
  theme: {
    primary: "#002395",
    secondary: "#FFFFFF",
    accent: "#FECB00",
  },
  coach: {
    name: "Sergej Barbarez",
    nationality: "Bósnia",
    since: 2024,
  },
  players: BA,
  timeline: [
    {
      year: 1992,
      event:
        "Fundação oficial da Associação de Futebol da Bósnia e Herzegovina após a declaração de independência.",
    },
    {
      year: 1995,
      event:
        "Disputa sua primeira partida internacional oficial após o reconhecimento da FIFA, enfrentando a Albânia.",
    },
    {
      year: 1996,
      event:
        "Afiliação oficial como membro pleno da FIFA, permitindo a participação em eliminatórias.",
    },
    {
      year: 1998,
      event:
        "Torna-se membro oficial da UEFA e faz sua estreia nas Eliminatórias para a Eurocopa de 2000.",
    },
    {
      year: 2009,
      event:
        "Realiza grande campanha nas Eliminatórias e alcança a repescagem para o Mundial, caindo diante de Portugal.",
    },
    {
      year: 2011,
      event:
        "Bate na trave novamente ao alcançar os playoffs da Euro 2012, sendo eliminada mais uma vez pela seleção portuguesa.",
    },
    {
      year: 2013,
      event:
        "Escreve a página mais bonita de sua história ao vencer a Lituânia por 1 a 0 e garantir classificação direta para a Copa do Mundo.",
    },
    {
      year: 2014,
      event:
        "Estreia oficialmente na Copa do Mundo da FIFA no Brasil, conquistando sua primeira vitória histórica em mundiais ao bater o Irã por 3 a 1 na Fonte Nova.",
    },
    {
      year: 2024,
      event:
        "A NFSBiH anuncia a contratação do ídolo nacional Sergej Barbarez para comandar um novo projeto de reestruturação técnica.",
    },
  ],
};
