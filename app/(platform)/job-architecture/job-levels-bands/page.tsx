'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { JobLevelBand } from '@/stores/types';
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
import { Switch } from '@/components/ui/switch';

export default function JobLevelsBandsPage() {
  const { jobLevelBands, addJobLevelBand, updateJobLevelBand, deleteJobLevelBands } =
    useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<JobLevelBand | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    level: 1,
    minSalary: 0,
    maxSalary: 0,
    status: 'active' as const,
  });

  const columns: Column<JobLevelBand>[] = [
    { key: 'code', header: 'Code', width: '100px' },
    { key: 'name', header: 'Name' },
    {
      key: 'level',
      header: 'Level',
      width: '80px',
      render: (item) => <Badge variant="outline">L{item.level}</Badge>,
    },
    {
      key: 'minSalary',
      header: 'Salary Range',
      render: (item) =>
        item.minSalary && item.maxSalary
          ? `$${item.minSalary.toLocaleString()} - $${item.maxSalary.toLocaleString()}`
          : '-',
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
      level: 1,
      minSalary: 0,
      maxSalary: 0,
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: JobLevelBand) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      level: item.level,
      minSalary: item.minSalary || 0,
      maxSalary: item.maxSalary || 0,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateJobLevelBand(editingItem.id, formData);
    } else {
      addJobLevelBand(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Job Levels & Bands"
        description="Define career levels and compensation bands for your organization"
        data={jobLevelBands}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteJobLevelBands}
        searchPlaceholder="Search levels..."
        searchKey="name"
        addButtonLabel="Add Level Band"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Job Level Band' : 'Add Job Level Band'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., L1"
                />
              </div>
              <div className="space-y-2">
                <Label>Level Number</Label>
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={formData.level}
                  onChange={(e) =>
                    setFormData({ ...formData, level: parseInt(e.target.value) || 1 })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Entry Level"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of this level band..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Min Salary</Label>
                <Input
                  type="number"
                  value={formData.minSalary}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      minSalary: parseInt(e.target.value) || 0,
                    })
                  }
                  placeholder="e.g., 50000"
                />
              </div>
              <div className="space-y-2">
                <Label>Max Salary</Label>
                <Input
                  type="number"
                  value={formData.maxSalary}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      maxSalary: parseInt(e.target.value) || 0,
                    })
                  }
                  placeholder="e.g., 80000"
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
