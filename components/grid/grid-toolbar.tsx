'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Compass,
  CheckCircle2,
  Download,
  Upload,
  Trash2,
  Plus,
  Search,
  Filter,
} from 'lucide-react';

interface GridToolbarProps {
  moduleName: string;
  selectedCount: number;
  totalCount: number;
  aiGeneratedCount?: number;
  enableAIGeneration?: boolean;
  enableAIValidation?: boolean;
  enableSearch?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onGenerateClick?: () => void;
  onValidateClick?: () => void;
  onExportClick?: () => void;
  onImportClick?: () => void;
  onDeleteClick?: () => void;
  onAddClick?: () => void;
}

export function GridToolbar({
  moduleName,
  selectedCount,
  totalCount,
  aiGeneratedCount = 0,
  enableAIGeneration = true,
  enableAIValidation = true,
  enableSearch = true,
  searchValue = '',
  onSearchChange,
  onGenerateClick,
  onValidateClick,
  onExportClick,
  onImportClick,
  onDeleteClick,
  onAddClick,
}: GridToolbarProps) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border bg-card">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-sm">{moduleName}</h3>
          <Badge variant="secondary" className="text-xs">
            {totalCount} records
          </Badge>
          {aiGeneratedCount > 0 && (
            <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
              <Compass className="h-3 w-3 mr-1" />
              {aiGeneratedCount} AI
            </Badge>
          )}
          {selectedCount > 0 && (
            <Badge variant="outline" className="text-xs">
              {selectedCount} selected
            </Badge>
          )}
        </div>

        {enableSearch && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Quick filter..."
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="pl-9 h-8 w-[200px] text-sm"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        {enableAIGeneration && (
          <Button
            variant="outline"
            size="sm"
            onClick={onGenerateClick}
            className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
          >
            <Compass className="h-4 w-4 mr-2" />
            AI Generate
          </Button>
        )}

        {enableAIValidation && (
          <Button variant="outline" size="sm" onClick={onValidateClick}>
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Validate
          </Button>
        )}

        <div className="h-6 w-px bg-border mx-1" />

        <Button variant="outline" size="sm" onClick={onAddClick}>
          <Plus className="h-4 w-4 mr-2" />
          Add Row
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onImportClick}>
          <Upload className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onExportClick}>
          <Download className="h-4 w-4" />
        </Button>

        {selectedCount > 0 && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={onDeleteClick}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
