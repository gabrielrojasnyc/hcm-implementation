'use client';

import { useState } from 'react';
import { useImplementationStore } from '@/stores';
import { ConfigurationTable, Column } from '@/components/shared/configuration-table';
import { Badge } from '@/components/ui/badge';
import { JobFamily } from '@/stores/types';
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

export default function JobFamilyPage() {
  const { jobFamilies, addJobFamily, updateJobFamily, deleteJobFamily, jobProfiles } =
    useImplementationStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<JobFamily | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    color: '#6366f1',
  });

  const getJobCount = (familyId: string) => {
    return jobProfiles.filter((p) => p.familyId === familyId).length;
  };

  const columns: Column<JobFamily>[] = [
    { key: 'code', header: 'Code', width: '100px' },
    { key: 'name', header: 'Name' },
    { key: 'description', header: 'Description' },
    {
      key: 'color',
      header: 'Color',
      width: '80px',
      render: (item) => (
        <div
          className="w-6 h-6 rounded-full border"
          style={{ backgroundColor: item.color }}
        />
      ),
    },
    {
      key: 'id',
      header: 'Jobs',
      width: '80px',
      render: (item) => <Badge variant="outline">{getJobCount(item.id)}</Badge>,
    },
  ];

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      code: '',
      description: '',
      color: '#6366f1',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: JobFamily) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: item.code || '',
      description: item.description || '',
      color: item.color,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateJobFamily(editingItem.id, formData);
    } else {
      addJobFamily(formData);
    }
    setDialogOpen(false);
  };

  const handleDelete = (ids: string[]) => {
    ids.forEach((id) => deleteJobFamily(id));
  };

  const colorOptions = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Yellow', value: '#eab308' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Teal', value: '#14b8a6' },
    { name: 'Cyan', value: '#06b6d4' },
  ];

  return (
    <div className="p-6">
      <ConfigurationTable
        title="Job Families"
        description="Organize jobs into logical families for better structure and reporting"
        data={jobFamilies}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search families..."
        searchKey="name"
        addButtonLabel="Add Family"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Job Family' : 'Add Job Family'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., ENG"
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
                placeholder="Description of the job family..."
              />
            </div>
            <div className="space-y-2">
              <Label>Color</Label>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      formData.color === color.value
                        ? 'border-foreground scale-110'
                        : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => setFormData({ ...formData, color: color.value })}
                    title={color.name}
                  />
                ))}
              </div>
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
