import { User, Work, Message, ProblemTag } from '@/types';

export const mockUsers: User[] = [
  {
    id: 'editor_1',
    name: '李编辑',
    avatar: 'https://picsum.photos/id/64/200/200',
    role: 'editor',
    phone: '138****1234'
  },
  {
    id: 'outsourcer_1',
    name: '星空译制组',
    avatar: 'https://picsum.photos/id/177/200/200',
    role: 'outsourcer',
    phone: '139****5678'
  },
  {
    id: 'outsourcer_2',
    name: '墨香嵌字坊',
    avatar: 'https://picsum.photos/id/338/200/200',
    role: 'outsourcer',
    phone: '137****9012'
  }
];

export const currentUser: User = mockUsers[0];

const generatePages = (count: number, workId: string, withSubmission = false) => {
  return Array.from({ length: count }, (_, i) => {
    const statuses = withSubmission
      ? ['submitted', 'submitted', 'submitted', 'approved', 'rejected']
      : ['pending'];
    const randomStatus = withSubmission
      ? statuses[Math.floor(Math.random() * statuses.length)] as any
      : 'pending';
    return {
      id: `${workId}_page_${i + 1}`,
      pageNumber: i + 1,
      originalImage: `https://picsum.photos/id/${100 + i}/600/800`,
      letteredImage: withSubmission ? `https://picsum.photos/id/${200 + i}/600/800` : undefined,
      status: randomStatus,
      hasSceneChange: Math.random() > 0.7,
      hasUnclearableText: Math.random() > 0.85,
      needsEditorConfirm: Math.random() > 0.9,
      confirmNote: Math.random() > 0.9 ? '此页有特殊术语，望确认' : undefined,
      problem: randomStatus === 'rejected' ? {
        tags: (['typo', 'overflow', 'character_name', 'clarity'] as ProblemTag[]).slice(0, Math.floor(Math.random() * 2) + 1),
        comment: '此页气泡文字有溢出，请调整字体大小或换行方式',
        createdAt: '2025-01-15 14:30',
        editor: mockUsers[0]
      } : undefined
    };
  });
};

export const mockWorks: Work[] = [
  {
    id: 'work_001',
    title: '星海彼端的约定',
    cover: 'https://picsum.photos/id/1015/400/600',
    chapter: 12,
    editor: mockUsers[0],
    outsourcer: mockUsers[1],
    status: 'reviewing',
    deadline: '2025-01-20 18:00',
    createdAt: '2025-01-10 10:00',
    submittedAt: '2025-01-14 16:30',
    totalPages: 32,
    rejectedPages: 3,
    termNote: '专有名词请严格按照术语表翻译，角色称呼保持一致性',
    terms: [
      { id: 't1', original: '星海', translation: 'Stellar Sea', note: '作品核心设定词' },
      { id: 't2', original: '约定', translation: 'Promise', note: '标题关键词' },
      { id: 't3', original: '彼端', translation: 'Far Shore', note: '' }
    ],
    pages: generatePages(32, 'work_001', true)
  },
  {
    id: 'work_002',
    title: '机械心之城',
    cover: 'https://picsum.photos/id/1/400/600',
    chapter: 5,
    editor: mockUsers[0],
    outsourcer: mockUsers[1],
    status: 'submitted',
    deadline: '2025-01-22 12:00',
    createdAt: '2025-01-12 09:00',
    submittedAt: '2025-01-15 11:00',
    totalPages: 24,
    terms: [
      { id: 't1', original: '机械心', translation: 'Clockwork Heart', note: '' }
    ],
    pages: generatePages(24, 'work_002', true)
  },
  {
    id: 'work_003',
    title: '樱花下的怪谈',
    cover: 'https://picsum.photos/id/1039/400/600',
    chapter: 3,
    editor: mockUsers[0],
    outsourcer: undefined,
    status: 'pending',
    deadline: '2025-01-25 20:00',
    createdAt: '2025-01-15 14:00',
    totalPages: 18,
    terms: [],
    pages: generatePages(18, 'work_003')
  },
  {
    id: 'work_004',
    title: '深渊猎手',
    cover: 'https://picsum.photos/id/1044/400/600',
    chapter: 8,
    editor: mockUsers[0],
    outsourcer: mockUsers[2],
    status: 'in_progress',
    deadline: '2025-01-19 18:00',
    createdAt: '2025-01-08 15:00',
    totalPages: 28,
    terms: [
      { id: 't1', original: '深渊', translation: 'Abyss', note: '' }
    ],
    pages: generatePages(28, 'work_004')
  },
  {
    id: 'work_005',
    title: '月光奏鸣曲',
    cover: 'https://picsum.photos/id/1018/400/600',
    chapter: 2,
    editor: mockUsers[0],
    outsourcer: mockUsers[1],
    status: 'completed',
    deadline: '2025-01-10 18:00',
    createdAt: '2025-01-02 10:00',
    submittedAt: '2025-01-08 14:00',
    reviewedAt: '2025-01-09 10:00',
    completedAt: '2025-01-09 16:00',
    totalPages: 20,
    terms: [],
    pages: generatePages(20, 'work_005', true)
  },
  {
    id: 'work_006',
    title: '末世拾光者',
    cover: 'https://picsum.photos/id/1036/400/600',
    chapter: 1,
    editor: mockUsers[0],
    outsourcer: mockUsers[2],
    status: 'rejected',
    deadline: '2025-01-18 12:00',
    createdAt: '2025-01-05 09:00',
    submittedAt: '2025-01-14 10:00',
    totalPages: 16,
    rejectedPages: 5,
    terms: [],
    pages: generatePages(16, 'work_006', true)
  }
];

export const mockMessages: Message[] = [
  {
    id: 'msg_001',
    type: 'work',
    title: '新任务已分配',
    content: '《樱花下的怪谈》第3话已发布，请及时接单',
    workId: 'work_003',
    createdAt: '2025-01-15 14:00',
    read: false
  },
  {
    id: 'msg_002',
    type: 'work',
    title: '作品已提交验收',
    content: '《机械心之城》第5话已由星空译制组提交，请尽快验收',
    workId: 'work_002',
    createdAt: '2025-01-15 11:00',
    read: false
  },
  {
    id: 'msg_003',
    type: 'repair',
    title: '返修通知',
    content: '《星海彼端的约定》第12话有3页需要修改，请查看返修清单',
    workId: 'work_001',
    createdAt: '2025-01-15 09:30',
    read: true
  },
  {
    id: 'msg_004',
    type: 'system',
    title: '系统提示',
    content: '距离《深渊猎手》第8话交付还有2天，请合理安排时间',
    workId: 'work_004',
    createdAt: '2025-01-14 18:00',
    read: true
  },
  {
    id: 'msg_005',
    type: 'work',
    title: '验收通过',
    content: '《月光奏鸣曲》第2话已验收通过，感谢配合',
    workId: 'work_005',
    createdAt: '2025-01-09 16:00',
    read: true
  }
];
