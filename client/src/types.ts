export interface User {
  id: number;
  emailAddress: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: number;
  companyId: number;
  roleTitle: string;
  listingUrl: string;
  status: 'applied' | 'rejected' | 'stale' | 'in_progress' | 'offered' | 'declined';
  appliedDate: string;
  createdAt: string;
  updatedAt: string;
  company: Company;
  questions: Question[];
  recruiterId?: number | null;
  recruiter?: Recruiter | null;
}

export interface Recruiter {
  id: number;
  firstName: string;
  lastName: string;
  emailAddress?: string;
  phoneNumber?: string;
  linkedInUrl?: string;
  avatarUrl?: string | null;
  jobApplications?: JobApplication[];
}

export interface Company {
  id: number;
  name: number;
  websiteUrl: string;
  logoUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  createdAt: string;
  createdAtYmd: string;
  text: string;
  userId: number;
  commentableId: number;
}

export interface Question {
  id: number;
  createdAt: string;
  createdAtYmd: string;
  prompt: string;
  answer: string;
  jobApplication: JobApplication;
  user: User;
}

export interface QuestionSearchResult {
  id: number;
  prompt: string;
  answer: string;
  jobApplication: {
    id: number;
    roleTitle: string;
    company: {
      name: string;
    };
  };
}
