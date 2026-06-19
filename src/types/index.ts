export type WorkStatus = 'pending' | 'in_progress' | 'submitted' | 'reviewing' | 'rejected' | 'completed';

export type PageStatus = 'pending' | 'submitted' | 'approved' | 'rejected' | 'repaired';

export type Role = 'editor' | 'outsourcer';

export type ProblemTag = 'typo' | 'overflow' | 'character_name' | 'clarity' | 'layout' | 'translation';

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: Role;
  phone?: string;
}

export interface Term {
  id: string;
  original: string;
  translation: string;
  note?: string;
}

export interface PageProblem {
  tags: ProblemTag[];
  comment: string;
  createdAt: string;
  editor: User;
}

export interface ComicPage {
  id: string;
  pageNumber: number;
  originalImage: string;
  letteredImage?: string;
  status: PageStatus;
  hasSceneChange: boolean;
  hasUnclearableText: boolean;
  needsEditorConfirm: boolean;
  confirmNote?: string;
  problem?: PageProblem;
  repairedImage?: string;
  repairedAt?: string;
}

export interface Work {
  id: string;
  title: string;
  cover: string;
  chapter: number;
  editor: User;
  outsourcer?: User;
  status: WorkStatus;
  deadline: string;
  createdAt: string;
  submittedAt?: string;
  reviewedAt?: string;
  completedAt?: string;
  terms: Term[];
  termNote?: string;
  pages: ComicPage[];
  totalPages: number;
  rejectedPages?: number;
}

export interface Message {
  id: string;
  type: 'system' | 'work' | 'repair';
  title: string;
  content: string;
  workId?: string;
  createdAt: string;
  read: boolean;
  relatedData?: any;
}

export const PROBLEM_TAG_LABELS: Record<ProblemTag, string> = {
  typo: '错别字',
  overflow: '气泡溢出',
  character_name: '角色称呼',
  clarity: '清晰度不足',
  layout: '排版问题',
  translation: '译法问题'
};

export const WORK_STATUS_LABELS: Record<WorkStatus, string> = {
  pending: '待接单',
  in_progress: '制作中',
  submitted: '已提交',
  reviewing: '验收中',
  rejected: '需返修',
  completed: '已完成'
};

export const WORK_STATUS_COLORS: Record<WorkStatus, string> = {
  pending: '#86909C',
  in_progress: '#165DFF',
  submitted: '#FF7D00',
  reviewing: '#722ED1',
  rejected: '#F53F3F',
  completed: '#00B42A'
};

export const PAGE_STATUS_LABELS: Record<PageStatus, string> = {
  pending: '待处理',
  submitted: '已提交',
  approved: '已通过',
  rejected: '需修改',
  repaired: '已返修'
};
