'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { JobMappingTemplate } from '@/stores/types';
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

export default function JobMappingPage() {
  const {
    jobMappingTemplates,
    addJobMappingTemplate,
    updateJobMappingTemplate,
    deleteJobMappingTemplates,
    jobTemplates,
    jobProfiles,
  } = useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<JobMappingTemplate | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    sourceJobId: '',
    targetJobId: '',
    mappingType: 'promotion' as const,
    status: 'active' as const,
  });

  const getJobName = (jobId: string) => {
    const job = jobProfiles.find((j) => j.id === jobId);
    return job?.title || '-';
  };

  const columns: Column<JobMappingTemplate>[] = [
    { key: 'code', header: 'Code', width: '120px' },
    { key: 'name', header: 'Name' },
    {
      key: 'sourceJobId',
      header: 'Source Job',
      render: (item) => getJobName(item.sourceJobId),
    },
    {
      key: 'targetJobId',
      header: 'Target Job',
      render: (item) => getJobName(item.targetJobId),
    },
    {
      key: 'mappingType',
      header: 'Type',
      width: '120px',
      render: (item) => (
        <Badge variant="outline" className="capitalize">
          {item.mappingType}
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
      sourceJobId: '',
      targetJobId: '',
      mappingType: 'promotion',
      status: 'active',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: JobMappingTemplate) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      description: item.description || '',
      sourceJobId: item.sourceJobId,
      targetJobId: item.targetJobId,
      mappingType: item.mappingType,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateJobMappingTemplate(editingItem.id, formData);
    } else {
      addJobMappingTemplate(formData);
    }
    setDialogOpen(false);
  };

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Job Mapping Templates"
        description="Define career paths and job transitions within your organization"
        data={jobMappingTemplates}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteJobMappingTemplates}
        searchPlaceholder="Search mappings..."
        searchKey="name"
        addButtonLabel="Add Mapping"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Job Mapping' : 'Add Job Mapping'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., MAP-ENG-001"
              />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Engineer to Senior Engineer"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description of this mapping..."
              />
            </div>
            <div className="space-y-2">
              <Label>Source Job</Label>
              <Select
                value={formData.sourceJobId}
                onValueChange={(v) => setFormData({ ...formData, sourceJobId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select source job" />
                </SelectTrigger>
                <SelectContent>
                  {jobProfiles.map((job) => (
                    <SelectItem key={job.id} value={job.id}>
                      {job.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Target Job</Label>
              <Select
                value={formData.targetJobId}
                onValueChange={(v) => setFormData({ ...formData, targetJobId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select target job" />
                </SelectTrigger>
                <SelectContent>
                  {jobProfiles.map((job) => (
                    <SelectItem key={job.id} value={job.id}>
                      {job.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Mapping Type</Label>
              <Select
                value={formData.mappingType}
                onValueChange={(v) =>
                  setFormData({
                    ...formData,
                    mappingType: v as 'promotion' | 'lateral' | 'demotion',
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="promotion">Promotion</SelectItem>
                  <SelectItem value="lateral">Lateral Move</SelectItem>
                  <SelectItem value="demotion">Demotion</SelectItem>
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
