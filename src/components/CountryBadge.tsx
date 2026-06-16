import Link from "@/lib/compat-link";
import { getCountryById, getFlagUrl, type Country } from "@/data/countries";

interface Props {
  countryId: string;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
  align?: "left" | "right";
}

export function CountryBadge({ countryId, size = "md", showName = true, align = "left" }: Props) {
  const country = getCountryById(countryId);
  if (!country) return null;
  return <CountryBadgeInner country={country} size={size} showName={showName} align={align} />;
}

function CountryBadgeInner({
  country,
  size,
  showName,
  align,
}: {
  country: Country;
  size: "sm" | "md" | "lg";
  showName: boolean;
  align: "left" | "right";
}) {
  const sizes = {
    sm: { wrap: "gap-1.5", flag: "h-5 w-7", text: "text-xs" },
    md: { wrap: "gap-2", flag: "h-6 w-9", text: "text-sm" },
    lg: { wrap: "gap-3", flag: "h-8 w-12", text: "text-base" },
  } as const;
  const s = sizes[size];
  return (
    <Link
      to="/country/$slug"
      params={{ slug: country.slug }}
      className={`group inline-flex items-center ${s.wrap} ${align === "right" ? "flex-row-reverse" : ""} min-w-0 hover:opacity-90 transition-opacity`}
    >
      <img
        src={getFlagUrl(country.flagCode)}
        alt={country.name}
        loading="lazy"
        className={`${s.flag} rounded-sm object-cover ring-1 ring-white/10 shrink-0 shadow-md`}
      />
      {showName && (
        <span
          className={`${s.text} font-semibold truncate group-hover:text-gradient-brasil transition-colors`}
        >
          {country.shortName}
        </span>
      )}
    </Link>
  );
}
