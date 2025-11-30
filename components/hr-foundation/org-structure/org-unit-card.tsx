'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { OrgUnit } from '@/stores/types';
import { useImplementationStore } from '@/stores';
import { cn } from '@/lib/utils';
import {
  Building2,
  Building,
  Briefcase,
  Users,
  MoreVertical,
  Pencil,
  Trash2,
  Copy,
  Plus,
  ChevronRight,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface OrgUnitCardProps {
  unit: OrgUnit;
  isSelected?: boolean;
  onClick?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const typeIcons = {
  company: Building2,
  division: Building,
  department: Briefcase,
  team: Users,
};

const typeColors = {
  company: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  division: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  department: 'bg-green-500/10 text-green-500 border-green-500/20',
  team: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
};

const typeBgColors = {
  company: 'bg-purple-500/10',
  division: 'bg-blue-500/10',
  department: 'bg-green-500/10',
  team: 'bg-orange-500/10',
};

const typeTextColors = {
  company: 'text-purple-500',
  division: 'text-blue-500',
  department: 'text-green-500',
  team: 'text-orange-500',
};

export function OrgUnitCard({ unit, isSelected, onClick, onEdit, onDelete }: OrgUnitCardProps) {
  const { orgUnits } = useImplementationStore();

  const Icon = typeIcons[unit.type];
  const parentUnit = unit.parentId ? orgUnits.find((u) => u.id === unit.parentId) : null;
  const childCount = orgUnits.filter((u) => u.parentId === unit.id).length;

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
              <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', typeBgColors[unit.type])}>
                <Icon className={cn('h-4 w-4', typeTextColors[unit.type])} />
              </div>
              <div>
                <h4 className="font-semibold text-sm leading-tight">{unit.name}</h4>
                <p className="text-xs text-muted-foreground">{unit.code}</p>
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
                  <Plus className="h-4 w-4 mr-2" />
                  Add Child Unit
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
          {/* Type Badge */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={cn('text-xs capitalize', typeColors[unit.type])}>
              {unit.type}
            </Badge>
          </div>

          {/* Parent info */}
          {parentUnit && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ChevronRight className="h-3 w-3" />
              <span>Reports to: {parentUnit.name}</span>
            </div>
          )}

          {/* Stats */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs">
              <Users className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">
                {unit.headcount} {unit.headcount === 1 ? 'person' : 'people'}
              </span>
            </div>
            {childCount > 0 && (
              <div className="flex items-center gap-2 text-xs">
                <Building className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">
                  {childCount} {childCount === 1 ? 'child unit' : 'child units'}
                </span>
              </div>
            )}
          </div>

          {/* Manager placeholder */}
          {unit.managerId && (
            <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
              <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Users className="h-3 w-3 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">Manager assigned</span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
