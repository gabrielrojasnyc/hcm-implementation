'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { LegalEntity } from '@/stores/types';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

export default function LegalEntityPage() {
  const { legalEntities, addLegalEntity, updateLegalEntity, deleteLegalEntities } =
    useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<LegalEntity | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    country: '',
    currency: '',
    taxId: '',
    parentEntityId: null as string | null,
    status: 'active' as 'active' | 'inactive' | 'pending',
    effectiveDate: new Date(),
    endDate: null as Date | null,
    createdBy: 'user' as 'ai' | 'user',
  });

  const columns: Column<LegalEntity>[] = [
    { key: 'code', header: 'Code', width: '100px' },
    { key: 'name', header: 'Name' },
    { key: 'country', header: 'Country', width: '120px' },
    { key: 'currency', header: 'Currency', width: '100px' },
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
    { key: 'taxId', header: 'Tax ID', width: '150px' },
  ];

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      code: '',
      description: '',
      country: '',
      currency: '',
      taxId: '',
      parentEntityId: null,
      status: 'active',
      effectiveDate: new Date(),
      endDate: null,
      createdBy: 'user',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: LegalEntity) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      country: item.country,
      currency: item.currency,
      taxId: item.taxId || '',
      parentEntityId: item.parentEntityId,
      status: item.status,
      effectiveDate: item.effectiveDate,
      endDate: item.endDate,
      createdBy: item.createdBy,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateLegalEntity(editingItem.id, formData);
    } else {
      addLegalEntity(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Legal Entities"
        description="Manage your organization's legal entities and corporate structure"
        data={legalEntities}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteLegalEntities}
        searchPlaceholder="Search legal entities..."
        searchKey="name"
        addButtonLabel="Add Legal Entity"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Legal Entity' : 'Add Legal Entity'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., US-001"
              />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., TechCorp Inc."
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Description of the legal entity..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Country</Label>
                <Select
                  value={formData.country}
                  onValueChange={(v) => setFormData({ ...formData, country: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="United States">United States</SelectItem>
                    <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                    <SelectItem value="Germany">Germany</SelectItem>
                    <SelectItem value="Canada">Canada</SelectItem>
                    <SelectItem value="Australia">Australia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Currency</Label>
                <Select
                  value={formData.currency}
                  onValueChange={(v) => setFormData({ ...formData, currency: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="CAD">CAD</SelectItem>
                    <SelectItem value="AUD">AUD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Tax ID</Label>
              <Input
                value={formData.taxId}
                onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                placeholder="e.g., 12-3456789"
              />
            </div>
            <div className="space-y-2">
              <Label>Parent Entity (optional)</Label>
              <Select
                value={formData.parentEntityId || '__none__'}
                onValueChange={(v) => setFormData({ ...formData, parentEntityId: v === '__none__' ? null : v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select parent entity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">None (Top Level)</SelectItem>
                  {legalEntities
                    .filter((e) => e.id !== editingItem?.id)
                    .map((entity) => (
                      <SelectItem key={entity.id} value={entity.id}>
                        {entity.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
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
