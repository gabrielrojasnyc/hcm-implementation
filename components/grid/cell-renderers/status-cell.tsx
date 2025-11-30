'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusCellProps {
  value: string;
}

const statusStyles: Record<string, string> = {
  active: 'bg-green-500/10 text-green-500 border-green-500/20',
  inactive: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
  pending: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  draft: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  review: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  approved: 'bg-green-500/10 text-green-500 border-green-500/20',
  rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
  open: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  filled: 'bg-green-500/10 text-green-500 border-green-500/20',
  frozen: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  closed: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

export function StatusCellRenderer({ value }: StatusCellProps) {
  if (!value) return null;

  const statusKey = value.toLowerCase().replace(/[^a-z]/g, '');
  const style = statusStyles[statusKey] || statusStyles.pending;

  return (
    <Badge variant="outline" className={cn('text-xs capitalize', style)}>
      {value}
    </Badge>
  );
}

// AG Grid cell renderer component
export const StatusCell = (props: { value: string }) => {
  return <StatusCellRenderer value={props.value} />;
};
