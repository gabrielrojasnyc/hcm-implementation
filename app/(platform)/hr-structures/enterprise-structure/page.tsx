'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { EnterpriseStructure } from '@/stores/types';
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

export default function EnterpriseStructurePage() {
  const {
    enterpriseStructures,
    addEnterpriseStructure,
    updateEnterpriseStructure,
    deleteEnterpriseStructures,
    legalEntities,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EnterpriseStructure | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    structureType: 'division' as 'division' | 'department' | 'team' | 'group',
    parentStructureId: null as string | null,
    legalEntityId: '',
    managerId: null as string | null,
    level: 1,
    sortOrder: 0,
    status: 'active' as 'active' | 'inactive' | 'pending',
    effectiveDate: new Date(),
    endDate: null as Date | null,
    createdBy: 'user' as 'ai' | 'user',
  });

  const columns: Column<EnterpriseStructure>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    { key: 'description', header: 'Description' },
    {
      key: 'structureType',
      header: 'Type',
      width: '120px',
      render: (item) => (
        <Badge variant="outline" className="capitalize">
          {item.structureType}
        </Badge>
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
      structureType: 'division',
      parentStructureId: null,
      legalEntityId: legalEntities[0]?.id || '',
      managerId: null,
      level: 1,
      sortOrder: 0,
      status: 'active',
      effectiveDate: new Date(),
      endDate: null,
      createdBy: 'user',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: EnterpriseStructure) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      structureType: item.structureType,
      parentStructureId: item.parentStructureId,
      legalEntityId: item.legalEntityId,
      managerId: item.managerId,
      level: item.level,
      sortOrder: item.sortOrder,
      status: item.status,
      effectiveDate: item.effectiveDate,
      endDate: item.endDate,
      createdBy: item.createdBy,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateEnterpriseStructure(editingItem.id, formData);
    } else {
      addEnterpriseStructure(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Enterprise Structures"
        description="Define organizational structures for reporting and management purposes"
        data={enterpriseStructures}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteEnterpriseStructures}
        searchPlaceholder="Search structures..."
        searchKey="name"
        addButtonLabel="Add Structure"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Enterprise Structure' : 'Add Enterprise Structure'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., ENT-DIV-001"
              />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Operations Division"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of the enterprise structure..."
              />
            </div>
            <div className="space-y-2">
              <Label>Structure Type</Label>
              <Select
                value={formData.structureType}
                onValueChange={(v) =>
                  setFormData({
                    ...formData,
                    structureType: v as 'division' | 'department' | 'team' | 'group',
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="division">Division</SelectItem>
                  <SelectItem value="department">Department</SelectItem>
                  <SelectItem value="team">Team</SelectItem>
                  <SelectItem value="group">Group</SelectItem>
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
