import { nanoid } from 'nanoid';
import { JobProfile, JobLevel, CompensationRange, Competency, OrgUnit } from '@/stores/types';

// Delay utility for simulating network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Random delay between min and max milliseconds
const randomDelay = (min: number, max: number) =>
  delay(Math.floor(Math.random() * (max - min + 1)) + min);

// Job family templates with realistic data
const jobFamilyTemplates: Record<string, { titles: string[]; skills: string[] }> = {
  engineering: {
    titles: ['Software Engineer', 'Backend Engineer', 'Frontend Engineer', 'Full Stack Engineer', 'DevOps Engineer', 'Site Reliability Engineer', 'Data Engineer', 'ML Engineer'],
    skills: ['Problem Solving', 'Code Review', 'System Design', 'Technical Documentation', 'Agile Methodologies', 'Testing', 'CI/CD'],
  },
  product: {
    titles: ['Product Manager', 'Product Owner', 'Technical Product Manager', 'Growth Product Manager'],
    skills: ['Product Strategy', 'User Research', 'Data Analysis', 'Stakeholder Management', 'Roadmap Planning', 'A/B Testing'],
  },
  design: {
    titles: ['Product Designer', 'UX Designer', 'UI Designer', 'Design Systems Designer', 'UX Researcher'],
    skills: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Design Systems', 'Usability Testing'],
  },
  sales: {
    titles: ['Account Executive', 'Sales Representative', 'Sales Development Rep', 'Enterprise Account Executive', 'Sales Manager'],
    skills: ['Negotiation', 'Pipeline Management', 'CRM Proficiency', 'Presentation Skills', 'Relationship Building', 'Forecasting'],
  },
  marketing: {
    titles: ['Marketing Manager', 'Content Marketing Manager', 'Growth Marketing Manager', 'Brand Manager', 'Demand Gen Manager'],
    skills: ['Campaign Management', 'Analytics', 'Content Strategy', 'SEO/SEM', 'Marketing Automation', 'Brand Strategy'],
  },
  hr: {
    titles: ['HR Business Partner', 'Recruiter', 'Talent Acquisition Manager', 'HR Generalist', 'Compensation Analyst'],
    skills: ['Employee Relations', 'Talent Acquisition', 'Performance Management', 'HRIS Systems', 'Employment Law', 'Benefits Administration'],
  },
  finance: {
    titles: ['Financial Analyst', 'Accountant', 'Controller', 'FP&A Manager', 'Tax Specialist'],
    skills: ['Financial Modeling', 'Budgeting', 'Forecasting', 'GAAP Knowledge', 'ERP Systems', 'Financial Reporting'],
  },
};

// Level configurations
const levelConfigs: Record<string, { suffix: string; salaryMultiplier: number; rank: number }> = {
  entry: { suffix: 'I', salaryMultiplier: 1.0, rank: 1 },
  junior: { suffix: 'II', salaryMultiplier: 1.2, rank: 2 },
  mid: { suffix: 'III', salaryMultiplier: 1.5, rank: 3 },
  senior: { suffix: 'Senior', salaryMultiplier: 1.8, rank: 4 },
  staff: { suffix: 'Staff', salaryMultiplier: 2.2, rank: 5 },
  principal: { suffix: 'Principal', salaryMultiplier: 2.6, rank: 6 },
};

// Base salary ranges by family (used as starting point)
const baseSalaries: Record<string, number> = {
  engineering: 95000,
  product: 100000,
  design: 85000,
  sales: 70000,
  marketing: 75000,
  hr: 65000,
  finance: 75000,
  default: 70000,
};

// Generate responsibilities based on title and level
function generateResponsibilities(title: string, levelRank: number): string[] {
  const baseResponsibilities = [
    `Execute ${title.toLowerCase()} tasks and deliverables`,
    'Collaborate with cross-functional teams',
    'Participate in team meetings and planning sessions',
    'Document work and maintain knowledge bases',
  ];

  if (levelRank >= 3) {
    baseResponsibilities.push(
      'Mentor junior team members',
      'Lead project initiatives',
      'Contribute to technical/strategic decisions'
    );
  }

  if (levelRank >= 5) {
    baseResponsibilities.push(
      'Drive organizational initiatives',
      'Define best practices and standards',
      'Represent the team in leadership discussions',
      'Shape long-term strategy and roadmap'
    );
  }

  return baseResponsibilities;
}

// Generate qualifications based on level
function generateQualifications(levelRank: number): string[] {
  const yearsOfExperience = Math.max(0, (levelRank - 1) * 2);
  const qualifications = [
    `${yearsOfExperience}+ years of relevant experience`,
    "Bachelor's degree or equivalent practical experience",
    'Strong communication skills',
    'Ability to work in a fast-paced environment',
  ];

  if (levelRank >= 4) {
    qualifications.push(
      'Proven track record of delivering results',
      'Experience leading projects or teams'
    );
  }

  if (levelRank >= 5) {
    qualifications.push(
      "Master's degree preferred",
      'Industry recognition or thought leadership'
    );
  }

  return qualifications;
}

// Generate competencies
function generateCompetencies(skills: string[], levelRank: number): Competency[] {
  const proficiencyMap: Record<number, Competency['proficiencyLevel']> = {
    1: 'basic',
    2: 'basic',
    3: 'intermediate',
    4: 'advanced',
    5: 'advanced',
    6: 'expert',
  };

  return skills.slice(0, 4).map((skill) => ({
    id: nanoid(),
    name: skill,
    proficiencyLevel: proficiencyMap[levelRank] || 'intermediate',
    isRequired: Math.random() > 0.3,
  }));
}

// Generate compensation range
function generateCompensationRange(family: string, levelRank: number): CompensationRange {
  const baseSalary = baseSalaries[family] || baseSalaries.default;
  const config = Object.values(levelConfigs)[levelRank - 1] || levelConfigs.mid;
  const midSalary = Math.round(baseSalary * config.salaryMultiplier);

  return {
    currency: 'USD',
    minSalary: Math.round(midSalary * 0.85),
    midSalary,
    maxSalary: Math.round(midSalary * 1.15),
    payGrade: `G${levelRank}`,
  };
}

// Main function to generate job profiles
export async function generateJobProfiles(
  familyId: string,
  familyName: string,
  prompt: string,
  count: number
): Promise<JobProfile[]> {
  // Simulate AI thinking time
  await randomDelay(500, 1500);

  const familyKey = familyName.toLowerCase().replace(/\s+/g, '');
  const template = jobFamilyTemplates[familyKey] || jobFamilyTemplates.engineering;

  const profiles: JobProfile[] = [];
  const levels = Object.entries(levelConfigs).slice(0, count);

  for (let i = 0; i < count; i++) {
    // Simulate streaming delay for each job
    await randomDelay(200, 500);

    const [levelKey, levelConfig] = levels[i % levels.length];
    const baseTitle = template.titles[i % template.titles.length];
    const title = levelConfig.rank <= 3
      ? `${baseTitle} ${levelConfig.suffix}`
      : `${levelConfig.suffix} ${baseTitle}`;

    const jobLevel: JobLevel = {
      id: `L${levelConfig.rank}`,
      name: levelKey.charAt(0).toUpperCase() + levelKey.slice(1),
      code: `L${levelConfig.rank}`,
      rank: levelConfig.rank,
    };

    const profile: JobProfile = {
      id: nanoid(),
      title,
      code: `${familyKey.substring(0, 3).toUpperCase()}-${levelConfig.suffix}-${String(i + 1).padStart(3, '0')}`,
      familyId,
      level: jobLevel,
      description: `The ${title} is responsible for ${baseTitle.toLowerCase()} activities at the ${levelKey} level. This role requires ${levelConfig.rank <= 3 ? 'foundational' : 'advanced'} expertise and the ability to ${levelConfig.rank <= 3 ? 'execute on defined tasks' : 'drive strategic initiatives'}.`,
      responsibilities: generateResponsibilities(baseTitle, levelConfig.rank),
      qualifications: generateQualifications(levelConfig.rank),
      competencies: generateCompetencies(template.skills, levelConfig.rank),
      compensationRange: generateCompensationRange(familyKey, levelConfig.rank),
      flsaStatus: levelConfig.rank >= 4 ? 'exempt' : 'non-exempt',
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: 'ai',
    };

    profiles.push(profile);
  }

  return profiles;
}

// Suggestions based on context
export function getContextualSuggestions(context: string, hasJobs: boolean): string[] {
  const suggestions: Record<string, string[]> = {
    'hr-foundation': hasJobs
      ? [
          'Review generated job profiles',
          'Add more job families',
          'Generate compensation bands',
          'Create org structure',
        ]
      : [
          'Generate Engineering jobs',
          'Create Sales job family',
          'Import existing job data',
          'Start with common roles',
        ],
    discovery: [
      'Tell me about your company',
      'What modules do you need?',
      'Define primary locations',
      'Set implementation timeline',
    ],
    workflows: [
      'Create onboarding workflow',
      'Set up approval chains',
      'Configure notifications',
      'Define escalation rules',
    ],
    compliance: [
      'Run compliance check',
      'Review missing fields',
      'Generate audit report',
      'Fix validation issues',
    ],
  };

  return suggestions[context] || suggestions['hr-foundation'];
}

// Streaming text generator for chat responses
export async function* streamResponse(message: string): AsyncGenerator<string> {
  const lowerMessage = message.toLowerCase();

  const responses: Record<string, string[]> = {
    company: [
      "Great! Understanding your company is the first step to a successful implementation. ",
      "I'll need a few key details:\n\n",
      "**Company Profile**\n",
      "• What industry are you in?\n",
      "• How many employees do you have?\n",
      "• How many locations do you operate in?\n\n",
      "This will help me recommend the right modules and configure your org structure appropriately.",
    ],
    modules: [
      "Based on typical HCM implementations, here are the core modules I'd recommend:\n\n",
      "**Core HR** - Employee records, org management, position control\n",
      "**Talent Acquisition** - Job requisitions, applicant tracking, onboarding\n",
      "**Compensation** - Salary planning, merit cycles, total rewards\n",
      "**Performance** - Goal setting, reviews, continuous feedback\n",
      "**Learning** - Training assignments, compliance tracking, skill development\n\n",
      "Which of these are priorities for your initial rollout? ",
      "We can phase the implementation to get you live faster with core functionality.",
    ],
    locations: [
      "Location setup is critical for compliance and reporting. Let me help you configure:\n\n",
      "**For each location, I'll need:**\n",
      "• Country and state/province\n",
      "• Physical address\n",
      "• Time zone\n",
      "• Legal entity association\n",
      "• Whether it's a headquarters, branch, or remote hub\n\n",
      "How many primary locations do you need to set up? ",
      "I can also help configure location-specific policies and compliance rules.",
    ],
    timeline: [
      "Let's map out your implementation timeline. A typical HCM rollout has these phases:\n\n",
      "**Phase 1: Foundation (Weeks 1-4)**\n",
      "• Org structure and legal entities\n",
      "• Job architecture and grades\n",
      "• Core HR configuration\n\n",
      "**Phase 2: Data & Integration (Weeks 5-8)**\n",
      "• Employee data migration\n",
      "• System integrations\n",
      "• Security and access setup\n\n",
      "**Phase 3: Go-Live (Weeks 9-12)**\n",
      "• User acceptance testing\n",
      "• Training and change management\n",
      "• Cutover and support\n\n",
      "What's your target go-live date? I'll help you work backwards from there.",
    ],
    generate: [
      "I'll create a comprehensive job architecture for you. ",
      "Let me analyze your requirements...\n\n",
      "**What I'll generate:**\n",
      "• Job profiles with titles, descriptions, and codes\n",
      "• Responsibilities and qualifications by level\n",
      "• Required competencies and proficiency levels\n",
      "• Compensation ranges based on market data\n\n",
      "Each profile follows industry best practices and can be customized to match your needs. ",
      "Should I start with a specific job family like Engineering, Sales, or HR?",
    ],
    review: [
      "I've analyzed your job profiles. Here's my assessment:\n\n",
      "**Strengths:**\n",
      "• Good coverage across job families\n",
      "• Consistent leveling structure\n",
      "• Clear progression paths\n\n",
      "**Recommendations:**\n",
      "1. Consider adding 2-3 more competencies for senior roles to differentiate them\n",
      "2. Verify compensation ranges align with your market data - some may need adjustment\n",
      "3. Add more specific qualifications for technical roles\n",
      "4. Review FLSA classifications for roles near the exempt threshold\n\n",
      "Would you like me to help address any of these areas?",
    ],
    org: [
      "I'll help you build your organizational structure. Let's start with the basics:\n\n",
      "**Hierarchy Levels:**\n",
      "• Company (legal entity)\n",
      "• Divisions (major business units)\n",
      "• Departments (functional areas)\n",
      "• Teams (working groups)\n\n",
      "**Key Decisions:**\n",
      "• How many levels deep should the hierarchy go?\n",
      "• Do you have matrix reporting relationships?\n",
      "• Are there shared services across divisions?\n\n",
      "Tell me about your current org structure, and I'll help you model it in the system.",
    ],
    compliance: [
      "Let me run a compliance check on your configuration...\n\n",
      "**Checking:**\n",
      "✓ Job profile completeness\n",
      "✓ Compensation range validity\n",
      "✓ Required field coverage\n",
      "✓ FLSA classification consistency\n\n",
      "**Issues Found:**\n",
      "• 3 job profiles missing required competencies\n",
      "• 2 compensation ranges have min > max values\n",
      "• 5 positions without assigned cost centers\n\n",
      "Would you like me to help fix these issues? I can walk you through each one.",
    ],
    help: [
      "I'm your Implementation Agent, here to guide you through setting up your HCM platform. ",
      "Here's what I can help with:\n\n",
      "**Job Architecture**\n",
      "• Generate job profiles and families\n",
      "• Define career levels and progressions\n",
      "• Set up compensation structures\n\n",
      "**Org Structure**\n",
      "• Build your organizational hierarchy\n",
      "• Configure cost centers and locations\n",
      "• Set up reporting relationships\n\n",
      "**Workflows & Compliance**\n",
      "• Create approval workflows\n",
      "• Run compliance checks\n",
      "• Generate audit reports\n\n",
      "What would you like to tackle first?",
    ],
    default: [
      "I can help with that! ",
      "To give you the best guidance, could you tell me more about what you're trying to accomplish?\n\n",
      "For example, I can:\n",
      "• Generate job profiles and org structures\n",
      "• Configure compensation and benefits\n",
      "• Set up workflows and approvals\n",
      "• Run compliance checks and validations\n\n",
      "What specific area would you like to focus on?",
    ],
  };

  // Determine which response to use based on message content
  let key = 'default';

  if (lowerMessage.includes('company') || lowerMessage.includes('about your') || lowerMessage.includes('tell me about')) {
    key = 'company';
  } else if (lowerMessage.includes('module') || lowerMessage.includes('need')) {
    key = 'modules';
  } else if (lowerMessage.includes('location') || lowerMessage.includes('office') || lowerMessage.includes('site')) {
    key = 'locations';
  } else if (lowerMessage.includes('timeline') || lowerMessage.includes('schedule') || lowerMessage.includes('when')) {
    key = 'timeline';
  } else if (lowerMessage.includes('generate') || lowerMessage.includes('create job')) {
    key = 'generate';
  } else if (lowerMessage.includes('review') || lowerMessage.includes('check') || lowerMessage.includes('analyze')) {
    key = 'review';
  } else if (lowerMessage.includes('org') || lowerMessage.includes('structure') || lowerMessage.includes('hierarchy')) {
    key = 'org';
  } else if (lowerMessage.includes('compliance') || lowerMessage.includes('audit') || lowerMessage.includes('validation')) {
    key = 'compliance';
  } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
    key = 'help';
  }

  const chunks = responses[key];

  for (const chunk of chunks) {
    await randomDelay(30, 80);
    yield chunk;
  }
}

// Org structure templates
const orgTemplates: Record<string, { divisions: string[]; departments: string[]; teams: string[] }> = {
  tech: {
    divisions: ['Technology', 'Product', 'Operations', 'Commercial'],
    departments: ['Engineering', 'Data Science', 'IT Operations', 'Product Management', 'Design', 'Sales', 'Marketing', 'Customer Success', 'Finance', 'HR'],
    teams: ['Frontend', 'Backend', 'Platform', 'Mobile', 'Data Engineering', 'ML/AI', 'DevOps', 'Security', 'Analytics', 'UX Research', 'Growth', 'Enterprise Sales', 'SMB Sales'],
  },
  default: {
    divisions: ['Operations', 'Commercial', 'Corporate'],
    departments: ['Engineering', 'Product', 'Sales', 'Marketing', 'Finance', 'HR', 'Legal', 'Customer Support'],
    teams: ['Team Alpha', 'Team Beta', 'Team Gamma', 'Team Delta', 'Team Epsilon'],
  },
};

// Generate org units
export async function generateOrgUnits(
  companyName: string,
  prompt: string,
  targetTeamCount: number
): Promise<OrgUnit[]> {
  // Simulate AI thinking time
  await randomDelay(500, 1500);

  const isTech = prompt.toLowerCase().includes('tech') ||
    prompt.toLowerCase().includes('software') ||
    prompt.toLowerCase().includes('engineering');

  const template = isTech ? orgTemplates.tech : orgTemplates.default;
  const units: OrgUnit[] = [];

  // Create company (root)
  const companyId = nanoid();
  units.push({
    id: companyId,
    name: companyName,
    code: companyName.substring(0, 3).toUpperCase(),
    type: 'company',
    parentId: null,
    managerId: null,
    headcount: 0,
  });

  await randomDelay(100, 300);

  // Calculate how many divisions, departments, and teams to create
  const numDivisions = Math.min(template.divisions.length, Math.ceil(targetTeamCount / 4));
  const numDepartments = Math.min(template.departments.length, Math.ceil(targetTeamCount / 2));
  const numTeams = targetTeamCount;

  // Create divisions
  const divisionIds: string[] = [];
  for (let i = 0; i < numDivisions; i++) {
    await randomDelay(50, 150);
    const divisionId = nanoid();
    divisionIds.push(divisionId);
    units.push({
      id: divisionId,
      name: template.divisions[i],
      code: `DIV-${template.divisions[i].substring(0, 3).toUpperCase()}`,
      type: 'division',
      parentId: companyId,
      managerId: null,
      headcount: 0,
    });
  }

  // Create departments under divisions
  const departmentIds: string[] = [];
  for (let i = 0; i < numDepartments; i++) {
    await randomDelay(50, 150);
    const departmentId = nanoid();
    departmentIds.push(departmentId);
    const parentDivisionId = divisionIds[i % divisionIds.length];
    units.push({
      id: departmentId,
      name: template.departments[i],
      code: `DEPT-${template.departments[i].substring(0, 3).toUpperCase()}`,
      type: 'department',
      parentId: parentDivisionId,
      managerId: null,
      headcount: 0,
    });
  }

  // Create teams under departments
  for (let i = 0; i < numTeams; i++) {
    await randomDelay(50, 150);
    const teamName = i < template.teams.length
      ? template.teams[i]
      : `Team ${String.fromCharCode(65 + (i % 26))}${Math.floor(i / 26) > 0 ? Math.floor(i / 26) : ''}`;
    const parentDeptId = departmentIds[i % departmentIds.length];
    const headcount = Math.floor(Math.random() * 12) + 3; // 3-15 people per team

    units.push({
      id: nanoid(),
      name: teamName,
      code: `TEAM-${teamName.substring(0, 3).toUpperCase().replace(/\s/g, '')}`,
      type: 'team',
      parentId: parentDeptId,
      managerId: null,
      headcount,
    });
  }

  // Update headcounts up the tree
  const teamUnits = units.filter((u) => u.type === 'team');
  const deptUnits = units.filter((u) => u.type === 'department');
  const divUnits = units.filter((u) => u.type === 'division');
  const companyUnit = units.find((u) => u.type === 'company')!;

  // Update department headcounts
  deptUnits.forEach((dept) => {
    dept.headcount = teamUnits
      .filter((t) => t.parentId === dept.id)
      .reduce((sum, t) => sum + t.headcount, 0);
  });

  // Update division headcounts
  divUnits.forEach((div) => {
    div.headcount = deptUnits
      .filter((d) => d.parentId === div.id)
      .reduce((sum, d) => sum + d.headcount, 0);
  });

  // Update company headcount
  companyUnit.headcount = divUnits.reduce((sum, d) => sum + d.headcount, 0);

  return units;
}
