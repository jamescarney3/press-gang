const API_HOST = import.meta.env.VITE_API_HOST;
const API_PATH = '/api/v1';

const HTTP_METHODS = {
  POST: 'POST',
  DELETE: 'DELETE',
  PUT: 'PUT',
  PATCH: 'PATCH',
};

type PropertyOf<T> = T[keyof T];

type FetchOptions = {
  method?: PropertyOf<typeof HTTP_METHODS>;
  body?: BodyInit;
  search?: Record<string, string | number>;
};

const apiFetch = async (path: string, options?: FetchOptions) => {
  const url = new URL([API_PATH, path].join(''), API_HOST);
  const apiOptions = {
    credentials: 'include',
    headers: options?.body instanceof FormData ? {} : { 'Content-Type': 'application/json' },
  };

  if (options?.search) url.search = new URLSearchParams(options.search as Record<string, string>).toString();

  const response = await fetch(url, { ...apiOptions, ...options } as RequestInit);

  if (!response.ok) throw new Error(`http error - status: ${response.status}`);

  if (response.status === 204) return null;

  return response.json();
};

/**** SESSIONS ****/
export const createSession = async (credentials: { emailAddress: string; password: string }) => {
  return await apiFetch('/session', { method: HTTP_METHODS.POST, body: JSON.stringify({ credentials }) });
};

export const destroySession = async () => {
  return await apiFetch('/session', { method: HTTP_METHODS.DELETE });
};

export const getSession = async () => {
  try {
    await apiFetch('/session');
    return true;
  } catch {
    return false;
  }
};

/**** JOB APPLICATIONS ****/
export const getJobApplications = async () => {
  return await apiFetch('/job_applications');
};

export const getJobApplication = async (id: number) => {
  return await apiFetch(['/job_applications', id].join('/'));
};

export type JobApplicationSubmission = {
  jobApplication: {
    roleTitle: string;
    listingUrl: string;
    recruiterId?: number;
    companyAttributes: {
      name: string;
      websiteUrl: string;
    };
  };
  logoUploadId?: number;
};

export const uploadImage = async (file: File): Promise<{ id: number }> => {
  const formData = new FormData();
  formData.append('file', file);
  return await apiFetch('/uploads', { method: HTTP_METHODS.POST, body: formData });
};

export const createJobApplication = async ({ jobApplication, logoUploadId }: JobApplicationSubmission) => {
  const payload = {
    ...jobApplication,
    companyAttributes: {
      ...jobApplication.companyAttributes,
      ...(logoUploadId ? { logoUploadId } : {}),
    },
  };

  return await apiFetch('/job_applications', {
    method: HTTP_METHODS.POST,
    body: JSON.stringify({ jobApplication: payload }),
  });
};

export const updateJobApplication = async (id: number, jobApplication: Record<string, unknown>) => {
  return await apiFetch(['/job_applications', id].join('/'), {
    method: HTTP_METHODS.PATCH,
    body: JSON.stringify({ jobApplication }),
  });
};

/**** COMMENTS ****/
export const getComments = async (search: { commentableId?: number; commentableType?: string } = {}) => {
  return await apiFetch('/comments', { search });
};

export const createComment = async (comment: { commentableId: number; commentableType: string; text: string }) => {
  return await apiFetch('/comments', { method: HTTP_METHODS.POST, body: JSON.stringify({ comment }) });
};

export const deleteComment = async (id: number) => {
  return await apiFetch(['/comments', id].join('/'), { method: HTTP_METHODS.DELETE });
};

/**** QUESTIONS ****/
export const getQuestions = async (search: { jobApplicationId?: number; search?: string } = {}) => {
  return await apiFetch('/questions', { search });
};

export const createQuestion = async (question: { jobApplicationId: number; prompt: string; answer: string }) => {
  return await apiFetch('/questions', { method: HTTP_METHODS.POST, body: JSON.stringify({ question }) });
};

/**** COMPANIES ****/
export const getCompanies = async () => {
  return await apiFetch('/companies');
};

export const updateCompany = async (id: number, company: Record<string, unknown>) => {
  return await apiFetch(['/companies', id].join('/'), {
    method: HTTP_METHODS.PATCH,
    body: JSON.stringify({ company }),
  });
};

/**** RECRUITERS ****/
export const getRecruiters = async (search: { search?: string } = {}) => {
  return await apiFetch('/recruiters', { search });
};

export type RecruiterSubmission = {
  recruiter: {
    firstName: string;
    lastName: string;
    emailAddress: string;
    phoneNumber: string;
    linkedInUrl: string;
  };
  avatarUploadId?: number;
};

export const createRecruiter = async ({ recruiter, avatarUploadId }: RecruiterSubmission) => {
  const payload = {
    ...recruiter,
    ...(avatarUploadId ? { avatarUploadId } : {}),
  };

  return await apiFetch('/recruiters', {
    method: HTTP_METHODS.POST,
    body: JSON.stringify({ recruiter: payload }),
  });
};

export const getRecruiter = async (id: number) => {
  return await apiFetch(['/recruiters', id].join('/'));
};

export const updateRecruiter = async (id: number, recruiter: Record<string, unknown>) => {
  return await apiFetch(['/recruiters', id].join('/'), {
    method: HTTP_METHODS.PATCH,
    body: JSON.stringify({ recruiter }),
  });
};
