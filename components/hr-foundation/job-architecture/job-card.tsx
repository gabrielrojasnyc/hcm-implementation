'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { JobProfile } from '@/stores/types';
import { cn } from '@/lib/utils';
import {
  Briefcase,
  DollarSign,
  Compass,
  User,
  MoreVertical,
  Pencil,
  Trash2,
  Copy,
  CheckCircle2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface JobCardProps {
  job: JobProfile;
  isSelected?: boolean;
  onClick?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function JobCard({ job, isSelected, onClick, onEdit, onDelete }: JobCardProps) {
  const formatSalary = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: job.compensationRange.currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const statusColors = {
    draft: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    review: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    approved: 'bg-green-500/10 text-green-500 border-green-500/20',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
    >
      <Card
        className={cn(
          'cursor-pointer transition-all duration-200 group',
          isSelected
            ? 'ring-2 ring-primary border-primary'
            : 'hover:border-primary/50'
        )}
        onClick={onClick}
      >
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-sm leading-tight">{job.title}</h4>
                <p className="text-xs text-muted-foreground">{job.code}</p>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onEdit}>
                  <Pencil className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Copy className="h-4 w-4 mr-2" />
                  Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Approve
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.();
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Level & Status */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">
              {job.level.name}
            </Badge>
            <Badge variant="outline" className={cn('text-xs', statusColors[job.status])}>
              {job.status}
            </Badge>
            {job.createdBy === 'ai' && (
              <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                <Compass className="h-3 w-3 mr-1" />
                AI Generated
              </Badge>
            )}
          </div>

          {/* Description preview */}
          <p className="text-xs text-muted-foreground line-clamp-2">
            {job.description}
          </p>

          {/* Compensation */}
          <div className="flex items-center gap-2 text-xs">
            <DollarSign className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">
              {formatSalary(job.compensationRange.minSalary)} -{' '}
              {formatSalary(job.compensationRange.maxSalary)}
            </span>
          </div>

          {/* FLSA Status */}
          <div className="flex items-center gap-2 text-xs">
            <User className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground capitalize">
              {job.flsaStatus}
            </span>
          </div>

          {/* Competencies preview */}
          {job.competencies.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {job.competencies.slice(0, 3).map((comp) => (
                <Badge key={comp.id} variant="secondary" className="text-[10px] px-1.5 py-0">
                  {comp.name}
                </Badge>
              ))}
              {job.competencies.length > 3 && (
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  +{job.competencies.length - 3}
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
