import { WorkStatus, PageStatus } from '@/types';

export const formatDate = (dateStr: string): string => {
  return dateStr;
};

export const getDaysRemaining = (deadline: string): number => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const diff = deadlineDate.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const getWorkProgress = (pages: { status: PageStatus }[]): number => {
  if (pages.length === 0) return 0;
  const completed = pages.filter(p => p.status === 'approved' || p.status === 'submitted').length;
  return Math.round((completed / pages.length) * 100);
};

export const getStatusPriority = (status: WorkStatus): number => {
  const priorities: Record<WorkStatus, number> = {
    reviewing: 0,
    submitted: 1,
    rejected: 2,
    in_progress: 3,
    pending: 4,
    completed: 5
  };
  return priorities[status];
};

export const getRejectedPages = (pages: { status: PageStatus }[]) => {
  return pages.filter(p => p.status === 'rejected');
};
