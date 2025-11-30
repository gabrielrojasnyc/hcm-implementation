'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Save, RotateCcw, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface PositionDecision {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  value?: string;
  options?: string[];
}

const defaultDecisions: PositionDecision[] = [
  {
    id: 'position-management-enabled',
    name: 'Enable Position Management',
    description: 'When enabled, all worker assignments require a position to be created first.',
    enabled: true,
  },
  {
    id: 'position-overlap',
    name: 'Allow Position Overlap',
    description: 'Allow multiple workers to be assigned to the same position simultaneously.',
    enabled: false,
  },
  {
    id: 'headcount-control',
    name: 'Headcount Control',
    description: 'Enforce headcount limits based on approved positions.',
    enabled: true,
  },
  {
    id: 'position-budgeting',
    name: 'Position Budgeting',
    description: 'Track and enforce budgets at the position level.',
    enabled: false,
  },
  {
    id: 'auto-create-position',
    name: 'Auto-Create Positions on Hire',
    description: 'Automatically create a new position when hiring without selecting an existing one.',
    enabled: false,
  },
  {
    id: 'position-approval',
    name: 'Require Position Approval',
    description: 'New positions must be approved before they can be filled.',
    enabled: true,
  },
  {
    id: 'default-position-status',
    name: 'Default Position Status',
    description: 'The default status for newly created positions.',
    enabled: true,
    value: 'open',
    options: ['open', 'frozen', 'pending-approval'],
  },
  {
    id: 'position-time-tracking',
    name: 'Position Time Tracking',
    description: 'Track time-based metrics for positions (time to fill, average tenure, etc.).',
    enabled: true,
  },
  {
    id: 'successor-planning',
    name: 'Successor Planning',
    description: 'Enable succession planning features for positions.',
    enabled: false,
  },
  {
    id: 'position-costing',
    name: 'Position Costing',
    description: 'Enable detailed cost tracking for each position.',
    enabled: true,
  },
];

export default function PositionDecisionsPage() {
  const [decisions, setDecisions] = useState<PositionDecision[]>(defaultDecisions);
  const [hasChanges, setHasChanges] = useState(false);

  const updateDecision = (id: string, updates: Partial<PositionDecision>) => {
    setDecisions((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d))
    );
    setHasChanges(true);
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    setHasChanges(false);
  };

  const handleReset = () => {
    setDecisions(defaultDecisions);
    setHasChanges(false);
  };

  const enabledCount = decisions.filter((d) => d.enabled).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Position Management Decisions</h1>
          <p className="text-muted-foreground">
            Configure how positions are managed in your organization
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave} disabled={!hasChanges}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm">
        <Badge variant="outline">
          {enabledCount} of {decisions.length} features enabled
        </Badge>
        {hasChanges && (
          <Badge variant="secondary">Unsaved changes</Badge>
        )}
      </div>

      {/* Decisions */}
      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Core Settings</CardTitle>
            <CardDescription>
              Fundamental position management configuration options
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {decisions.slice(0, 6).map((decision) => (
                <AccordionItem key={decision.id} value={decision.id}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{decision.name}</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs">{decision.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <Badge variant={decision.enabled ? 'default' : 'secondary'}>
                        {decision.enabled ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-2">
                      <p className="text-sm text-muted-foreground">
                        {decision.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Label htmlFor={decision.id}>Enable this feature</Label>
                        <Switch
                          id={decision.id}
                          checked={decision.enabled}
                          onCheckedChange={(checked) =>
                            updateDecision(decision.id, { enabled: checked })
                          }
                        />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Advanced Settings</CardTitle>
            <CardDescription>
              Additional configuration options for position management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {decisions.slice(6).map((decision) => (
                <AccordionItem key={decision.id} value={decision.id}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{decision.name}</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs">{decision.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <Badge variant={decision.enabled ? 'default' : 'secondary'}>
                        {decision.enabled ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-2">
                      <p className="text-sm text-muted-foreground">
                        {decision.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Label htmlFor={decision.id}>Enable this feature</Label>
                        <Switch
                          id={decision.id}
                          checked={decision.enabled}
                          onCheckedChange={(checked) =>
                            updateDecision(decision.id, { enabled: checked })
                          }
                        />
                      </div>
                      {decision.options && decision.enabled && (
                        <div className="space-y-2">
                          <Label>Value</Label>
                          <Select
                            value={decision.value}
                            onValueChange={(value) =>
                              updateDecision(decision.id, { value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {decision.options.map((option) => (
                                <SelectItem key={option} value={option}>
                                  {option.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
