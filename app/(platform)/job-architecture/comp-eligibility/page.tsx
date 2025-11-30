'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { CompEligibilityGroup } from '@/stores/types';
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
import { Checkbox } from '@/components/ui/checkbox';

export default function CompEligibilityPage() {
  const {
    compEligibilityGroups,
    addCompEligibilityGroup,
    updateCompEligibilityGroup,
    deleteCompEligibilityGroups,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CompEligibilityGroup | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    eligibleForBonus: false,
    eligibleForEquity: false,
    eligibleForCommission: false,
    bonusTargetPercent: 0,
    equityTargetPercent: 0,
    status: 'active' as const,
  });

  const columns: Column<CompEligibilityGroup>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    {
      key: 'eligibleForBonus',
      header: 'Bonus',
      width: '80px',
      render: (item) =>
        item.eligibleForBonus ? (
          <Badge variant="default">Yes</Badge>
        ) : (
          <Badge variant="outline">No</Badge>
        ),
    },
    {
      key: 'eligibleForEquity',
      header: 'Equity',
      width: '80px',
      render: (item) =>
        item.eligibleForEquity ? (
          <Badge variant="default">Yes</Badge>
        ) : (
          <Badge variant="outline">No</Badge>
        ),
    },
    {
      key: 'eligibleForCommission',
      header: 'Commission',
      width: '100px',
      render: (item) =>
        item.eligibleForCommission ? (
          <Badge variant="default">Yes</Badge>
        ) : (
          <Badge variant="outline">No</Badge>
        ),
    },
    {
      key: 'bonusTargetPercent',
      header: 'Bonus %',
      width: '100px',
      render: (item) =>
        item.bonusTargetPercent ? `${item.bonusTargetPercent}%` : '-',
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
      eligibleForBonus: false,
      eligibleForEquity: false,
      eligibleForCommission: false,
      bonusTargetPercent: 0,
      equityTargetPercent: 0,
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: CompEligibilityGroup) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      eligibleForBonus: item.eligibleForBonus,
      eligibleForEquity: item.eligibleForEquity,
      eligibleForCommission: item.eligibleForCommission,
      bonusTargetPercent: item.bonusTargetPercent || 0,
      equityTargetPercent: item.equityTargetPercent || 0,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateCompEligibilityGroup(editingItem.id, formData);
    } else {
      addCompEligibilityGroup(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Comp Eligibility Groups"
        description="Define compensation eligibility rules for different employee groups"
        data={compEligibilityGroups}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteCompEligibilityGroups}
        searchPlaceholder="Search groups..."
        searchKey="name"
        addButtonLabel="Add Group"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Eligibility Group' : 'Add Eligibility Group'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., COMP-EXE"
              />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Executive Compensation"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of this eligibility group..."
              />
            </div>

            <div className="space-y-3">
              <Label>Eligibility</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="bonus"
                  checked={formData.eligibleForBonus}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, eligibleForBonus: checked as boolean })
                  }
                />
                <label
                  htmlFor="bonus"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Eligible for Bonus
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="equity"
                  checked={formData.eligibleForEquity}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, eligibleForEquity: checked as boolean })
                  }
                />
                <label
                  htmlFor="equity"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Eligible for Equity
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="commission"
                  checked={formData.eligibleForCommission}
                  onCheckedChange={(checked) =>
                    setFormData({
                      ...formData,
                      eligibleForCommission: checked as boolean,
                    })
                  }
                />
                <label
                  htmlFor="commission"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Eligible for Commission
                </label>
              </div>
            </div>

            {formData.eligibleForBonus && (
              <div className="space-y-2">
                <Label>Bonus Target %</Label>
                <Input
                  type="number"
                  min={0}
                  max={200}
                  value={formData.bonusTargetPercent}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bonusTargetPercent: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
            )}

            {formData.eligibleForEquity && (
              <div className="space-y-2">
                <Label>Equity Target %</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={formData.equityTargetPercent}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      equityTargetPercent: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
            )}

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
