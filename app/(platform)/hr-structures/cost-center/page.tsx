'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { CostCenter } from '@/stores/types';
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

export default function CostCenterPage() {
  const {
    costCenters,
    addCostCenter,
    updateCostCenter,
    deleteCostCenters,
    legalEntities,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CostCenter | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    status: 'active' as 'active' | 'inactive' | 'pending',
    legalEntityId: '',
    managerId: null as string | null,
    budgetAmount: 0,
    currency: 'USD',
    department: '',
    effectiveDate: new Date(),
    endDate: null as Date | null,
    createdBy: 'user' as 'ai' | 'user',
  });

  const columns: Column<CostCenter>[] = [
    { key: 'code', header: 'Code', width: '100px' },
    { key: 'name', header: 'Name' },
    { key: 'description', header: 'Description' },
    {
      key: 'budgetAmount',
      header: 'Budget',
      width: '120px',
      render: (item) =>
        item.budgetAmount ? `$${item.budgetAmount.toLocaleString()}` : '-',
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
      status: 'active',
      legalEntityId: '',
      managerId: null,
      budgetAmount: 0,
      currency: 'USD',
      department: '',
      effectiveDate: new Date(),
      endDate: null,
      createdBy: 'user',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: CostCenter) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      status: item.status,
      legalEntityId: item.legalEntityId || '',
      managerId: item.managerId,
      budgetAmount: item.budgetAmount || 0,
      currency: item.currency || 'USD',
      department: item.department || '',
      effectiveDate: item.effectiveDate,
      endDate: item.endDate,
      createdBy: item.createdBy,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateCostCenter(editingItem.id, formData);
    } else {
      addCostCenter(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Cost Centers"
        description="Manage cost centers for financial tracking and budget allocation"
        data={costCenters}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteCostCenters}
        searchPlaceholder="Search cost centers..."
        searchKey="name"
        addButtonLabel="Add Cost Center"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Cost Center' : 'Add Cost Center'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., CC-ENG-001"
              />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Engineering"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of the cost center..."
              />
            </div>
            <div className="space-y-2">
              <Label>Legal Entity</Label>
              <Select
                value={formData.legalEntityId}
                onValueChange={(v) => setFormData({ ...formData, legalEntityId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select legal entity" />
                </SelectTrigger>
                <SelectContent>
                  {legalEntities.map((entity) => (
                    <SelectItem key={entity.id} value={entity.id}>
                      {entity.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Annual Budget</Label>
              <Input
                type="number"
                value={formData.budgetAmount}
                onChange={(e) =>
                  setFormData({ ...formData, budgetAmount: parseInt(e.target.value) || 0 })
                }
                placeholder="e.g., 1000000"
              />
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
