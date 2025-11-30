'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useImplementationStore, OrgUnit } from '@/stores';
import { cn } from '@/lib/utils';
import {
  ChevronRight,
  Building2,
  Building,
  Briefcase,
  Users,
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface OrgTreeProps {
  selectedTypeFilter: string | null;
  onSelectType: (type: string | null) => void;
}

const typeIcons = {
  company: Building2,
  division: Building,
  department: Briefcase,
  team: Users,
};

const typeColors = {
  company: 'bg-purple-500',
  division: 'bg-blue-500',
  department: 'bg-green-500',
  team: 'bg-orange-500',
};

export function OrgTree({ selectedTypeFilter, onSelectType }: OrgTreeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(new Set());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newUnitName, setNewUnitName] = useState('');
  const [newUnitCode, setNewUnitCode] = useState('');
  const [newUnitType, setNewUnitType] = useState<OrgUnit['type']>('department');

  const { orgUnits, addOrgUnit, deleteOrgUnit } = useImplementationStore();

  // Build tree structure
  const rootUnits = orgUnits.filter((unit) => !unit.parentId);

  const getChildUnits = (parentId: string) =>
    orgUnits.filter((unit) => unit.parentId === parentId);

  const getUnitCount = (type: OrgUnit['type']) =>
    orgUnits.filter((unit) => unit.type === type).length;

  const filteredUnits = orgUnits.filter((unit) =>
    unit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    unit.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedUnits);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedUnits(newExpanded);
  };

  const handleAddUnit = () => {
    if (!newUnitName.trim()) return;

    addOrgUnit({
      name: newUnitName.trim(),
      code: newUnitCode.trim() || newUnitName.substring(0, 3).toUpperCase(),
      type: newUnitType,
      parentId: null,
      managerId: null,
      headcount: 0,
    });

    setNewUnitName('');
    setNewUnitCode('');
    setNewUnitType('department');
    setIsAddDialogOpen(false);
  };

  // Recursive tree node component
  const TreeNode = ({ unit, level = 0 }: { unit: OrgUnit; level?: number }) => {
    const children = getChildUnits(unit.id);
    const hasChildren = children.length > 0;
    const isExpanded = expandedUnits.has(unit.id);
    const Icon = typeIcons[unit.type];

    return (
      <div>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div
            className={cn(
              'group flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
              selectedTypeFilter === unit.type ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
            )}
            style={{ paddingLeft: `${12 + level * 16}px` }}
            onClick={() => onSelectType(unit.type)}
          >
            {hasChildren ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(unit.id);
                }}
                className="p-0.5 hover:bg-muted-foreground/10 rounded"
              >
                <ChevronRight
                  className={cn(
                    'h-4 w-4 transition-transform',
                    isExpanded && 'rotate-90'
                  )}
                />
              </button>
            ) : (
              <span className="w-5" />
            )}
            <div className={cn('h-3 w-3 rounded-full', typeColors[unit.type])} />
            <Icon className="h-4 w-4" />
            <span className="flex-1 truncate">{unit.name}</span>
            <Badge variant="secondary" className="text-xs">
              {unit.headcount}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-muted-foreground/10 rounded transition-opacity"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Pencil className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Child
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => deleteOrgUnit(unit.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </motion.div>

        {/* Children */}
        <AnimatePresence>
          {isExpanded && hasChildren && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {children.map((child) => (
                <TreeNode key={child.id} unit={child} level={level + 1} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">Org Hierarchy</h3>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Plus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Org Unit</DialogTitle>
                <DialogDescription>
                  Create a new organizational unit.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Unit Name</label>
                  <Input
                    placeholder="e.g., Engineering Department"
                    value={newUnitName}
                    onChange={(e) => setNewUnitName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Code (optional)</label>
                  <Input
                    placeholder="e.g., ENG"
                    value={newUnitCode}
                    onChange={(e) => setNewUnitCode(e.target.value)}
                    maxLength={10}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Type</label>
                  <Select value={newUnitType} onValueChange={(v) => setNewUnitType(v as OrgUnit['type'])}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="company">Company</SelectItem>
                      <SelectItem value="division">Division</SelectItem>
                      <SelectItem value="department">Department</SelectItem>
                      <SelectItem value="team">Team</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddUnit} disabled={!newUnitName.trim()}>
                  Add Unit
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search units..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
      </div>

      {/* Type Filters */}
      <div className="p-2 border-b border-border">
        <button
          onClick={() => onSelectType(null)}
          className={cn(
            'w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
            selectedTypeFilter === null
              ? 'bg-primary/10 text-primary'
              : 'hover:bg-muted'
          )}
        >
          <Building2 className="h-4 w-4" />
          <span>All Units</span>
          <Badge variant="secondary" className="ml-auto text-xs">
            {orgUnits.length}
          </Badge>
        </button>

        {/* Type quick filters */}
        <div className="mt-2 space-y-1">
          {(['company', 'division', 'department', 'team'] as const).map((type) => {
            const Icon = typeIcons[type];
            const count = getUnitCount(type);
            return (
              <button
                key={type}
                onClick={() => onSelectType(type)}
                className={cn(
                  'w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors',
                  selectedTypeFilter === type
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-muted'
                )}
              >
                <div className={cn('h-2 w-2 rounded-full', typeColors[type])} />
                <Icon className="h-4 w-4" />
                <span className="capitalize">{type}s</span>
                <Badge variant="secondary" className="ml-auto text-xs">
                  {count}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tree View */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {searchQuery ? (
            // Flat search results
            <AnimatePresence>
              {filteredUnits.map((unit, index) => {
                const Icon = typeIcons[unit.type];
                return (
                  <motion.div
                    key={unit.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <div
                      className={cn(
                        'group flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                        'hover:bg-muted'
                      )}
                      onClick={() => onSelectType(unit.type)}
                    >
                      <div className={cn('h-3 w-3 rounded-full', typeColors[unit.type])} />
                      <Icon className="h-4 w-4" />
                      <span className="flex-1 truncate">{unit.name}</span>
                      <Badge variant="secondary" className="text-xs capitalize">
                        {unit.type}
                      </Badge>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          ) : (
            // Tree view
            rootUnits.map((unit) => (
              <TreeNode key={unit.id} unit={unit} />
            ))
          )}

          {filteredUnits.length === 0 && searchQuery && (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No units match &quot;{searchQuery}&quot;
            </div>
          )}

          {orgUnits.length === 0 && (
            <div className="text-center py-8">
              <Building2 className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No org units yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Create units or generate with AI
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
