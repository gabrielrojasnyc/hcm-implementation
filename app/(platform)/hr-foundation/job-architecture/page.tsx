'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useImplementationStore } from '@/stores';
import { JobFamilyTree } from '@/components/hr-foundation/job-architecture/job-family-tree';
import { JobCard } from '@/components/hr-foundation/job-architecture/job-card';
import { JobGenerator } from '@/components/hr-foundation/job-architecture/job-generator';
import {
  Compass,
  Grid3X3,
  List,
  Filter,
  Download,
  Upload,
  Briefcase,
} from 'lucide-react';

export default function JobArchitecturePage() {
  const [selectedFamilyId, setSelectedFamilyId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [rightPanelTab, setRightPanelTab] = useState<'generator' | 'details'>('generator');

  const {
    jobProfiles,
    jobFamilies,
    selectedJobId,
    setSelectedJob,
    deleteJobProfile,
  } = useImplementationStore();

  // Filter jobs by selected family
  const filteredJobs = selectedFamilyId
    ? jobProfiles.filter((job) => job.familyId === selectedFamilyId)
    : jobProfiles;

  const selectedFamily = selectedFamilyId
    ? jobFamilies.find((f) => f.id === selectedFamilyId)
    : null;

  return (
    <div className="h-[calc(100vh-8rem)]">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Job Architecture</h1>
            <p className="text-muted-foreground mt-1">
              Define and manage your organization&apos;s job structure
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-4">
          <Badge variant="secondary" className="px-3 py-1">
            {jobFamilies.length} Families
          </Badge>
          <Badge variant="secondary" className="px-3 py-1">
            {jobProfiles.length} Jobs
          </Badge>
          <Badge variant="secondary" className="px-3 py-1 bg-primary/10 text-primary border-primary/20">
            <Compass className="h-3 w-3 mr-1" />
            {jobProfiles.filter((j) => j.createdBy === 'ai').length} AI Generated
          </Badge>
        </div>
      </div>

      {/* Three Panel Layout */}
      <div className="grid grid-cols-[280px_1fr_400px] gap-0 h-[calc(100%-120px)] border border-border rounded-lg overflow-hidden bg-card">
        {/* Left Panel - Job Family Tree */}
        <JobFamilyTree
          selectedFamilyId={selectedFamilyId}
          onSelectFamily={setSelectedFamilyId}
        />

        {/* Center Panel - Job Grid */}
        <div className="flex flex-col border-r border-border">
          {/* Toolbar */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm">
                {selectedFamily ? selectedFamily.name : 'All Jobs'}
              </h3>
              <Badge variant="outline" className="text-xs">
                {filteredJobs.length}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Filter className="h-4 w-4" />
              </Button>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-none"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-none"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Job Cards */}
          <ScrollArea className="flex-1">
            <div className="p-4">
              {filteredJobs.length > 0 ? (
                <motion.div
                  layout
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-2 gap-4'
                      : 'space-y-3'
                  }
                >
                  <AnimatePresence mode="popLayout">
                    {filteredJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        isSelected={selectedJobId === job.id}
                        onClick={() => {
                          setSelectedJob(job.id);
                          setRightPanelTab('details');
                        }}
                        onDelete={() => deleteJobProfile(job.id)}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[400px] text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                    <Briefcase className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h4 className="font-semibold mb-2">No jobs yet</h4>
                  <p className="text-sm text-muted-foreground mb-4 max-w-[300px]">
                    {selectedFamily
                      ? `No jobs in ${selectedFamily.name}. Generate some with AI or create manually.`
                      : 'Start by generating jobs with AI or creating a job family.'}
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setRightPanelTab('generator')}
                  >
                    <Compass className="h-4 w-4 mr-2" />
                    Generate with AI
                  </Button>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel - Generator / Details */}
        <div className="bg-background">
          <Tabs value={rightPanelTab} onValueChange={(v) => setRightPanelTab(v as typeof rightPanelTab)}>
            <div className="border-b border-border">
              <TabsList className="w-full justify-start h-14 rounded-none bg-transparent p-0">
                <TabsTrigger
                  value="generator"
                  className="h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Compass className="h-4 w-4 mr-2" />
                  AI Generator
                </TabsTrigger>
                <TabsTrigger
                  value="details"
                  className="h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  disabled={!selectedJobId}
                >
                  <Briefcase className="h-4 w-4 mr-2" />
                  Details
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="generator" className="m-0 h-[calc(100%-56px)]">
              <JobGenerator
                onJobsGenerated={() => {
                  // Could trigger any additional actions
                }}
              />
            </TabsContent>

            <TabsContent value="details" className="m-0 p-6">
              {selectedJobId ? (
                <JobDetailPanel jobId={selectedJobId} />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground">
                    Select a job to view details
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

// Job Detail Panel Component
function JobDetailPanel({ jobId }: { jobId: string }) {
  const { jobProfiles, jobFamilies, updateJobProfile } = useImplementationStore();
  const job = jobProfiles.find((j) => j.id === jobId);

  if (!job) {
    return (
      <div className="text-center text-muted-foreground">Job not found</div>
    );
  }

  const family = jobFamilies.find((f) => f.id === job.familyId);

  const formatSalary = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: job.compensationRange.currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <ScrollArea className="h-[calc(100vh-16rem)]">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            {job.createdBy === 'ai' && (
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <Compass className="h-3 w-3 mr-1" />
                AI Generated
              </Badge>
            )}
            <Badge
              variant="outline"
              className={
                job.status === 'approved'
                  ? 'bg-green-500/10 text-green-500'
                  : job.status === 'review'
                    ? 'bg-blue-500/10 text-blue-500'
                    : 'bg-yellow-500/10 text-yellow-500'
              }
            >
              {job.status}
            </Badge>
          </div>
          <h2 className="text-xl font-bold">{job.title}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {job.code} · {family?.name || 'Unknown Family'}
          </p>
        </div>

        {/* Basic Info */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Basic Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Level</p>
              <p className="font-medium">{job.level.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground">FLSA Status</p>
              <p className="font-medium capitalize">{job.flsaStatus}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Pay Grade</p>
              <p className="font-medium">{job.compensationRange.payGrade}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Salary Range</p>
              <p className="font-medium">
                {formatSalary(job.compensationRange.minSalary)} -{' '}
                {formatSalary(job.compensationRange.maxSalary)}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Description</h3>
          <p className="text-sm text-muted-foreground">{job.description}</p>
        </div>

        {/* Responsibilities */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Responsibilities</h3>
          <ul className="space-y-2">
            {job.responsibilities.map((resp, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-muted-foreground mt-1">•</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Qualifications */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Qualifications</h3>
          <ul className="space-y-2">
            {job.qualifications.map((qual, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-muted-foreground mt-1">•</span>
                <span>{qual}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Competencies */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Competencies</h3>
          <div className="space-y-2">
            {job.competencies.map((comp) => (
              <div
                key={comp.id}
                className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
              >
                <span className="text-sm">{comp.name}</span>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs capitalize">
                    {comp.proficiencyLevel}
                  </Badge>
                  {comp.isRequired && (
                    <Badge variant="secondary" className="text-xs">
                      Required
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4 border-t border-border">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => updateJobProfile(job.id, { status: 'review' })}
            disabled={job.status === 'review'}
          >
            Submit for Review
          </Button>
          <Button
            className="flex-1"
            onClick={() => updateJobProfile(job.id, { status: 'approved' })}
            disabled={job.status === 'approved'}
          >
            Approve
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}
