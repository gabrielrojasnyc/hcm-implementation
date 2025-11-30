'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { WorkRelationshipType } from '@/stores/types';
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

export default function WorkRelationshipsPage() {
  const {
    workRelationshipTypes,
    addWorkRelationshipType,
    updateWorkRelationshipType,
    deleteWorkRelationshipTypes,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WorkRelationshipType | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    category: 'primary' as const,
    isPrimary: true,
    allowsMultiple: false,
    requiresPosition: true,
    status: 'active' as const,
  });

  const columns: Column<WorkRelationshipType>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    { key: 'description', header: 'Description' },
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
      key: 'isPrimary',
      header: 'Primary',
      width: '80px',
      render: (item) =>
        item.isPrimary ? <Badge>Yes</Badge> : <Badge variant="secondary">No</Badge>,
    },
    {
      key: 'allowsMultiple',
      header: 'Multiple',
      width: '80px',
      render: (item) =>
        item.allowsMultiple ? (
          <Badge>Yes</Badge>
        ) : (
          <Badge variant="secondary">No</Badge>
        ),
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
      category: 'primary',
      isPrimary: true,
      allowsMultiple: false,
      requiresPosition: true,
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: WorkRelationshipType) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      category: item.category,
      isPrimary: item.isPrimary,
      allowsMultiple: item.allowsMultiple,
      requiresPosition: item.requiresPosition,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateWorkRelationshipType(editingItem.id, formData);
    } else {
      addWorkRelationshipType(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Work Relationship Types"
        description="Define the types of work relationships between workers and your organization"
        data={workRelationshipTypes}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteWorkRelationshipTypes}
        searchPlaceholder="Search relationships..."
        searchKey="name"
        addButtonLabel="Add Type"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Work Relationship Type' : 'Add Work Relationship Type'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., WR-EMP"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(v) =>
                    setFormData({
                      ...formData,
                      category: v as 'primary' | 'secondary' | 'contingent',
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="primary">Primary</SelectItem>
                    <SelectItem value="secondary">Secondary</SelectItem>
                    <SelectItem value="contingent">Contingent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Employee"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of this work relationship type..."
              />
            </div>

            <div className="space-y-3">
              <Label>Configuration</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="primary"
                  checked={formData.isPrimary}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isPrimary: checked as boolean })
                  }
                />
                <label htmlFor="primary" className="text-sm font-medium">
                  Can be Primary Relationship
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="multiple"
                  checked={formData.allowsMultiple}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, allowsMultiple: checked as boolean })
                  }
                />
                <label htmlFor="multiple" className="text-sm font-medium">
                  Allow Multiple Instances
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="position"
                  checked={formData.requiresPosition}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, requiresPosition: checked as boolean })
                  }
                />
                <label htmlFor="position" className="text-sm font-medium">
                  Requires Position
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
