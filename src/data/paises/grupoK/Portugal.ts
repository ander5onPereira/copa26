import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { PT } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "PT"

export const Portugal: Country = {
  id: "portugal",
  slug: "portugal",
  name: " Portuguesa de Futebol",
  shortName: "Portugal",
  flag: "🇵🇹",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 35,
  wins: 17,
  goals: 61,
  history:
    "A Seleção Portuguesa de Futebol, carinhosamente apelidada de 'A Seleção das Quinas', consolidou-se nas últimas décadas como uma das forças mais técnicas e temidas do futebol internacional. Após apresentar ao mundo gerações brilhantes lideradas por Eusébio na década de 1960 e a 'Geração de Ouro' de Luís Figo nos anos 1990, Portugal atingiu um novo patamar de protagonismo global no século XXI com o surgimento de Cristiano Ronaldo, um dos maiores atletas da história do esporte. O ápice de sua trajetória desportiva ocorreu em 2016, quando a equipe conquistou de forma heroica a Eurocopa na França, superando os donos da casa na grande final. Três anos depois, em 2019, os portugueses reafirmaram sua força continental ao erguerem o troféu da primeira edição da UEFA Nations League jogando em solo pátrio. Atualmente comandada pelo espanhol Roberto Martínez, a seleção passou por uma transição tática primorosa, agregando velocidade, posse de bola vertical e solidez defensiva. Contando com um dos elencos mais profundos e valiosos da Europa, repleto de estrelas que protagonizam nos principais clubes das grandes ligas mundiais, Portugal chega à Copa do Mundo da FIFA de 2026 amplamente credenciado como forte candidato a erguer a inédita taça.",
  theme: {
    primary: "#E42518",
    secondary: "#00662C",
    accent: "#F5E923",
  },
  coach: {
    name: "Roberto Martínez",
    nationality: "Espanhola",
    since: 2023,
  },
  players:PT,
  timeline: [
    {
      year: 1914,
      event: "Fundação oficial da Federação Portuguesa de Futebol (FPF).",
    },
    {
      year: 1921,
      event:
        "Realização da primeira partida internacional da história da seleção contra a Espanha, em Madri.",
    },
    {
      year: 1966,
      event:
        "Estreia histórica em Copas do Mundo, conquistando o terceiro lugar na Inglaterra com atuações lendárias de Eusébio.",
    },
    {
      year: 1984,
      event:
        "Primeira participação marcante na Eurocopa, alcançando as semifinais na edição disputada na França.",
    },
    {
      year: 2004,
      event:
        "Portugal sedia a Eurocopa pela primeira vez e alcança a grande final, terminando com o vice-campeonato diante da Grécia.",
    },
    {
      year: 2006,
      event:
        "Alcança as semifinais da Copa do Mundo na Alemanha sob o comando de Luiz Felipe Scolari, terminando na quarta colocação.",
    },
    {
      year: 2016,
      event:
        "Conquista do maior título de sua história ao se sagrar Campeão da Eurocopa na França, com gol de Éder na prorrogação.",
    },
    {
      year: 2019,
      event:
        "Torna-se o primeiro campeão da história da UEFA Nations League ao vencer a Holanda na final disputada no Porto.",
    },
    {
      year: 2022,
      event:
        "Realiza grande campanha na Copa do Mundo do Catar, alcançando as quartas de final da competição mundial.",
    },
  ],
};
