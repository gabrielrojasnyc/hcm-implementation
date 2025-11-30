'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { JobTemplate } from '@/stores/types';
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

export default function JobTemplatePage() {
  const {
    jobTemplates,
    addJobTemplate,
    updateJobTemplate,
    deleteJobTemplates,
    jobFamilies,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<JobTemplate | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    familyId: '',
    level: '',
    status: 'active' as const,
    isManagement: false,
    responsibilities: [] as string[],
    qualifications: [] as string[],
  });

  const getFamilyName = (familyId: string) => {
    const family = jobFamilies.find((f) => f.id === familyId);
    return family?.name || '-';
  };

  const columns: Column<JobTemplate>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    {
      key: 'familyId',
      header: 'Job Family',
      render: (item) => getFamilyName(item.familyId),
    },
    { key: 'level', header: 'Level', width: '100px' },
    {
      key: 'isManagement',
      header: 'Management',
      width: '100px',
      render: (item) =>
        item.isManagement ? <Badge>Yes</Badge> : <Badge variant="outline">No</Badge>,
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
      familyId: '',
      level: '',
      status: 'active',
      isManagement: false,
      responsibilities: [],
      qualifications: [],
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: JobTemplate) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      familyId: item.familyId,
      level: item.level || '',
      status: item.status,
      isManagement: item.isManagement || false,
      responsibilities: item.responsibilities || [],
      qualifications: item.qualifications || [],
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateJobTemplate(editingItem.id, formData);
    } else {
      addJobTemplate(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Job Templates"
        description="Create and manage reusable job templates for your organization"
        data={jobTemplates}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteJobTemplates}
        searchPlaceholder="Search templates..."
        searchKey="name"
        addButtonLabel="Add Template"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Job Template' : 'Add Job Template'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., JT-ENG-001"
                />
              </div>
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Software Engineer Template"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of the job template..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Job Family</Label>
                <Select
                  value={formData.familyId}
                  onValueChange={(v) => setFormData({ ...formData, familyId: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select family" />
                  </SelectTrigger>
                  <SelectContent>
                    {jobFamilies.map((family) => (
                      <SelectItem key={family.id} value={family.id}>
                        {family.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Level</Label>
                <Select
                  value={formData.level}
                  onValueChange={(v) => setFormData({ ...formData, level: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Entry Level">Entry Level</SelectItem>
                    <SelectItem value="Junior">Junior</SelectItem>
                    <SelectItem value="Mid-Level">Mid-Level</SelectItem>
                    <SelectItem value="Senior">Senior</SelectItem>
                    <SelectItem value="Staff">Staff</SelectItem>
                    <SelectItem value="Principal">Principal</SelectItem>
                    <SelectItem value="Director">Director</SelectItem>
                    <SelectItem value="VP">VP</SelectItem>
                    <SelectItem value="C-Suite">C-Suite</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label>Management Position</Label>
              <Switch
                checked={formData.isManagement}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isManagement: checked })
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
