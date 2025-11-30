'use client';

interface CurrencyCellProps {
  value: number;
  currency?: string;
  data?: { currency?: string };
}

export function CurrencyCellRenderer({ value, currency, data }: CurrencyCellProps) {
  if (value === null || value === undefined) return null;

  const currencyCode = currency || data?.currency || 'USD';

  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

  return <span className="text-sm tabular-nums">{formatted}</span>;
}

// AG Grid cell renderer component
export const CurrencyCell = (props: CurrencyCellProps) => {
  return <CurrencyCellRenderer value={props.value} data={props.data} />;
};
