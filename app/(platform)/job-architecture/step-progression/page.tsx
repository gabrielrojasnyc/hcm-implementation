'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { StepProgression } from '@/stores/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

export default function StepProgressionPage() {
  const {
    stepProgressions,
    addStepProgression,
    updateStepProgression,
    deleteStepProgressions,
    jobGrades,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StepProgression | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    gradeId: '',
    stepNumber: 1,
    percentageIncrease: 0,
    yearsToNext: 1,
    status: 'active' as const,
  });

  const getGradeName = (gradeId: string) => {
    const grade = jobGrades.find((g) => g.id === gradeId);
    return grade?.name || '-';
  };

  const columns: Column<StepProgression>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    {
      key: 'gradeId',
      header: 'Grade',
      render: (item) => getGradeName(item.gradeId),
    },
    {
      key: 'stepNumber',
      header: 'Step',
      width: '80px',
      render: (item) => <Badge variant="outline">Step {item.stepNumber}</Badge>,
    },
    {
      key: 'percentageIncrease',
      header: '% Increase',
      width: '100px',
      render: (item) => `${item.percentageIncrease}%`,
    },
    {
      key: 'yearsToNext',
      header: 'Years to Next',
      width: '120px',
      render: (item) => `${item.yearsToNext} year${item.yearsToNext > 1 ? 's' : ''}`,
    },
    {
      key: 'status',
      header: 'Status',
      width: '100px',
      render: (item) => (
        <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
          {item.status}
        </Badge>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      code: '',
      description: '',
      gradeId: '',
      stepNumber: 1,
      percentageIncrease: 0,
      yearsToNext: 1,
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: StepProgression) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      gradeId: item.gradeId,
      stepNumber: item.stepNumber,
      percentageIncrease: item.percentageIncrease,
      yearsToNext: item.yearsToNext,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateStepProgression(editingItem.id, formData);
    } else {
      addStepProgression(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Step Progressions"
        description="Configure salary step increases within job grades"
        data={stepProgressions}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteStepProgressions}
        searchPlaceholder="Search progressions..."
        searchKey="name"
        addButtonLabel="Add Step"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Step Progression' : 'Add Step Progression'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., STEP-G1-1"
                />
              </div>
              <div className="space-y-2">
                <Label>Step Number</Label>
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={formData.stepNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stepNumber: parseInt(e.target.value) || 1,
                    })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Grade 1 - Step 1"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of this step..."
              />
            </div>
            <div className="space-y-2">
              <Label>Job Grade</Label>
              <Select
                value={formData.gradeId}
                onValueChange={(v) => setFormData({ ...formData, gradeId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  {jobGrades.map((grade) => (
                    <SelectItem key={grade.id} value={grade.id}>
                      {grade.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>% Increase</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  value={formData.percentageIncrease}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      percentageIncrease: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Years to Next Step</Label>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  value={formData.yearsToNext}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      yearsToNext: parseInt(e.target.value) || 1,
                    })
                  }
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label>Active</Label>
              <Switch
                checked={formData.status === 'active'}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, status: checked ? 'active' : 'inactive' })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
