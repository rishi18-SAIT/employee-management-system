export const departments = [
  'Engineering',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Design',
  'Operations',
  'Product',
];

export const designations = [
  'Software Engineer',
  'Senior Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Team Lead',
  'Engineering Manager',
  'Product Manager',
  'UI/UX Designer',
  'Marketing Specialist',
  'Marketing Manager',
  'HR Specialist',
  'HR Manager',
  'Sales Representative',
  'Sales Manager',
  'Financial Analyst',
  'Operations Coordinator',
];

export const roles = designations;

export const statuses = ['Active', 'Inactive', 'On Leave'];

export const initialEmployees = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@company.com',
    phone: '+1 (555) 234-5678',
    department: 'Engineering',
    designation: 'Senior Software Engineer',
    role: 'Senior Software Engineer',
    status: 'Active',
    salary: 95000,
    joinDate: '2021-03-15',
    avatar: 'AJ',
    avatarColor: '#4f46e5',
  },
  {
    id: 2,
    name: 'Bob Martinez',
    email: 'bob.martinez@company.com',
    phone: '+1 (555) 345-6789',
    department: 'Marketing',
    designation: 'Marketing Manager',
    role: 'Marketing Manager',
    status: 'Active',
    salary: 78000,
    joinDate: '2020-07-22',
    avatar: 'BM',
    avatarColor: '#7c3aed',
  },
  {
    id: 3,
    name: 'Carol White',
    email: 'carol.white@company.com',
    phone: '+1 (555) 456-7890',
    department: 'HR',
    designation: 'HR Specialist',
    role: 'HR Specialist',
    status: 'On Leave',
    salary: 62000,
    joinDate: '2022-01-10',
    avatar: 'CW',
    avatarColor: '#db2777',
  },
  {
    id: 4,
    name: 'David Kim',
    email: 'david.kim@company.com',
    phone: '+1 (555) 567-8901',
    department: 'Sales',
    designation: 'Sales Representative',
    role: 'Sales Representative',
    status: 'Active',
    salary: 71000,
    joinDate: '2019-11-05',
    avatar: 'DK',
    avatarColor: '#059669',
  },
  {
    id: 5,
    name: 'Eva Brown',
    email: 'eva.brown@company.com',
    phone: '+1 (555) 678-9012',
    department: 'Design',
    designation: 'UI/UX Designer',
    role: 'UI/UX Designer',
    status: 'Active',
    salary: 83000,
    joinDate: '2021-09-18',
    avatar: 'EB',
    avatarColor: '#d97706',
  },
  {
    id: 6,
    name: 'Frank Lee',
    email: 'frank.lee@company.com',
    phone: '+1 (555) 789-0123',
    department: 'Finance',
    designation: 'Financial Analyst',
    role: 'Financial Analyst',
    status: 'Inactive',
    salary: 68000,
    joinDate: '2020-04-30',
    avatar: 'FL',
    avatarColor: '#dc2626',
  },
  {
    id: 7,
    name: 'Grace Chen',
    email: 'grace.chen@company.com',
    phone: '+1 (555) 890-1234',
    department: 'Engineering',
    designation: 'Full Stack Developer',
    role: 'Full Stack Developer',
    status: 'Active',
    salary: 88000,
    joinDate: '2023-02-14',
    avatar: 'GC',
    avatarColor: '#0891b2',
  },
  {
    id: 8,
    name: 'Henry Wilson',
    email: 'henry.wilson@company.com',
    phone: '+1 (555) 901-2345',
    department: 'Operations',
    designation: 'Operations Coordinator',
    role: 'Operations Coordinator',
    status: 'Active',
    salary: 110000,
    joinDate: '2018-06-01',
    avatar: 'HW',
    avatarColor: '#65a30d',
  },
];

export const getAvatarColor = (name) => {
  const colors = [
    '#4f46e5', '#7c3aed', '#db2777', '#059669',
    '#d97706', '#dc2626', '#0891b2', '#65a30d',
    '#c026d3', '#ea580c',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export const getInitials = (name) => {
  return (name || 'EM')
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};
