import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { EC } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "EC"

export const Equador: Country = {
  id: "ecuador",
  slug: "equador",
  name: " Equatoriana de Futebol",
  shortName: "Equador",
  flag: "🇪🇨",
  flagCode: flagCode,
  continent: "América do Sul",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 13,
  wins: 5,
  goals: 14,
  history:
    "A Seleção Equatoriana de Futebol, gerida pela Federação Equatoriana de Futebol (FEF) e conhecida popularmente como 'La Tri', transformou-se em uma das forças mais competitivas, físicas e respeitadas do cenário sul-americano no século XXI. Deixando para trás o papel de coadjuvante no continente, o Equador utilizou historicamente a altitude de Quito como um trunfo, mas evoluiu de forma a exportar atletas de elite para o futebol europeu. A melhor campanha do país em Copas do Mundo da FIFA ocorreu em 2006, na Alemanha, quando alcançou de forma histórica as oitavas de final. Caracterizada tradicionalmente pela impressionante força física, velocidade devastadora e intensidade, a seleção passou recentemente por uma grande evolução tática e técnica sob o comando do argentino Sebastián Beccacece. Contando com uma das safras de jovens talentos mais valiosas e cobiçadas do planeta, que atuam como protagonistas na Premier League e em outras ligas de elite, o Equador chega ao ciclo de 2026 afirmado como um adversário extremamente temido e consolidado na zona de classificação das Eliminatórias Sul-Americanas.",
  theme: {
    primary: "#FFDD00",
    secondary: "#034EA2",
    accent: "#DA291C",
  },
  coach: {
    name: "Sebastián Beccacece",
    nationality: "Argentina",
    since: 2024,
  },
  players: EC,
  timeline: [
    {
      year: 1925,
      event: "Fundação oficial da Federação Equatoriana de Futebol (FEF).",
    },
    {
      year: 1926,
      event: "Afiliação oficial da federação nacional junto à FIFA.",
    },
    {
      year: 1938,
      event:
        "Disputa sua primeira partida oficial internacional na história contra a seleção da Bolívia.",
    },
    {
      year: 1993,
      event:
        "Sedia a Copa América e realiza grande campanha, terminando em uma histórica quarta colocação geral.",
    },
    {
      year: 2002,
      event:
        "Estreia de forma inédita e emocionante em Copas do Mundo da FIFA na edição realizada na Coreia do Sul e Japão.",
    },
    {
      year: 2006,
      event:
        "Alcança a melhor campanha de sua história em Copas do Mundo ao chegar às oitavas de final na Alemanha.",
    },
    {
      year: 2022,
      event:
        "Classifica-se para o Mundial do Catar e protagoniza o jogo de abertura do torneio vencendo os donos da casa por 2 a 0 com show de Enner Valencia.",
    },
    {
      year: 2024,
      event:
        "Realiza grande campanha na Copa América, levando a futura campeã Argentina aos pênaltis nas quartas de final, e anuncia Sebastián Beccacece.",
    },
  ],
};
