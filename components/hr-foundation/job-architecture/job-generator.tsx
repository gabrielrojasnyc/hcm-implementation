'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useImplementationStore, JobProfile } from '@/stores';
import { generateJobProfiles } from '@/lib/mock-ai';
import { cn } from '@/lib/utils';
import {
  Compass,
  Loader2,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Briefcase,
  DollarSign,
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface JobGeneratorProps {
  onJobsGenerated?: () => void;
}

export function JobGenerator({ onJobsGenerated }: JobGeneratorProps) {
  const [familyName, setFamilyName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [count, setCount] = useState([5]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedJobs, setGeneratedJobs] = useState<JobProfile[]>([]);
  const [expandedJobs, setExpandedJobs] = useState<Set<string>>(new Set());

  const { addJobFamily, bulkAddJobProfiles, jobFamilies } = useImplementationStore();

  const handleGenerate = useCallback(async () => {
    if (!familyName.trim()) return;

    setIsGenerating(true);
    setProgress(0);
    setGeneratedJobs([]);

    try {
      // Create the job family first
      const familyId = addJobFamily({
        name: familyName.trim(),
        code: familyName.substring(0, 3).toUpperCase(),
        description: prompt || `${familyName} job family`,
        parentId: null,
        color: `bg-${['blue', 'green', 'purple', 'orange', 'pink', 'cyan'][jobFamilies.length % 6]}-500`,
      });

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      // Generate jobs
      const jobs = await generateJobProfiles(
        familyId,
        familyName,
        prompt,
        count[0]
      );

      clearInterval(progressInterval);
      setProgress(100);
      setGeneratedJobs(jobs);
    } finally {
      setIsGenerating(false);
    }
  }, [familyName, prompt, count, addJobFamily, jobFamilies.length]);

  const handleAcceptJob = useCallback((job: JobProfile) => {
    bulkAddJobProfiles([job]);
    setGeneratedJobs((prev) => prev.filter((j) => j.id !== job.id));
  }, [bulkAddJobProfiles]);

  const handleRejectJob = useCallback((jobId: string) => {
    setGeneratedJobs((prev) => prev.filter((j) => j.id !== jobId));
  }, []);

  const handleAcceptAll = useCallback(() => {
    bulkAddJobProfiles(generatedJobs);
    setGeneratedJobs([]);
    onJobsGenerated?.();
  }, [generatedJobs, bulkAddJobProfiles, onJobsGenerated]);

  const toggleJobExpand = (jobId: string) => {
    const newExpanded = new Set(expandedJobs);
    if (newExpanded.has(jobId)) {
      newExpanded.delete(jobId);
    } else {
      newExpanded.add(jobId);
    }
    setExpandedJobs(newExpanded);
  };

  const formatSalary = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Compass className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">AI Job Generator</h3>
            <p className="text-sm text-muted-foreground">
              Generate job profiles with AI assistance
            </p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Generator Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Job Family Name</label>
              <Input
                placeholder="e.g., Engineering, Sales, Marketing"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                disabled={isGenerating}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Description <span className="text-muted-foreground">(optional)</span>
              </label>
              <Textarea
                placeholder="Describe the types of roles you need. E.g., 'Software engineering roles from junior to principal level with focus on backend development'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[100px] resize-none"
                disabled={isGenerating}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Number of Jobs</label>
                <span className="text-sm text-muted-foreground">{count[0]}</span>
              </div>
              <Slider
                value={count}
                onValueChange={setCount}
                min={1}
                max={10}
                step={1}
                disabled={isGenerating}
              />
              <p className="text-xs text-muted-foreground">
                Generate between 1-10 job profiles
              </p>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!familyName.trim() || isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Compass className="mr-2 h-4 w-4" />
                  Generate {count[0]} Job{count[0] > 1 ? 's' : ''}
                </>
              )}
            </Button>
          </div>

          {/* Progress */}
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Generating job profiles...</span>
                <span className="text-primary">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </motion.div>
          )}

          {/* Generated Jobs Preview */}
          <AnimatePresence mode="wait">
            {generatedJobs.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">
                    Generated Jobs ({generatedJobs.length})
                  </h4>
                  <Button size="sm" onClick={handleAcceptAll}>
                    <Check className="mr-2 h-4 w-4" />
                    Accept All
                  </Button>
                </div>

                <div className="space-y-3">
                  {generatedJobs.map((job, index) => {
                    const isExpanded = expandedJobs.has(job.id);

                    return (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="overflow-hidden">
                          <Collapsible
                            open={isExpanded}
                            onOpenChange={() => toggleJobExpand(job.id)}
                          >
                            <CardHeader className="py-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                                    <Briefcase className="h-4 w-4 text-primary" />
                                  </div>
                                  <div>
                                    <CardTitle className="text-sm">{job.title}</CardTitle>
                                    <p className="text-xs text-muted-foreground">
                                      {job.code} · {job.level.name}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-green-500 hover:text-green-600 hover:bg-green-500/10"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAcceptJob(job);
                                    }}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRejectJob(job.id);
                                    }}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                  <CollapsibleTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      {isExpanded ? (
                                        <ChevronUp className="h-4 w-4" />
                                      ) : (
                                        <ChevronDown className="h-4 w-4" />
                                      )}
                                    </Button>
                                  </CollapsibleTrigger>
                                </div>
                              </div>
                            </CardHeader>
                            <CollapsibleContent>
                              <CardContent className="pt-0 space-y-4">
                                <div>
                                  <p className="text-xs font-medium text-muted-foreground mb-1">
                                    Description
                                  </p>
                                  <p className="text-sm">{job.description}</p>
                                </div>

                                <div className="flex items-center gap-4">
                                  <div className="flex items-center gap-2">
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      {formatSalary(
                                        job.compensationRange.minSalary,
                                        job.compensationRange.currency
                                      )}{' '}
                                      -{' '}
                                      {formatSalary(
                                        job.compensationRange.maxSalary,
                                        job.compensationRange.currency
                                      )}
                                    </span>
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    {job.flsaStatus}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {job.compensationRange.payGrade}
                                  </Badge>
                                </div>

                                <div>
                                  <p className="text-xs font-medium text-muted-foreground mb-2">
                                    Competencies
                                  </p>
                                  <div className="flex flex-wrap gap-1">
                                    {job.competencies.map((comp) => (
                                      <Badge
                                        key={comp.id}
                                        variant="secondary"
                                        className="text-xs"
                                      >
                                        {comp.name}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <p className="text-xs font-medium text-muted-foreground mb-2">
                                    Responsibilities
                                  </p>
                                  <ul className="text-sm space-y-1">
                                    {job.responsibilities.slice(0, 3).map((resp, i) => (
                                      <li key={i} className="flex items-start gap-2">
                                        <span className="text-muted-foreground">•</span>
                                        {resp}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </CardContent>
                            </CollapsibleContent>
                          </Collapsible>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
}
