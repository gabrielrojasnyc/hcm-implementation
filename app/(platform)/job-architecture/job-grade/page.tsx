'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { JobGrade } from '@/stores/types';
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

export default function JobGradePage() {
  const { jobGrades, addJobGrade, updateJobGrade, deleteJobGrades } =
    useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<JobGrade | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    gradeNumber: 1,
    minSalary: 0,
    midSalary: 0,
    maxSalary: 0,
    status: 'active' as const,
  });

  const columns: Column<JobGrade>[] = [
    { key: 'code', header: 'Code', width: '100px' },
    { key: 'name', header: 'Name' },
    {
      key: 'gradeNumber',
      header: 'Grade',
      width: '80px',
      render: (item) => <Badge variant="outline">G{item.gradeNumber}</Badge>,
    },
    {
      key: 'minSalary',
      header: 'Min',
      width: '110px',
      render: (item) => (item.minSalary ? `$${item.minSalary.toLocaleString()}` : '-'),
    },
    {
      key: 'midSalary',
      header: 'Mid',
      width: '110px',
      render: (item) => (item.midSalary ? `$${item.midSalary.toLocaleString()}` : '-'),
    },
    {
      key: 'maxSalary',
      header: 'Max',
      width: '110px',
      render: (item) => (item.maxSalary ? `$${item.maxSalary.toLocaleString()}` : '-'),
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
      gradeNumber: 1,
      minSalary: 0,
      midSalary: 0,
      maxSalary: 0,
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: JobGrade) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      gradeNumber: item.gradeNumber,
      minSalary: item.minSalary || 0,
      midSalary: item.midSalary || 0,
      maxSalary: item.maxSalary || 0,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateJobGrade(editingItem.id, formData);
    } else {
      addJobGrade(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Job Grades"
        description="Define compensation grades and salary ranges for your organization"
        data={jobGrades}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteJobGrades}
        searchPlaceholder="Search grades..."
        searchKey="name"
        addButtonLabel="Add Grade"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Job Grade' : 'Add Job Grade'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., G1"
                />
              </div>
              <div className="space-y-2">
                <Label>Grade Number</Label>
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={formData.gradeNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      gradeNumber: parseInt(e.target.value) || 1,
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
                placeholder="e.g., Grade 1 - Entry"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of this grade..."
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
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
                  placeholder="40000"
                />
              </div>
              <div className="space-y-2">
                <Label>Mid Salary</Label>
                <Input
                  type="number"
                  value={formData.midSalary}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      midSalary: parseInt(e.target.value) || 0,
                    })
                  }
                  placeholder="55000"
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
                  placeholder="70000"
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
