'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useImplementationStore } from '@/stores';
import { phaseInfo } from '@/config/navigation';
import {
  MessageSquare,
  Building2,
  Workflow,
  ShieldCheck,
  ArrowRight,
  Compass,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';

const phaseIcons = {
  discovery: MessageSquare,
  'hr-foundation': Building2,
  workflows: Workflow,
  compliance: ShieldCheck,
};

const phaseColors = {
  discovery: { bg: 'bg-amber-500/10', text: 'text-amber-500', border: 'border-amber-500/20' },
  'hr-foundation': { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-blue-500/20' },
  workflows: { bg: 'bg-purple-500/10', text: 'text-purple-500', border: 'border-purple-500/20' },
  compliance: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-emerald-500/20' },
};

const phaseLinks = {
  discovery: '/discovery',
  'hr-foundation': '/hr-foundation/job-architecture',
  workflows: '/workflows',
  compliance: '/compliance',
};

export default function DashboardPage() {
  const { phaseStatus, jobProfiles, jobFamilies } = useImplementationStore();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'blocked':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      completed: 'bg-green-500/10 text-green-500 border-green-500/20',
      'in-progress': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      blocked: 'bg-red-500/10 text-red-500 border-red-500/20',
      'not-started': 'bg-muted text-muted-foreground',
    };
    return variants[status] || variants['not-started'];
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Implementation Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Track your HCM implementation progress across all phases
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Job Families</CardDescription>
              <CardTitle className="text-4xl">{jobFamilies.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {jobFamilies.length === 0 ? 'No families created' : 'Families configured'}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Job Profiles</CardDescription>
              <CardTitle className="text-4xl">{jobProfiles.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {jobProfiles.filter((j) => j.createdBy === 'ai').length} AI-generated
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Phases Complete</CardDescription>
              <CardTitle className="text-4xl">
                {Object.values(phaseStatus).filter((s) => s === 'completed').length}/4
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Implementation progress</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-primary" />
                AI Assist
              </CardDescription>
              <CardTitle className="text-4xl text-primary">Active</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Ready to help</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Phase Cards */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Implementation Phases</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {(Object.keys(phaseInfo) as Array<keyof typeof phaseInfo>).map((phase, index) => {
            const Icon = phaseIcons[phase];
            const status = phaseStatus[phase];
            const info = phaseInfo[phase];
            const colors = phaseColors[phase];

            return (
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className={`group hover:${colors.border} transition-colors`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors.bg}`}>
                          <Icon className={`h-5 w-5 ${colors.text}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{info.title}</CardTitle>
                          <CardDescription className="mt-1">{info.description}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className={getStatusBadge(status)}>
                        {getStatusIcon(status)}
                        <span className="ml-1 capitalize">{status.replace('-', ' ')}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Link href={phaseLinks[phase]}>
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        {status === 'not-started' ? 'Start Phase' : 'Continue'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/hr-foundation/job-architecture">
            <Button variant="outline" className="gap-2">
              <Compass className="h-4 w-4" />
              Generate Job Profiles
            </Button>
          </Link>
          <Link href="/discovery">
            <Button variant="outline" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Start Discovery
            </Button>
          </Link>
          <Button variant="outline" className="gap-2" disabled>
            <ShieldCheck className="h-4 w-4" />
            Run Compliance Check
          </Button>
        </div>
      </div>
    </div>
  );
}
