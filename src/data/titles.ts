const titles=[
  { "flagCode": "BR", "titles": 5 },
  { "flagCode": "DE", "titles": 4 },
  { "flagCode": "IT", "titles": 4 },
  { "flagCode": "AR", "titles": 3 },
  { "flagCode": "FR", "titles": 2 },
  { "flagCode": "UY", "titles": 2 },
  { "flagCode": "ES", "titles": 1 },
  { "flagCode": "GB-ENG", "titles": 1 }
]

export function getTitles(flagCode: string): number | undefined {
  const country = titles.find(c => c.flagCode === flagCode);
  return country ? country.titles : undefined;
}