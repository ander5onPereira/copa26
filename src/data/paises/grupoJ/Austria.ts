import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { AT } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "AT"

export const Austria: Country = {
  id: "austria",
  slug: "austria",
  name: "Seleção Austríaca de Futebol",
  shortName: "Áustria",
  flag: "🇦🇹",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 29,
  wins: 12,
  goals: 43,
  history:
    "A Seleção Austríaca de Futebol, gerida pela Associação Austríaca de Futebol (ÖFB) e apelidada de 'Das Team' (O Time), carrega uma das heranças mais ricas do futebol europeu. Nos anos 1930, encantou o planeta como o lendário 'Wunderteam' (Time Milagroso) liderado por Matthias Sindelar, sendo considerada uma das equipes mais revolucionárias da história da modalidade. O ápice em Copas do Mundo ocorreu em 1954, na Suíça, quando conquistou a medalha de bronze. Após décadas de altos e baixos e um longo período de ausência no cenário global, a Áustria ressurgiu com força total no século XXI ao se consolidar como presença constante na Eurocopa. Caracterizada historicamente pelo refino técnico e jogo associativo, a seleção passou por uma metamorfose moderna de altíssima intensidade, baseada no conceito de 'Gegenpressing' (pressão imediata após a perda da bola). Sob o comando tático do aclamado treinador alemão Ralf Rangnick, a Áustria realizou uma campanha espetacular na Euro 2024 — liderando um grupo que continha França e Holanda —, e entra no ciclo de 2026 amplamente cotada para carimbar o seu retorno triunfal à Copa do Mundo da FIFA.",
  theme: {
    primary: "#DA291C",
    secondary: "#FFFFFF",
    accent: "#000000",
  },
  coach: {
    name: "Ralf Rangnick",
    nationality: "Alemã",
    since: 2022,
  },
  players: AT,
  timeline: [
    {
      year: 1904,
      event: "Fundação oficial da Associação Austríaca de Futebol (ÖFB) na capital Viena.",
    },
    {
      year: 1905,
      event:
        "Filiação oficial da federação nacional junto à FIFA para o ingresso em torneios globais.",
    },
    {
      year: 1931,
      event:
        "Sob o comando de Hugo Meisl, surge o 'Wunderteam', que choca a Europa goleando a Escócia por 5 a 0 e inicia uma sequência invicta de 14 jogos.",
    },
    {
      year: 1934,
      event:
        "Estreia em Copas do Mundo da FIFA na Itália, alcançando a semifinal e terminando na quarta colocação geral.",
    },
    {
      year: 1954,
      event:
        "Alcança o ápice de sua história em Mundiais ao conquistar a medalha de bronze na Suíça, goleando o Uruguai por 3 a 1 na disputa de terceiro lugar.",
    },
    {
      year: 1978,
      event:
        "Protagoniza o lendário 'Milagre de Córdoba' na Copa do Mundo da Argentina, eliminando a arquirrival e então campeã Alemanha Ocidental ao vencer por 3 a 2.",
    },
    {
      year: 1998,
      event:
        "Garante sua sétima participação em Copas do Mundo ao disputar o torneio na França, marcando o fim de uma era regular em mundiais.",
    },
    {
      year: 2008,
      event:
        "Faz sua estreia oficial na fase final da Eurocopa, organizando o torneio continental de forma conjunta com a Suíça.",
    },
    {
      year: 2021,
      event:
        "Faz história na Euro 2020 ao avançar pela primeira vez para a fase de mata-mata da competição, caindo de pé na prorrogação diante da futura campeã Itália.",
    },
    {
      year: 2024,
      event:
        "Sob a batuta tática de Ralf Rangnick, encanta o continente ao liderar o 'Grupo da Morte' da Eurocopa na Alemanha à frente de França e Holanda.",
    },
  ],
};
