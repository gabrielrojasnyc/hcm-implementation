'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useImplementationStore, OrgUnit } from '@/stores';
import { generateOrgUnits } from '@/lib/mock-ai';
import { cn } from '@/lib/utils';
import {
  Compass,
  Loader2,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Building2,
  Building,
  Briefcase,
  Users,
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface OrgGeneratorProps {
  onUnitsGenerated?: () => void;
}

const typeIcons = {
  company: Building2,
  division: Building,
  department: Briefcase,
  team: Users,
};

const typeColors = {
  company: 'text-purple-500 bg-purple-500/10',
  division: 'text-blue-500 bg-blue-500/10',
  department: 'text-green-500 bg-green-500/10',
  team: 'text-orange-500 bg-orange-500/10',
};

export function OrgGenerator({ onUnitsGenerated }: OrgGeneratorProps) {
  const [companyName, setCompanyName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [teamCount, setTeamCount] = useState([5]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedUnits, setGeneratedUnits] = useState<OrgUnit[]>([]);
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(new Set());

  const { addOrgUnit, orgUnits } = useImplementationStore();

  const handleGenerate = useCallback(async () => {
    if (!companyName.trim()) return;

    setIsGenerating(true);
    setProgress(0);
    setGeneratedUnits([]);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      // Generate org units
      const units = await generateOrgUnits(companyName, prompt, teamCount[0]);

      clearInterval(progressInterval);
      setProgress(100);
      setGeneratedUnits(units);
    } finally {
      setIsGenerating(false);
    }
  }, [companyName, prompt, teamCount]);

  const handleAcceptUnit = useCallback((unit: OrgUnit) => {
    addOrgUnit({
      name: unit.name,
      code: unit.code,
      type: unit.type,
      parentId: unit.parentId,
      managerId: unit.managerId,
      headcount: unit.headcount,
    });
    setGeneratedUnits((prev) => prev.filter((u) => u.id !== unit.id));
  }, [addOrgUnit]);

  const handleRejectUnit = useCallback((unitId: string) => {
    setGeneratedUnits((prev) => prev.filter((u) => u.id !== unitId));
  }, []);

  const handleAcceptAll = useCallback(() => {
    // Add in order to maintain parent-child relationships
    // First add root units (no parent)
    const rootUnits = generatedUnits.filter((u) => !u.parentId);
    const childUnits = generatedUnits.filter((u) => u.parentId);

    // Create a map to track old ID to new ID
    const idMap = new Map<string, string>();

    // Add root units first
    rootUnits.forEach((unit) => {
      const newId = addOrgUnit({
        name: unit.name,
        code: unit.code,
        type: unit.type,
        parentId: null,
        managerId: unit.managerId,
        headcount: unit.headcount,
      });
      idMap.set(unit.id, newId);
    });

    // Add child units with updated parent IDs
    childUnits.forEach((unit) => {
      const newParentId = unit.parentId ? idMap.get(unit.parentId) || null : null;
      const newId = addOrgUnit({
        name: unit.name,
        code: unit.code,
        type: unit.type,
        parentId: newParentId,
        managerId: unit.managerId,
        headcount: unit.headcount,
      });
      idMap.set(unit.id, newId);
    });

    setGeneratedUnits([]);
    onUnitsGenerated?.();
  }, [generatedUnits, addOrgUnit, onUnitsGenerated]);

  const toggleUnitExpand = (unitId: string) => {
    const newExpanded = new Set(expandedUnits);
    if (newExpanded.has(unitId)) {
      newExpanded.delete(unitId);
    } else {
      newExpanded.add(unitId);
    }
    setExpandedUnits(newExpanded);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Compass className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">AI Org Generator</h3>
            <p className="text-sm text-muted-foreground">
              Generate your org structure with AI assistance
            </p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Generator Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Company Name</label>
              <Input
                placeholder="e.g., Acme Corporation"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                disabled={isGenerating}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Description <span className="text-muted-foreground">(optional)</span>
              </label>
              <Textarea
                placeholder="Describe your org structure. E.g., 'A tech company with Engineering, Product, Sales, and Operations divisions. Each division should have multiple teams.'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[100px] resize-none"
                disabled={isGenerating}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Number of Teams</label>
                <span className="text-sm text-muted-foreground">{teamCount[0]}</span>
              </div>
              <Slider
                value={teamCount}
                onValueChange={setTeamCount}
                min={3}
                max={15}
                step={1}
                disabled={isGenerating}
              />
              <p className="text-xs text-muted-foreground">
                Generate between 3-15 teams (divisions and departments included)
              </p>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!companyName.trim() || isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Compass className="mr-2 h-4 w-4" />
                  Generate Org Structure
                </>
              )}
            </Button>
          </div>

          {/* Progress */}
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Generating org structure...</span>
                <span className="text-primary">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </motion.div>
          )}

          {/* Generated Units Preview */}
          <AnimatePresence mode="wait">
            {generatedUnits.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">
                    Generated Units ({generatedUnits.length})
                  </h4>
                  <Button size="sm" onClick={handleAcceptAll}>
                    <Check className="mr-2 h-4 w-4" />
                    Accept All
                  </Button>
                </div>

                <div className="space-y-3">
                  {generatedUnits.map((unit, index) => {
                    const isExpanded = expandedUnits.has(unit.id);
                    const Icon = typeIcons[unit.type];
                    const parentUnit = unit.parentId
                      ? generatedUnits.find((u) => u.id === unit.parentId)
                      : null;

                    return (
                      <motion.div
                        key={unit.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="overflow-hidden">
                          <Collapsible
                            open={isExpanded}
                            onOpenChange={() => toggleUnitExpand(unit.id)}
                          >
                            <CardHeader className="py-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', typeColors[unit.type])}>
                                    <Icon className="h-4 w-4" />
                                  </div>
                                  <div>
                                    <CardTitle className="text-sm">{unit.name}</CardTitle>
                                    <p className="text-xs text-muted-foreground">
                                      {unit.code} · {unit.type}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-green-500 hover:text-green-600 hover:bg-green-500/10"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAcceptUnit(unit);
                                    }}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRejectUnit(unit.id);
                                    }}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                  <CollapsibleTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      {isExpanded ? (
                                        <ChevronUp className="h-4 w-4" />
                                      ) : (
                                        <ChevronDown className="h-4 w-4" />
                                      )}
                                    </Button>
                                  </CollapsibleTrigger>
                                </div>
                              </div>
                            </CardHeader>
                            <CollapsibleContent>
                              <CardContent className="pt-0 space-y-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="text-xs font-medium text-muted-foreground mb-1">
                                      Type
                                    </p>
                                    <Badge variant="outline" className="capitalize">
                                      {unit.type}
                                    </Badge>
                                  </div>
                                  <div>
                                    <p className="text-xs font-medium text-muted-foreground mb-1">
                                      Headcount
                                    </p>
                                    <span className="font-medium">{unit.headcount}</span>
                                  </div>
                                </div>

                                {parentUnit && (
                                  <div>
                                    <p className="text-xs font-medium text-muted-foreground mb-1">
                                      Reports To
                                    </p>
                                    <div className="flex items-center gap-2">
                                      <Building2 className="h-4 w-4 text-muted-foreground" />
                                      <span className="text-sm">{parentUnit.name}</span>
                                    </div>
                                  </div>
                                )}
                              </CardContent>
                            </CollapsibleContent>
                          </Collapsible>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
}
