'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { EnterpriseUnit } from '@/stores/types';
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

export default function EnterpriseUnitsPage() {
  const {
    enterpriseUnits,
    addEnterpriseUnit,
    updateEnterpriseUnit,
    deleteEnterpriseUnits,
    enterpriseStructures,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EnterpriseUnit | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    structureId: '',
    parentId: '',
    level: 1,
    status: 'active' as const,
  });

  const getStructureName = (structureId: string) => {
    const structure = enterpriseStructures.find((s) => s.id === structureId);
    return structure?.name || '-';
  };

  const getParentName = (parentId: string | undefined) => {
    if (!parentId) return '-';
    const parent = enterpriseUnits.find((u) => u.id === parentId);
    return parent?.name || '-';
  };

  const columns: Column<EnterpriseUnit>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    {
      key: 'structureId',
      header: 'Structure',
      render: (item) => getStructureName(item.structureId),
    },
    {
      key: 'parentId',
      header: 'Parent Unit',
      render: (item) => getParentName(item.parentId),
    },
    {
      key: 'level',
      header: 'Level',
      width: '80px',
      render: (item) => <Badge variant="outline">L{item.level}</Badge>,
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
      structureId: '',
      parentId: '',
      level: 1,
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: EnterpriseUnit) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      structureId: item.structureId,
      parentId: item.parentId || '',
      level: item.level,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    const data = {
      ...formData,
      parentId: formData.parentId || undefined,
    };
    if (editingItem) {
      updateEnterpriseUnit(editingItem.id, data);
    } else {
      addEnterpriseUnit(data);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Enterprise Units"
        description="Manage organizational units within your enterprise structures"
        data={enterpriseUnits}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteEnterpriseUnits}
        searchPlaceholder="Search units..."
        searchKey="name"
        addButtonLabel="Add Unit"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Enterprise Unit' : 'Add Enterprise Unit'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., UNIT-001"
              />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., North America Region"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of the enterprise unit..."
              />
            </div>
            <div className="space-y-2">
              <Label>Enterprise Structure</Label>
              <Select
                value={formData.structureId}
                onValueChange={(v) => setFormData({ ...formData, structureId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select structure" />
                </SelectTrigger>
                <SelectContent>
                  {enterpriseStructures.map((structure) => (
                    <SelectItem key={structure.id} value={structure.id}>
                      {structure.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Parent Unit (optional)</Label>
              <Select
                value={formData.parentId || '__none__'}
                onValueChange={(v) => setFormData({ ...formData, parentId: v === '__none__' ? '' : v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select parent unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">None (Top Level)</SelectItem>
                  {enterpriseUnits
                    .filter((u) => u.id !== editingItem?.id)
                    .map((unit) => (
                      <SelectItem key={unit.id} value={unit.id}>
                        {unit.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Level</Label>
              <Input
                type="number"
                min={1}
                max={10}
                value={formData.level}
                onChange={(e) =>
                  setFormData({ ...formData, level: parseInt(e.target.value) || 1 })
                }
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
