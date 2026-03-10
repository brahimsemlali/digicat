export const formatM2 = (value: number): string => {
  return `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(value)} m²`;
};
