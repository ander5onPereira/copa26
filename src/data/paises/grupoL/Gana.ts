import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { GH } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "GH"

export const Gana: Country = {
  id: "ghana",
  slug: "gana",
  name: " Ganesa de Futebol",
  shortName: "Gana",
  flag: "🇬🇭",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 15,
  wins: 5,
  goals: 18,
  history:
    "A Seleção Ganesa de Futebol, gerida pela Associação Ganesa de Futebol (GFA) e apelidada mundialmente como 'The Black Stars' (Os Estrelas Negras), é uma das potências mais tradicionais, respeitadas e vitoriosas do continente africano. Tetracampeã da Copa das Nações Africanas (CAN), Gana explodiu no cenário global no século XXI com campanhas marcantes em Copas do Mundo da FIFA. O ápice de sua história ocorreu em 2010, na África do Sul, quando encantou o planeta e alcançou as quartas de final de forma heroica, sendo eliminada pelo Uruguai em um dos jogos mais dramáticos e inesquecíveis da história dos mundiais. Caracterizada tradicionalmente por um meio-campo de extraordinária imposição física, atletas de imensa explosão atlética e um futebol ofensivo vistoso, a seleção passou por momentos de oscilação institucional, mas iniciou uma profunda reformulação técnica. Atualmente sob o comando tático de Otto Addo, Gana mescla a liderança de astros consagrados com uma safra de jovens promessas que brilham na Premier League e em outras grandes ligas europeias, chegando ao ciclo de 2026 focada em retomar seu protagonismo e carimbar o passaporte para o Mundial.",
  theme: {
    primary: "#FFFFFF",
    secondary: "#FF0000",
    accent: "#FCD116",
  },
  coach: {
    name: "Otto Addo",
    nationality: "Ganesa/Alemã",
    since: 2024,
  },
  players: GH,
  timeline: [
    {
      year: 1957,
      event:
        "Fundação oficial da Associação Ganesa de Futebol (GFA) logo após a independência da nação.",
    },
    {
      year: 1958,
      event:
        "Filiação oficial da federação nacional junto à FIFA para disputar competições internacionais.",
    },
    {
      year: 1963,
      event:
        "Conquista seu primeiro e histórico título inédito da Copa das Nações Africanas (CAN) jogando em casa.",
    },
    {
      year: 1965,
      event:
        "Sagra-se bicampeã consecutiva da CAN na Tunísia, consolidando-se como potência africana da década.",
    },
    {
      year: 1982,
      event:
        "Ergue o seu quarto troféu continental da CAN ao bater a Líbia nos pênaltis, estabelecendo uma dinastia na época.",
    },
    {
      year: 2006,
      event:
        "Estreia de forma monumental na Copa do Mundo da FIFA na Alemanha, superando a República Tcheca e avançando às oitavas.",
    },
    {
      year: 2010,
      event:
        "Alcança as quartas de final na Copa do Mundo da África do Sul, igualando a melhor campanha da história de uma seleção africana.",
    },
    {
      year: 2022,
      event:
        "Garante vaga na Copa do Mundo do Catar após eliminar a grande rival Nigéria em um playoff eletrizante.",
    },
    {
      year: 2024,
      event:
        "Anúncio do retorno do técnico Otto Addo para capitanear o plano de renovação tática visando as Eliminatórias de 2026.",
    },
  ],
};
