import { Country } from "./countries";
import { grupoA } from "./paises/grupoA";
import { grupoB } from "./paises/grupoB";
import { grupoC } from "./paises/grupoC";
import { grupoD } from "./paises/grupoD";
import { grupoE } from "./paises/grupoE";
import { grupoF } from "./paises/grupoF";
import { grupoG } from "./paises/grupoG";
import { grupoH } from "./paises/grupoH";
import { grupoI } from "./paises/grupoI";
import { grupoJ } from "./paises/grupoJ";
import { GrupoK } from "./paises/grupoK";
import { grupoL } from "./paises/grupoL";

export const countries2: Country[] = [
  ...grupoA,
  ...grupoB,
  ...grupoC,
  ...grupoD,
  ...grupoE,
  ...grupoF,
  ...grupoG,
  ...grupoH,
  ...grupoI,
  ...grupoJ,
  ...GrupoK,
  ...grupoL,
].sort((a, b) =>
  a.shortName.localeCompare(b.shortName, "pt-BR", {
    sensitivity: "base",
  })
);
