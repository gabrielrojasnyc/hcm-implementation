'use client';

import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface ValidationIssue {
  severity: 'error' | 'warning' | 'info';
  message: string;
}

interface ValidationCellProps {
  value: unknown;
  data?: {
    validationStatus?: {
      issues?: ValidationIssue[];
    };
  };
  colDef?: {
    field?: string;
  };
}

export function ValidationCellRenderer({ value, data, colDef }: ValidationCellProps) {
  const field = colDef?.field;
  const issues = data?.validationStatus?.issues?.filter((issue) => issue.field === field) || [];

  if (issues.length === 0) {
    return <span>{String(value ?? '')}</span>;
  }

  const mostSevere = issues.reduce((acc, issue) => {
    const severityOrder = { error: 3, warning: 2, info: 1 };
    return severityOrder[issue.severity] > severityOrder[acc.severity] ? issue : acc;
  }, issues[0]);

  const Icon =
    mostSevere.severity === 'error'
      ? AlertCircle
      : mostSevere.severity === 'warning'
        ? AlertTriangle
        : Info;

  const iconColor =
    mostSevere.severity === 'error'
      ? 'text-red-500'
      : mostSevere.severity === 'warning'
        ? 'text-yellow-500'
        : 'text-blue-500';

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-2">
            <span>{String(value ?? '')}</span>
            <Icon className={cn('h-4 w-4', iconColor)} />
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <div className="space-y-1">
            {issues.map((issue, idx) => (
              <p key={idx} className="text-xs">
                {issue.message}
              </p>
            ))}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// AG Grid cell renderer component
export const ValidationCell = (props: ValidationCellProps) => {
  return <ValidationCellRenderer {...props} />;
};
