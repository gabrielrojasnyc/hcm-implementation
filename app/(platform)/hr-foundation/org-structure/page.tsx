'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useImplementationStore } from '@/stores';
import { OrgTree } from '@/components/hr-foundation/org-structure/org-tree';
import { OrgUnitCard } from '@/components/hr-foundation/org-structure/org-unit-card';
import { OrgGenerator } from '@/components/hr-foundation/org-structure/org-generator';
import {
  Compass,
  Grid3X3,
  List,
  Filter,
  Download,
  Upload,
  Building2,
  Users,
} from 'lucide-react';

export default function OrgStructurePage() {
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [rightPanelTab, setRightPanelTab] = useState<'generator' | 'details'>('generator');

  const {
    orgUnits,
    selectedOrgUnitId,
    setSelectedOrgUnit,
    deleteOrgUnit,
  } = useImplementationStore();

  // Filter org units by type
  const filteredUnits = selectedTypeFilter
    ? orgUnits.filter((unit) => unit.type === selectedTypeFilter)
    : orgUnits;

  const selectedUnit = selectedOrgUnitId
    ? orgUnits.find((u) => u.id === selectedOrgUnitId)
    : null;

  // Count by type
  const typeCounts = orgUnits.reduce((acc, unit) => {
    acc[unit.type] = (acc[unit.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="h-[calc(100vh-8rem)]">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Organization Structure</h1>
            <p className="text-muted-foreground mt-1">
              Define and manage your organization&apos;s hierarchy
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-4">
          <Badge variant="secondary" className="px-3 py-1">
            {orgUnits.length} Units
          </Badge>
          {typeCounts.company && (
            <Badge variant="secondary" className="px-3 py-1">
              {typeCounts.company} Companies
            </Badge>
          )}
          {typeCounts.division && (
            <Badge variant="secondary" className="px-3 py-1">
              {typeCounts.division} Divisions
            </Badge>
          )}
          {typeCounts.department && (
            <Badge variant="secondary" className="px-3 py-1">
              {typeCounts.department} Departments
            </Badge>
          )}
          {typeCounts.team && (
            <Badge variant="secondary" className="px-3 py-1">
              {typeCounts.team} Teams
            </Badge>
          )}
        </div>
      </div>

      {/* Three Panel Layout */}
      <div className="grid grid-cols-[280px_1fr_400px] gap-0 h-[calc(100%-120px)] border border-border rounded-lg overflow-hidden bg-card">
        {/* Left Panel - Org Tree */}
        <OrgTree
          selectedTypeFilter={selectedTypeFilter}
          onSelectType={setSelectedTypeFilter}
        />

        {/* Center Panel - Org Unit Grid */}
        <div className="flex flex-col border-r border-border">
          {/* Toolbar */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm">
                {selectedTypeFilter
                  ? `${selectedTypeFilter.charAt(0).toUpperCase() + selectedTypeFilter.slice(1)}s`
                  : 'All Units'}
              </h3>
              <Badge variant="outline" className="text-xs">
                {filteredUnits.length}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Filter className="h-4 w-4" />
              </Button>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-none"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-none"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Org Unit Cards */}
          <ScrollArea className="flex-1">
            <div className="p-4">
              {filteredUnits.length > 0 ? (
                <motion.div
                  layout
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-2 gap-4'
                      : 'space-y-3'
                  }
                >
                  <AnimatePresence mode="popLayout">
                    {filteredUnits.map((unit) => (
                      <OrgUnitCard
                        key={unit.id}
                        unit={unit}
                        isSelected={selectedOrgUnitId === unit.id}
                        onClick={() => {
                          setSelectedOrgUnit(unit.id);
                          setRightPanelTab('details');
                        }}
                        onDelete={() => deleteOrgUnit(unit.id)}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[400px] text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                    <Building2 className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h4 className="font-semibold mb-2">No organizational units yet</h4>
                  <p className="text-sm text-muted-foreground mb-4 max-w-[300px]">
                    {selectedTypeFilter
                      ? `No ${selectedTypeFilter}s found. Generate some with AI or create manually.`
                      : 'Start by generating your org structure with AI or creating units manually.'}
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setRightPanelTab('generator')}
                  >
                    <Compass className="h-4 w-4 mr-2" />
                    Generate with AI
                  </Button>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel - Generator / Details */}
        <div className="bg-background">
          <Tabs value={rightPanelTab} onValueChange={(v) => setRightPanelTab(v as typeof rightPanelTab)}>
            <div className="border-b border-border">
              <TabsList className="w-full justify-start h-14 rounded-none bg-transparent p-0">
                <TabsTrigger
                  value="generator"
                  className="h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Compass className="h-4 w-4 mr-2" />
                  AI Generator
                </TabsTrigger>
                <TabsTrigger
                  value="details"
                  className="h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  disabled={!selectedOrgUnitId}
                >
                  <Building2 className="h-4 w-4 mr-2" />
                  Details
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="generator" className="m-0 h-[calc(100%-56px)]">
              <OrgGenerator
                onUnitsGenerated={() => {
                  // Could trigger any additional actions
                }}
              />
            </TabsContent>

            <TabsContent value="details" className="m-0 p-6">
              {selectedOrgUnitId ? (
                <OrgUnitDetailPanel unitId={selectedOrgUnitId} />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground">
                    Select an org unit to view details
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

// Org Unit Detail Panel Component
function OrgUnitDetailPanel({ unitId }: { unitId: string }) {
  const { orgUnits, updateOrgUnit } = useImplementationStore();
  const unit = orgUnits.find((u) => u.id === unitId);

  if (!unit) {
    return (
      <div className="text-center text-muted-foreground">Unit not found</div>
    );
  }

  const parentUnit = unit.parentId ? orgUnits.find((u) => u.id === unit.parentId) : null;
  const childUnits = orgUnits.filter((u) => u.parentId === unit.id);

  const typeColors = {
    company: 'bg-purple-500/10 text-purple-500',
    division: 'bg-blue-500/10 text-blue-500',
    department: 'bg-green-500/10 text-green-500',
    team: 'bg-orange-500/10 text-orange-500',
  };

  return (
    <ScrollArea className="h-[calc(100vh-16rem)]">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge
              variant="outline"
              className={typeColors[unit.type]}
            >
              {unit.type}
            </Badge>
          </div>
          <h2 className="text-xl font-bold">{unit.name}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {unit.code}
          </p>
        </div>

        {/* Basic Info */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Basic Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Type</p>
              <p className="font-medium capitalize">{unit.type}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Headcount</p>
              <p className="font-medium">{unit.headcount}</p>
            </div>
            {parentUnit && (
              <div className="col-span-2">
                <p className="text-muted-foreground">Reports To</p>
                <p className="font-medium">{parentUnit.name}</p>
              </div>
            )}
          </div>
        </div>

        {/* Child Units */}
        {childUnits.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Direct Reports ({childUnits.length})</h3>
            <div className="space-y-2">
              {childUnits.map((child) => (
                <div
                  key={child.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      {child.type === 'team' ? (
                        <Users className="h-4 w-4 text-primary" />
                      ) : (
                        <Building2 className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{child.name}</p>
                      <p className="text-xs text-muted-foreground">{child.code}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs capitalize">
                    {child.type}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hierarchy Path */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Hierarchy Path</h3>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {(() => {
              const path: typeof orgUnits = [];
              let current = unit;
              while (current) {
                path.unshift(current);
                current = current.parentId
                  ? orgUnits.find((u) => u.id === current.parentId)!
                  : null!;
              }
              return path.map((p, i) => (
                <span key={p.id} className="flex items-center gap-2">
                  {i > 0 && <span className="text-muted-foreground">/</span>}
                  <span className={p.id === unit.id ? 'font-medium text-primary' : 'text-muted-foreground'}>
                    {p.name}
                  </span>
                </span>
              ));
            })()}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4 border-t border-border">
          <Button variant="outline" className="flex-1">
            Edit Unit
          </Button>
          <Button className="flex-1">
            Add Child Unit
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}
