'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { AssociateClassification } from '@/stores/types';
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
import { Checkbox } from '@/components/ui/checkbox';

export default function AssociateClassificationsPage() {
  const {
    associateClassifications,
    addAssociateClassification,
    updateAssociateClassification,
    deleteAssociateClassifications,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AssociateClassification | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    category: 'employee' as const,
    isFullTime: true,
    isBenefitsEligible: true,
    isPTOEligible: true,
    standardHoursPerWeek: 40,
    status: 'active' as const,
  });

  const columns: Column<AssociateClassification>[] = [
    { key: 'code', header: 'Code', width: '100px' },
    { key: 'name', header: 'Name' },
    {
      key: 'category',
      header: 'Category',
      width: '120px',
      render: (item) => (
        <Badge variant="outline" className="capitalize">
          {item.category}
        </Badge>
      ),
    },
    {
      key: 'isFullTime',
      header: 'Full Time',
      width: '100px',
      render: (item) =>
        item.isFullTime ? <Badge>Yes</Badge> : <Badge variant="secondary">No</Badge>,
    },
    {
      key: 'isBenefitsEligible',
      header: 'Benefits',
      width: '100px',
      render: (item) =>
        item.isBenefitsEligible ? (
          <Badge>Eligible</Badge>
        ) : (
          <Badge variant="secondary">No</Badge>
        ),
    },
    {
      key: 'standardHoursPerWeek',
      header: 'Hours/Week',
      width: '100px',
      render: (item) => `${item.standardHoursPerWeek}h`,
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
      category: 'employee',
      isFullTime: true,
      isBenefitsEligible: true,
      isPTOEligible: true,
      standardHoursPerWeek: 40,
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: AssociateClassification) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      category: item.category,
      isFullTime: item.isFullTime,
      isBenefitsEligible: item.isBenefitsEligible,
      isPTOEligible: item.isPTOEligible,
      standardHoursPerWeek: item.standardHoursPerWeek,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateAssociateClassification(editingItem.id, formData);
    } else {
      addAssociateClassification(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Associate Classifications"
        description="Define worker classifications and their associated benefits eligibility"
        data={associateClassifications}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteAssociateClassifications}
        searchPlaceholder="Search classifications..."
        searchKey="name"
        addButtonLabel="Add Classification"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Classification' : 'Add Classification'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., FT-EMP"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(v) =>
                    setFormData({
                      ...formData,
                      category: v as 'employee' | 'contractor' | 'intern' | 'temp',
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="contractor">Contractor</SelectItem>
                    <SelectItem value="intern">Intern</SelectItem>
                    <SelectItem value="temp">Temporary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Full-Time Employee"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of this classification..."
              />
            </div>
            <div className="space-y-2">
              <Label>Standard Hours per Week</Label>
              <Input
                type="number"
                min={0}
                max={168}
                value={formData.standardHoursPerWeek}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    standardHoursPerWeek: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>

            <div className="space-y-3">
              <Label>Eligibility</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="fulltime"
                  checked={formData.isFullTime}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isFullTime: checked as boolean })
                  }
                />
                <label htmlFor="fulltime" className="text-sm font-medium">
                  Full-Time Classification
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="benefits"
                  checked={formData.isBenefitsEligible}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isBenefitsEligible: checked as boolean })
                  }
                />
                <label htmlFor="benefits" className="text-sm font-medium">
                  Benefits Eligible
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="pto"
                  checked={formData.isPTOEligible}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isPTOEligible: checked as boolean })
                  }
                />
                <label htmlFor="pto" className="text-sm font-medium">
                  PTO Eligible
                </label>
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
