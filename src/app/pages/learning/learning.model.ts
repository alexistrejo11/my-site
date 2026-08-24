export type LearningResourceType =
  | 'book'
  | 'course'
  | 'video-series'
  | 'documentation'
  | 'workshop';

export type LearningPlatform =
  | 'youtube'
  | 'udemy'
  | 'oreilly'
  | 'official-docs'
  | 'other';

export type LearningStatus = 'completed' | 'in-progress' | 'reference';

export interface LearningAppliedIn {
  name: string;
  projectSlug?: string;
}

export interface LearningMedia {
  type: 'cover' | 'thumbnail' | 'logo';
  src: string;
  alt: string;
}

export interface LearningResource {
  id: string;
  title: string;
  type: LearningResourceType;
  platform?: LearningPlatform;
  author?: string;
  provider?: string;
  description: string;
  topics: string[];
  media?: LearningMedia;
  appliedIn?: LearningAppliedIn[];
  url?: string;
  certificateUrl?: string;
  completedAt?: string;
  status: LearningStatus;
  featured?: boolean;
}

export type LearningTypeFilter = 'all' | LearningResourceType;

export const LEARNING_TYPE_LABELS: Record<LearningResourceType, string> = {
  book: 'Book',
  course: 'Course',
  'video-series': 'Video Series',
  documentation: 'Documentation',
  workshop: 'Workshop',
};

/** Material Symbols Outlined names inferred from resource type. */
export const LEARNING_TYPE_ICONS: Record<LearningResourceType, string> = {
  book: 'menu_book',
  course: 'school',
  'video-series': 'play_circle',
  documentation: 'description',
  workshop: 'present_to_all',
};

export const LEARNING_PLATFORM_LABELS: Record<LearningPlatform, string> = {
  youtube: 'YouTube',
  udemy: 'Udemy',
  oreilly: "O'Reilly",
  'official-docs': 'Official Docs',
  other: 'Other',
};
