export type ProjectCategory =
  | 'Talking-Head'
  | 'VSLs'
  | 'Documentaries'
  | 'Entertainment'
  | 'Podcasts'
  | 'Vlogs'
  | 'Gaming'
  | 'Faceless Channels'
  | 'Short-Form';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory | string;
  creatorName: string;
  creatorSubs: string;
  creatorAvatar?: string;
  verified: boolean;
  duration: string;
  views: string;
  description: string;
  thumbnail: string;
  videoUrl?: string;
  retentionRate?: string;
  hooksDuration?: string;
  timelineCuts?: number;
  sfxTracks?: number;
  highlightHook?: string;
}

export interface ClientReview {
  id: string;
  contractTitle: string;
  rating: number;
  verified: boolean;
  quote: string;
  source?: string;
  reviewUrl?: string;
  date?: string;
  clientName?: string;
  clientLocation?: string;
  clientRole?: string;
  skills: string[];
}

export interface CreatorChannel {
  name: string;
  subs: string;
  avatar: string;
  url: string;
}

export interface IntroVideoData {
  title: string;
  category: string;
  description: string;
  views: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  duration?: string;
}
