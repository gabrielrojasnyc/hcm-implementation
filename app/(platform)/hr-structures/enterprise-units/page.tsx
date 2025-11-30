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
    legalEntities,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EnterpriseUnit | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    unitType: 'business-unit' as 'business-unit' | 'profit-center' | 'cost-center' | 'service-center',
    parentUnitId: null as string | null,
    legalEntityId: '',
    enterpriseStructureId: null as string | null,
    managerId: null as string | null,
    headcount: 0,
    budget: 0,
    currency: 'USD',
    status: 'active' as 'active' | 'inactive' | 'pending',
    effectiveDate: new Date(),
    endDate: null as Date | null,
    createdBy: 'user' as 'ai' | 'user',
  });

  const getStructureName = (structureId: string | null) => {
    if (!structureId) return '-';
    const structure = enterpriseStructures.find((s) => s.id === structureId);
    return structure?.name || '-';
  };

  const getParentName = (parentId: string | null) => {
    if (!parentId) return '-';
    const parent = enterpriseUnits.find((u) => u.id === parentId);
    return parent?.name || '-';
  };

  const columns: Column<EnterpriseUnit>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    {
      key: 'unitType',
      header: 'Type',
      width: '130px',
      render: (item) => (
        <Badge variant="outline" className="capitalize">
          {item.unitType.replace('-', ' ')}
        </Badge>
      ),
    },
    {
      key: 'enterpriseStructureId',
      header: 'Structure',
      render: (item) => getStructureName(item.enterpriseStructureId),
    },
    {
      key: 'parentUnitId',
      header: 'Parent Unit',
      render: (item) => getParentName(item.parentUnitId),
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
      unitType: 'business-unit',
      parentUnitId: null,
      legalEntityId: legalEntities[0]?.id || '',
      enterpriseStructureId: null,
      managerId: null,
      headcount: 0,
      budget: 0,
      currency: 'USD',
      status: 'active',
      effectiveDate: new Date(),
      endDate: null,
      createdBy: 'user',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: EnterpriseUnit) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      unitType: item.unitType,
      parentUnitId: item.parentUnitId,
      legalEntityId: item.legalEntityId,
      enterpriseStructureId: item.enterpriseStructureId,
      managerId: item.managerId,
      headcount: item.headcount,
      budget: item.budget,
      currency: item.currency,
      status: item.status,
      effectiveDate: item.effectiveDate,
      endDate: item.endDate,
      createdBy: item.createdBy,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateEnterpriseUnit(editingItem.id, formData);
    } else {
      addEnterpriseUnit(formData);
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
              <Label>Unit Type</Label>
              <Select
                value={formData.unitType}
                onValueChange={(v) => setFormData({ ...formData, unitType: v as typeof formData.unitType })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="business-unit">Business Unit</SelectItem>
                  <SelectItem value="profit-center">Profit Center</SelectItem>
                  <SelectItem value="cost-center">Cost Center</SelectItem>
                  <SelectItem value="service-center">Service Center</SelectItem>
                </SelectContent>
              </Select>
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
              <Label>Enterprise Structure (optional)</Label>
              <Select
                value={formData.enterpriseStructureId || '__none__'}
                onValueChange={(v) => setFormData({ ...formData, enterpriseStructureId: v === '__none__' ? null : v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select structure" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">None</SelectItem>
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
                value={formData.parentUnitId || '__none__'}
                onValueChange={(v) => setFormData({ ...formData, parentUnitId: v === '__none__' ? null : v })}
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
