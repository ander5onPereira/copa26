import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { TR } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "TR"

export const Turquia: Country = {
  id: "turkey",
  slug: "turquia",
  name: " Turca de Futebol",
  shortName: "Turquia",
  flag: "🇹🇷",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 10,
  wins: 5,
  goals: 20,
  history:
    "A Seleção Turca de Futebol, gerida pela Federação Turca de Futebol (TFF) e carinhosamente conhecida como 'Ay-Yıldızlılar' (As Estrelas Crescentes), possui uma história de momentos épicos e uma paixão avassaladora de seus torcedores. O ápice absoluto de sua trajetória mundial ocorreu em 2002, quando a Turquia surpreendeu o planeta ao conquistar a medalha de bronze na Copa do Mundo da Coreia do Sul e do Japão, caindo apenas para o campeão Brasil em uma semifinal memorável. No cenário continental, a equipe também assombrou a Europa ao alcançar as semifinais da Euro 2008 de forma dramática. Caracterizada tradicionalmente por um futebol de imensa entrega física, resiliência emocional, técnica apurada e transições velozes, a Turquia vive o surgimento de uma safra espetacular de jovens talentos. Sob o comando tático do italiano Vincenzo Montella, a seleção realizou uma excelente campanha na Eurocopa de 2024 e entra consolidada no ciclo de 2026 focada em encerrar o jejum e carimbar seu retorno à Copa do Mundo.",
  theme: {
    primary: "#E30A17",
    secondary: "#FFFFFF",
    accent: "#E30A17",
  },
  coach: {
    name: "Vincenzo Montella",
    nationality: "Italiana",
    since: 2023,
  },
  players: TR,
  timeline: [
    {
      year: 1923,
      event:
        "Fundação oficial da Federação Turca de Futebol (TFF) e filiação imediata junto à FIFA.",
    },
    {
      year: 1954,
      event:
        "Estreia histórica em Copas do Mundo da FIFA na edição realizada na Suíça, aplicando uma goleada de 7 a 2 na Coreia do Sul.",
    },
    {
      year: 1962,
      event:
        "Torna-se oficialmente membro pleno da UEFA, passando a integrar as competições do continente europeu.",
    },
    {
      year: 1996,
      event:
        "Garante uma classificação inédita para a fase final da Eurocopa, disputada na Inglaterra.",
    },
    {
      year: 2000,
      event:
        "Realiza grande campanha na Eurocopa na Bélgica e Holanda, alcançando as quartas de final pela primeira vez.",
    },
    {
      year: 2002,
      event:
        "Choca o planeta na Copa do Mundo da Coreia e Japão ao conquistar o histórico 3º lugar, consagrando o craque İlhan Mansız e o goleiro Rüştü Reçber.",
    },
    {
      year: 2003,
      event:
        "Mantém o embalo global ao terminar na terceira colocação da Copa das Confederações da FIFA realizada na França.",
    },
    {
      year: 2008,
      event:
        "Protagoniza uma das campanhas mais eletrizantes da história da Eurocopa, alcançando a semifinal com viradas milagrosas sob o comando de Fatih Terim.",
    },
    {
      year: 2024,
      event:
        "Encanta a Europa com um futebol ofensivo liderado pelo jovem Arda Güler, alcançando as quartas de final da Eurocopa na Alemanha.",
    },
  ],
};
