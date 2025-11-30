'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useImplementationStore, JobFamily } from '@/stores';
import { cn } from '@/lib/utils';
import {
  ChevronRight,
  Folder,
  FolderOpen,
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

interface JobFamilyTreeProps {
  selectedFamilyId: string | null;
  onSelectFamily: (id: string | null) => void;
}

const familyColors = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-cyan-500',
];

export function JobFamilyTree({ selectedFamilyId, onSelectFamily }: JobFamilyTreeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFamilies, setExpandedFamilies] = useState<Set<string>>(new Set());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newFamilyName, setNewFamilyName] = useState('');
  const [newFamilyCode, setNewFamilyCode] = useState('');

  const { jobFamilies, jobProfiles, addJobFamily, deleteJobFamily } = useImplementationStore();

  const filteredFamilies = jobFamilies.filter((family) =>
    family.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    family.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getJobCount = (familyId: string) =>
    jobProfiles.filter((job) => job.familyId === familyId).length;

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedFamilies);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedFamilies(newExpanded);
  };

  const handleAddFamily = () => {
    if (!newFamilyName.trim()) return;

    addJobFamily({
      name: newFamilyName.trim(),
      code: newFamilyCode.trim() || newFamilyName.substring(0, 3).toUpperCase(),
      description: '',
      parentId: null,
      color: familyColors[jobFamilies.length % familyColors.length],
    });

    setNewFamilyName('');
    setNewFamilyCode('');
    setIsAddDialogOpen(false);
  };

  return (
    <div className="h-full flex flex-col border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">Job Families</h3>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Plus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Job Family</DialogTitle>
                <DialogDescription>
                  Create a new job family to organize related job profiles.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Family Name</label>
                  <Input
                    placeholder="e.g., Engineering"
                    value={newFamilyName}
                    onChange={(e) => setNewFamilyName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Code (optional)</label>
                  <Input
                    placeholder="e.g., ENG"
                    value={newFamilyCode}
                    onChange={(e) => setNewFamilyCode(e.target.value)}
                    maxLength={5}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddFamily} disabled={!newFamilyName.trim()}>
                  Add Family
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search families..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
      </div>

      {/* Family List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {/* All Jobs option */}
          <button
            onClick={() => onSelectFamily(null)}
            className={cn(
              'w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
              selectedFamilyId === null
                ? 'bg-primary/10 text-primary'
                : 'hover:bg-muted'
            )}
          >
            <Folder className="h-4 w-4" />
            <span>All Jobs</span>
            <Badge variant="secondary" className="ml-auto text-xs">
              {jobProfiles.length}
            </Badge>
          </button>

          {/* Family items */}
          <AnimatePresence>
            {filteredFamilies.map((family, index) => {
              const isSelected = selectedFamilyId === family.id;
              const isExpanded = expandedFamilies.has(family.id);
              const jobCount = getJobCount(family.id);

              return (
                <motion.div
                  key={family.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <div
                    className={cn(
                      'group flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                      isSelected ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
                    )}
                    onClick={() => onSelectFamily(family.id)}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(family.id);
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
                    <div
                      className={cn('h-3 w-3 rounded-full', family.color || 'bg-primary')}
                    />
                    {isExpanded ? (
                      <FolderOpen className="h-4 w-4" />
                    ) : (
                      <Folder className="h-4 w-4" />
                    )}
                    <span className="flex-1 truncate">{family.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {jobCount}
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
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => deleteJobFamily(family.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredFamilies.length === 0 && searchQuery && (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No families match &quot;{searchQuery}&quot;
            </div>
          )}

          {jobFamilies.length === 0 && (
            <div className="text-center py-8">
              <Folder className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No job families yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Create a family or generate jobs with AI
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
