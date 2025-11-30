import {
  MessageSquare,
  Building2,
  Workflow,
  ShieldCheck,
  Home,
  Briefcase,
  Users,
  MapPin,
  Landmark,
  DollarSign,
  Network,
  Layers,
  FileText,
  FolderTree,
  BarChart3,
  GitBranch,
  Award,
  TrendingUp,
  Target,
  UserCog,
  Settings2,
  type LucideIcon,
} from 'lucide-react';
import { ImplementationPhase } from '@/stores/types';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  phase?: ImplementationPhase;
  badge?: string;
  children?: NavItem[];
}

export const mainNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: Home,
  },
  {
    title: 'Discovery',
    href: '/discovery',
    icon: MessageSquare,
    phase: 'discovery',
  },
  {
    title: 'HR Structures',
    href: '/hr-structures',
    icon: Building2,
    phase: 'hr-foundation',
    children: [
      {
        title: 'Legal Entity',
        href: '/hr-structures/legal-entity',
        icon: Landmark,
      },
      {
        title: 'Cost Center',
        href: '/hr-structures/cost-center',
        icon: DollarSign,
      },
      {
        title: 'Office Locations',
        href: '/hr-structures/office-locations',
        icon: MapPin,
      },
      {
        title: 'Enterprise Structure',
        href: '/hr-structures/enterprise-structure',
        icon: Network,
      },
      {
        title: 'Enterprise Units',
        href: '/hr-structures/enterprise-units',
        icon: Layers,
      },
    ],
  },
  {
    title: 'Job Architecture',
    href: '/job-architecture',
    icon: Briefcase,
    phase: 'hr-foundation',
    children: [
      {
        title: 'Job Template',
        href: '/job-architecture/job-template',
        icon: FileText,
      },
      {
        title: 'Job Family',
        href: '/job-architecture/job-family',
        icon: FolderTree,
      },
      {
        title: 'Job Levels & Bands',
        href: '/job-architecture/job-levels-bands',
        icon: BarChart3,
      },
      {
        title: 'Job Mapping Template',
        href: '/job-architecture/job-mapping',
        icon: GitBranch,
      },
      {
        title: 'Job Grade',
        href: '/job-architecture/job-grade',
        icon: Award,
      },
      {
        title: 'Step Progression',
        href: '/job-architecture/step-progression',
        icon: TrendingUp,
      },
      {
        title: 'Comp Eligibility Groups',
        href: '/job-architecture/comp-eligibility',
        icon: Target,
      },
    ],
  },
  {
    title: 'Position Management',
    href: '/position-management',
    icon: UserCog,
    phase: 'hr-foundation',
    children: [
      {
        title: 'Position Decisions',
        href: '/position-management/decisions',
        icon: Settings2,
      },
    ],
  },
  {
    title: 'WAG - WAS',
    href: '/wag-was',
    icon: Users,
    phase: 'hr-foundation',
    children: [
      {
        title: 'Associate Classifications',
        href: '/wag-was/associate-classifications',
        icon: Users,
      },
      {
        title: 'Work Relationship Types',
        href: '/wag-was/work-relationships',
        icon: Network,
      },
    ],
  },
  {
    title: 'Workflows',
    href: '/workflows',
    icon: Workflow,
    phase: 'workflows',
  },
  {
    title: 'Compliance',
    href: '/compliance',
    icon: ShieldCheck,
    phase: 'compliance',
  },
];

export const phaseInfo: Record<ImplementationPhase, { title: string; description: string }> = {
  discovery: {
    title: 'Discovery & Foundation',
    description: 'Define your organization structure and requirements',
  },
  'hr-foundation': {
    title: 'Smart HR Foundation',
    description: 'Build your job architecture and org structure',
  },
  workflows: {
    title: 'Logic & Notifications',
    description: 'Configure workflows and notification templates',
  },
  compliance: {
    title: 'Compliance & Sign-off',
    description: 'Review compliance and finalize configuration',
  },
};
