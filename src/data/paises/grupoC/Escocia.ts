import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { GB_SCT } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "GB-SCT"

export const Escocia: Country = {
  id: "scotland",
  slug: "escocia",
  name: " Escocesa de Futebol",
  shortName: "Escócia",
  flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 23,
  wins: 4,
  goals: 25,
  history:
    "A Seleção Escocesa de Futebol, gerida pela Associação Escocesa de Futebol (SFA) e carinhosamente apoiada pela vibrante 'Tartan Army', ostenta a honra histórica de ser, ao lado da Inglaterra, a seleção nacional mais antiga da história do esporte, tendo protagonizado o primeiro jogo internacional oficial em 1872. Embora ostente oito participações em Copas do Mundo da FIFA, a Escócia carrega a curiosa e persistente sina de nunca ter avançado para a fase de mata-mata em Mundiais ou Eurocopas. Tradicionalmente caracterizada por um futebol de enorme combatividade, forte marcação, jogo físico e uma paixão incondicional, a equipe vive um período de consistente consolidação e ressurgimento no cenário britânico e europeu. Sob o comando técnico de Steve Clarke, a Escócia modernizou seu sistema tático, apostando em transições rápidas e na força coletiva de atletas estabelecidos na elite da Premier League inglesa. Após marcar presença em edições consecutivas da Eurocopa, o grande foco do ciclo de 2026 é carimbar o passaporte para o Mundial e, finalmente, quebrar o tabu histórico de alcançar as oitavas de final de um grande torneio.",
  theme: {
    primary: "#001A4E",
    secondary: "#FFFFFF",
    accent: "#E41B23",
  },
  coach: {
    name: "Steve Clarke",
    nationality: "Escocesa",
    since: 2019,
  },
  players: GB_SCT,
  timeline: [
    {
      year: 1872,
      event:
        "Protagoniza ao lado da Inglaterra, em Glasgow, a primeira partida oficial de futebol internacional da história da humanidade.",
    },
    {
      year: 1873,
      event:
        "Fundação oficial da Associação Escocesa de Futebol (SFA), a segunda federação nacional mais antiga do planeta.",
    },
    {
      year: 1910,
      event:
        "Filiação oficial da federação nacional junto à FIFA para a integração aos torneios de caráter global.",
    },
    {
      year: 1954,
      event:
        "Estreia oficialmente na fase final da Copa do Mundo da FIFA na edição realizada na Suíça.",
    },
    {
      year: 1974,
      event:
        "Realiza excelente campanha invicta na Copa do Mundo da Alemanha Ocidental, sendo eliminada cruelmente na fase de grupos apenas pelo saldo de gols.",
    },
    {
      year: 1978,
      event:
        "Disputa o Mundial da Argentina, imortalizado pela vitória por 3 a 2 sobre a poderosa Holanda, com gol antológico de Archie Gemmill.",
    },
    {
      year: 1992,
      event:
        "Faz sua estreia oficial na fase final de uma Eurocopa, na edição disputada na Suécia.",
    },
    {
      year: 1998,
      event:
        "Garante sua oitava participação em Copas do Mundo ao disputar o jogo de abertura do Mundial da França diante do então campeão Brasil.",
    },
    {
      year: 2021,
      event:
        "Encerra um doloroso jejum de 23 anos longe de grandes competições internacionais ao se classificar para a Euro 2020.",
    },
    {
      year: 2024,
      event:
        "Disputa a Eurocopa na Alemanha, protagonizando o jogo de abertura da competição europeia contra os donos da casa em Munique.",
    },
  ],
};
