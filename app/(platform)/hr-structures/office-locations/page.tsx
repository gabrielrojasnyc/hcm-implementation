'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { OfficeLocation } from '@/stores/types';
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

export default function OfficeLocationsPage() {
  const {
    officeLocations,
    addOfficeLocation,
    updateOfficeLocation,
    deleteOfficeLocations,
    legalEntities,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<OfficeLocation | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    addressLine1: '',
    addressLine2: null as string | null,
    city: '',
    stateProvince: '',
    country: '',
    postalCode: '',
    timezone: '',
    locationType: 'branch' as 'headquarters' | 'branch' | 'remote-hub' | 'warehouse',
    capacity: 0,
    legalEntityId: '',
    isPrimary: false,
    status: 'active' as 'active' | 'inactive' | 'pending',
    createdBy: 'user' as 'ai' | 'user',
  });

  const columns: Column<OfficeLocation>[] = [
    { key: 'code', header: 'Code', width: '100px' },
    { key: 'name', header: 'Name' },
    { key: 'city', header: 'City', width: '120px' },
    { key: 'country', header: 'Country', width: '120px' },
    {
      key: 'isPrimary',
      header: 'Primary',
      width: '80px',
      render: (item) =>
        item.isPrimary ? (
          <Badge variant="default">HQ</Badge>
        ) : null,
    },
    {
      key: 'capacity',
      header: 'Capacity',
      width: '100px',
      render: (item) => (item.capacity ? item.capacity.toLocaleString() : '-'),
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
      addressLine1: '',
      addressLine2: null,
      city: '',
      stateProvince: '',
      country: '',
      postalCode: '',
      timezone: '',
      locationType: 'branch',
      capacity: 0,
      legalEntityId: legalEntities[0]?.id || '',
      isPrimary: false,
      status: 'active',
      createdBy: 'user',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: OfficeLocation) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      addressLine1: item.addressLine1 || '',
      addressLine2: item.addressLine2,
      city: item.city,
      stateProvince: item.stateProvince || '',
      country: item.country,
      postalCode: item.postalCode || '',
      timezone: item.timezone || '',
      locationType: item.locationType,
      capacity: item.capacity || 0,
      legalEntityId: item.legalEntityId || '',
      isPrimary: item.isPrimary || false,
      status: item.status,
      createdBy: item.createdBy,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateOfficeLocation(editingItem.id, formData);
    } else {
      addOfficeLocation(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Office Locations"
        description="Manage physical office locations and facilities"
        data={officeLocations}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteOfficeLocations}
        searchPlaceholder="Search locations..."
        searchKey="name"
        addButtonLabel="Add Location"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Office Location' : 'Add Office Location'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., LOC-SF-001"
                />
              </div>
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., San Francisco HQ"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Address Line 1</Label>
              <Input
                value={formData.addressLine1}
                onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                placeholder="e.g., 123 Market Street"
              />
            </div>
            <div className="space-y-2">
              <Label>Address Line 2 (optional)</Label>
              <Input
                value={formData.addressLine2 || ''}
                onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value || null })}
                placeholder="e.g., Suite 100"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>City</Label>
                <Input
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g., San Francisco"
                />
              </div>
              <div className="space-y-2">
                <Label>State/Province</Label>
                <Input
                  value={formData.stateProvince}
                  onChange={(e) => setFormData({ ...formData, stateProvince: e.target.value })}
                  placeholder="e.g., CA"
                />
              </div>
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
                <Label>Postal Code</Label>
                <Input
                  value={formData.postalCode}
                  onChange={(e) =>
                    setFormData({ ...formData, postalCode: e.target.value })
                  }
                  placeholder="e.g., 94105"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select
                  value={formData.timezone}
                  onValueChange={(v) => setFormData({ ...formData, timezone: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select timezone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time</SelectItem>
                    <SelectItem value="America/Chicago">Central Time</SelectItem>
                    <SelectItem value="America/New_York">Eastern Time</SelectItem>
                    <SelectItem value="Europe/London">GMT/London</SelectItem>
                    <SelectItem value="Europe/Berlin">CET/Berlin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Location Type</Label>
                <Select
                  value={formData.locationType}
                  onValueChange={(v) => setFormData({ ...formData, locationType: v as typeof formData.locationType })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="headquarters">Headquarters</SelectItem>
                    <SelectItem value="branch">Branch</SelectItem>
                    <SelectItem value="remote-hub">Remote Hub</SelectItem>
                    <SelectItem value="warehouse">Warehouse</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Capacity</Label>
                <Input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })
                  }
                  placeholder="e.g., 500"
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
            </div>
            <div className="flex items-center justify-between">
              <Label>Primary Location (HQ)</Label>
              <Switch
                checked={formData.isPrimary}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isPrimary: checked })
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
