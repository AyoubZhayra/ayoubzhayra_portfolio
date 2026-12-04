import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  X,
  Check,
  Upload,
  Link as LinkIcon,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Image as ImageIcon,
  Video,
  Play,
  Trash2,
  Plus,
  Pencil,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Film,
  User,
  Sparkles,
  Layers,
  Save,
  Star,
  ExternalLink,
} from 'lucide-react';
import { ProjectItem, IntroVideoData, ClientReview } from '../types';
import {
  DEFAULT_AVATAR,
  AVATAR_PRESETS,
  DEFAULT_INTRO_VIDEO,
  PROJECTS as DEFAULT_PROJECTS,
  CLIENT_REVIEWS as DEFAULT_REVIEWS,
  UPWORK_PROFILE_URL,
} from '../data/portfolioData';

export type OwnerStudioTab = 'avatar' | 'intro' | 'projects' | 'reviews';

interface OwnerStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: OwnerStudioTab;
  // Avatar props
  currentAvatar: string;
  onSaveAvatar: (newUrl: string, shouldLock: boolean) => void;
  isLocked: boolean;
  onToggleLock: (locked: boolean) => void;
  // Intro video props
  currentIntroData: IntroVideoData;
  onSaveIntroData: (newData: IntroVideoData) => void;
  // Selected work projects props
  projects: ProjectItem[];
  onSaveProjects: (newProjects: ProjectItem[]) => void;
  // Reviews props
  reviews: ClientReview[];
  onSaveReviews: (newReviews: ClientReview[]) => void;
}

const CATEGORIES = [
  'Talking-Head',
  'VSLs',
  'Documentaries',
  'Entertainment',
  'Podcasts',
  'Vlogs',
  'Gaming',
  'Faceless Channels',
  'Short-Form',
] as const;

export const OwnerStudioModal: React.FC<OwnerStudioModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'projects',
  currentAvatar,
  onSaveAvatar,
  isLocked,
  onToggleLock,
  currentIntroData,
  onSaveIntroData,
  projects,
  onSaveProjects,
  reviews,
  onSaveReviews,
}) => {
  // Main active tab
  const [activeTab, setActiveTab] = useState<OwnerStudioTab>(initialTab);

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  /* ==========================================================================
     1. AVATAR STUDIO STATE & HANDLERS
     ========================================================================== */
  const [avatarTab, setAvatarTab] = useState<'adjust' | 'upload' | 'url' | 'presets'>('adjust');
  const [sourceImage, setSourceImage] = useState<string>(currentAvatar);
  const [customAvatarUrl, setCustomAvatarUrl] = useState<string>('');
  const [avatarUrlError, setAvatarUrlError] = useState<string>('');
  const [lockOnSave, setLockOnSave] = useState<boolean>(isLocked);
  const [avatarSavedMsg, setAvatarSavedMsg] = useState(false);

  // Transformations
  const [zoom, setZoom] = useState<number>(1);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartRef = useRef<{ x: number; y: number; startPanX: number; startPanY: number }>({
    x: 0,
    y: 0,
    startPanX: 0,
    startPanY: 0,
  });
  const avatarFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setSourceImage(currentAvatar);
      setLockOnSave(isLocked);
      setAvatarSavedMsg(false);
      setZoom(1);
      setPanX(0);
      setPanY(0);
      setRotation(0);
    }
  }, [isOpen, currentAvatar, isLocked]);

  // Dragging interaction
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startPanX: panX,
      startPanY: panY,
    };
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setPanX(Math.max(-150, Math.min(150, dragStartRef.current.startPanX + dx)));
      setPanY(Math.max(-150, Math.min(150, dragStartRef.current.startPanY + dy)));
    },
    [isDragging]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        startPanX: panX,
        startPanY: panY,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStartRef.current.x;
    const dy = e.touches[0].clientY - dragStartRef.current.y;
    setPanX(Math.max(-150, Math.min(150, dragStartRef.current.startPanX + dx)));
    setPanY(Math.max(-150, Math.min(150, dragStartRef.current.startPanY + dy)));
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY * -0.0015;
    setZoom((prev) => Math.max(0.5, Math.min(3, parseFloat((prev + delta).toFixed(2)))));
  };

  const handleAvatarFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSourceImage(reader.result);
        setZoom(1);
        setPanX(0);
        setPanY(0);
        setRotation(0);
        setAvatarTab('adjust');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyAvatarUrl = () => {
    if (!customAvatarUrl.trim()) return;
    try {
      new URL(customAvatarUrl.trim());
      setSourceImage(customAvatarUrl.trim());
      setAvatarUrlError('');
      setZoom(1);
      setPanX(0);
      setPanY(0);
      setRotation(0);
      setAvatarTab('adjust');
    } catch {
      setAvatarUrlError('Please enter a valid image web link starting with http:// or https://');
    }
  };

  const generateExportedAvatar = (): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const targetW = 800;
          const targetH = 1000;
          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(sourceImage);
            return;
          }

          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(0, 0, targetW, targetH);

          ctx.save();
          ctx.translate(targetW / 2 + panX * 2, targetH / 2 + panY * 2);
          ctx.rotate((rotation * Math.PI) / 180);
          ctx.scale(zoom, zoom);

          const scaleRatio = Math.max(targetW / img.width, targetH / img.height);
          const drawW = img.width * scaleRatio;
          const drawH = img.height * scaleRatio;

          ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();

          const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
          resolve(dataUrl);
        } catch {
          resolve(sourceImage);
        }
      };
      img.onerror = () => resolve(sourceImage);
      img.src = sourceImage;
    });
  };

  const handleSaveAvatarAction = async () => {
    const finalImage = await generateExportedAvatar();
    onSaveAvatar(finalImage, lockOnSave);
    setAvatarSavedMsg(true);
    setTimeout(() => setAvatarSavedMsg(false), 2500);
  };

  /* ==========================================================================
     2. INTRO VIDEO STATE & HANDLERS
     ========================================================================== */
  const [introTitle, setIntroTitle] = useState(currentIntroData.title);
  const [introCategory, setIntroCategory] = useState(currentIntroData.category);
  const [introDescription, setIntroDescription] = useState(currentIntroData.description);
  const [introVideoUrl, setIntroVideoUrl] = useState(currentIntroData.videoUrl || '');
  const [introThumbnailUrl, setIntroThumbnailUrl] = useState(currentIntroData.thumbnailUrl || '');
  const [introDuration, setIntroDuration] = useState(currentIntroData.duration || '03:14');
  const [introSavedMsg, setIntroSavedMsg] = useState(false);

  const introVideoFileRef = useRef<HTMLInputElement>(null);
  const introThumbFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIntroTitle(currentIntroData.title);
      setIntroCategory(currentIntroData.category);
      setIntroDescription(currentIntroData.description);
      setIntroVideoUrl(currentIntroData.videoUrl || '');
      setIntroThumbnailUrl(currentIntroData.thumbnailUrl || '');
      setIntroDuration(currentIntroData.duration || '03:14');
      setIntroSavedMsg(false);
    }
  }, [isOpen, currentIntroData]);

  const handleIntroVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setIntroVideoUrl(blobUrl);

    // Auto-detect duration
    const tempVideo = document.createElement('video');
    tempVideo.preload = 'metadata';
    tempVideo.onloadedmetadata = () => {
      const durSec = Math.floor(tempVideo.duration);
      if (durSec && !isNaN(durSec)) {
        const mins = Math.floor(durSec / 60);
        const secs = durSec % 60;
        setIntroDuration(`${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`);
      }
    };
    tempVideo.src = blobUrl;
  };

  const handleIntroThumbFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setIntroThumbnailUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveIntroAction = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: IntroVideoData = {
      title: introTitle.trim() || DEFAULT_INTRO_VIDEO.title,
      category: introCategory.trim() || DEFAULT_INTRO_VIDEO.category,
      description: introDescription.trim() || DEFAULT_INTRO_VIDEO.description,
      views: currentIntroData.views || '63M+ Views',
      videoUrl: introVideoUrl.trim(),
      thumbnailUrl: introThumbnailUrl.trim() || DEFAULT_INTRO_VIDEO.thumbnailUrl,
      duration: introDuration.trim() || '03:14',
    };
    onSaveIntroData(updated);
    setIntroSavedMsg(true);
    setTimeout(() => setIntroSavedMsg(false), 2500);
  };

  const handleResetIntroDefaults = () => {
    setIntroTitle(DEFAULT_INTRO_VIDEO.title);
    setIntroCategory(DEFAULT_INTRO_VIDEO.category);
    setIntroDescription(DEFAULT_INTRO_VIDEO.description);
    setIntroVideoUrl('');
    setIntroThumbnailUrl(DEFAULT_INTRO_VIDEO.thumbnailUrl || '');
    setIntroDuration(DEFAULT_INTRO_VIDEO.duration || '03:14');
  };

  /* ==========================================================================
     3. SELECTED WORK PROJECTS STATE & HANDLERS
     ========================================================================== */
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [isAddingNewProject, setIsAddingNewProject] = useState<boolean>(false);
  const [projectForm, setProjectForm] = useState<Partial<ProjectItem>>({});
  const [projectSavedMsg, setProjectSavedMsg] = useState(false);
  const projectThumbFileRef = useRef<HTMLInputElement>(null);
  const projectVideoFileRef = useRef<HTMLInputElement>(null);

  const startEditProject = (project: ProjectItem) => {
    setIsAddingNewProject(false);
    setEditingProjectId(project.id);
    setProjectForm({ ...project });
  };

  const startAddNewProject = () => {
    setEditingProjectId(null);
    setIsAddingNewProject(true);
    setProjectForm({
      id: `project-${Date.now()}`,
      title: '',
      category: 'Gaming',
      creatorName: 'Creator Name',
      creatorSubs: '1.2M Subscribers',
      verified: true,
      duration: '10:00',
      views: '1.0M Views',
      description: 'Dynamic editing with high retention pacing and custom sound design.',
      thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
      videoUrl: '',
      retentionRate: '70%',
      timelineCuts: 180,
      sfxTracks: 32,
      hooksDuration: '0:05',
      highlightHook: 'Fast visual pattern interrupt',
    });
  };

  const handleSaveProjectForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title?.trim()) {
      alert('Please enter a project title');
      return;
    }

    const completeProject: ProjectItem = {
      id: projectForm.id || `project-${Date.now()}`,
      title: projectForm.title.trim(),
      category: (projectForm.category as ProjectItem['category']) || 'Gaming',
      creatorName: projectForm.creatorName?.trim() || 'Creator',
      creatorSubs: projectForm.creatorSubs?.trim() || '1.0M Subscribers',
      verified: projectForm.verified ?? true,
      duration: projectForm.duration?.trim() || '10:00',
      views: projectForm.views?.trim() || '1.0M Views',
      description: projectForm.description?.trim() || '',
      thumbnail: projectForm.thumbnail?.trim() || 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
      videoUrl: projectForm.videoUrl?.trim() || '',
      retentionRate: projectForm.retentionRate?.trim() || '70%',
      timelineCuts: projectForm.timelineCuts || 150,
      sfxTracks: projectForm.sfxTracks || 25,
      hooksDuration: projectForm.hooksDuration?.trim() || '0:05',
      highlightHook: projectForm.highlightHook?.trim() || '',
    };

    let updatedProjects: ProjectItem[];
    if (isAddingNewProject) {
      updatedProjects = [completeProject, ...projects];
    } else {
      updatedProjects = projects.map((p) => (p.id === completeProject.id ? completeProject : p));
    }

    onSaveProjects(updatedProjects);
    setEditingProjectId(null);
    setIsAddingNewProject(false);
    setProjectSavedMsg(true);
    setTimeout(() => setProjectSavedMsg(false), 2500);
  };

  const handleDeleteProject = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}" from Selected Work?`)) {
      const updated = projects.filter((p) => p.id !== id);
      onSaveProjects(updated);
      if (editingProjectId === id) {
        setEditingProjectId(null);
        setIsAddingNewProject(false);
      }
    }
  };

  const handleMoveProject = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const copy = [...projects];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;
    onSaveProjects(copy);
  };

  const handleResetAllProjects = () => {
    if (window.confirm('Reset all Selected Work videos to default showcase items?')) {
      onSaveProjects(DEFAULT_PROJECTS);
      setEditingProjectId(null);
      setIsAddingNewProject(false);
    }
  };

  const handleProjectThumbUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProjectForm((prev) => ({ ...prev, thumbnail: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProjectVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setProjectForm((prev) => ({ ...prev, videoUrl: blobUrl }));
  };

  /* ==========================================================================
     4. CLIENT REVIEWS MANAGEMENT STATE & HANDLERS
     ========================================================================== */
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [isAddingNewReview, setIsAddingNewReview] = useState(false);
  const [reviewSavedMsg, setReviewSavedMsg] = useState(false);
  const [reviewForm, setReviewForm] = useState<Partial<ClientReview>>({
    contractTitle: '',
    source: 'Upwork',
    rating: 5.0,
    quote: '',
    clientRole: 'Upwork Review',
    date: '',
    skills: ['Collaborative', 'Committed to Quality', 'Detail Oriented'],
  });
  const [reviewSkillsInput, setReviewSkillsInput] = useState('Collaborative, Committed to Quality, Detail Oriented');

  const startEditReview = (review: ClientReview) => {
    setEditingReviewId(review.id);
    setIsAddingNewReview(false);
    setReviewForm({ ...review });
    setReviewSkillsInput((review.skills || []).join(', '));
  };

  const startAddNewReview = () => {
    setIsAddingNewReview(true);
    setEditingReviewId(null);
    setReviewForm({
      id: `rev-${Date.now()}`,
      contractTitle: '',
      source: 'Upwork',
      rating: 5.0,
      verified: true,
      quote: '',
      clientRole: 'Upwork Review',
      date: '',
      skills: ['Collaborative', 'Committed to Quality'],
    });
    setReviewSkillsInput('Collaborative, Committed to Quality');
  };

  const handleSaveReviewForm = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedSkills = reviewSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const rawQuote = (reviewForm.quote || '').trim();
    const formattedQuote = rawQuote.startsWith('"') ? rawQuote : `"${rawQuote}"`;

    const reviewItem: ClientReview = {
      id: reviewForm.id || `rev-${Date.now()}`,
      contractTitle: reviewForm.contractTitle?.trim() || 'Upwork Video Editing Contract',
      source: reviewForm.source || 'Upwork',
      rating: Number(reviewForm.rating) || 5.0,
      verified: true,
      quote: formattedQuote,
      clientRole: reviewForm.clientRole?.trim() || undefined,
      date: reviewForm.date?.trim() || undefined,
      skills: parsedSkills.length ? parsedSkills : ['Committed to Quality'],
    };

    if (isAddingNewReview) {
      onSaveReviews([reviewItem, ...reviews]);
    } else if (editingReviewId) {
      onSaveReviews(reviews.map((r) => (r.id === editingReviewId ? reviewItem : r)));
    }

    setEditingReviewId(null);
    setIsAddingNewReview(false);
    setReviewSavedMsg(true);
    setTimeout(() => setReviewSavedMsg(false), 3000);
  };

  const handleDeleteReview = (id: string) => {
    onSaveReviews(reviews.filter((r) => r.id !== id));
    if (editingReviewId === id) setEditingReviewId(null);
  };

  const handleResetDefaultReviews = () => {
    onSaveReviews(DEFAULT_REVIEWS);
    setEditingReviewId(null);
    setIsAddingNewReview(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden">
        
        {/* Top Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between bg-neutral-50/70 dark:bg-neutral-900/90">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-xs font-bold" style={{ backgroundColor: '#0050d1' }}>
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black tracking-tight text-neutral-900 dark:text-white">
                  Owner Management Studio
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0050d1]/10 text-[#0050d1] border border-[#0050d1]/20">
                  Ctrl + Alt + Shift + C
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Full access to edit Profile Picture, Video Intro showreel, and Selected Work videos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Studio Content */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {/* Tab Navigation Bar */}
            <div className="px-5 sm:px-7 pt-3 bg-neutral-50/50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('projects');
                  setEditingProjectId(null);
                  setIsAddingNewProject(false);
                }}
                className={`pb-3 px-3.5 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'projects'
                    ? 'border-[#0050d1] text-[#0050d1]'
                    : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <Film className="w-4 h-4" />
                <span>Selected Work Videos</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                  {projects.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('intro')}
                className={`pb-3 px-3.5 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'intro'
                    ? 'border-[#0050d1] text-[#0050d1]'
                    : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Video Intro (Showreel)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('avatar')}
                className={`pb-3 px-3.5 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'avatar'
                    ? 'border-[#0050d1] text-[#0050d1]'
                    : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Profile Picture (Avatar)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('reviews');
                  setEditingReviewId(null);
                  setIsAddingNewReview(false);
                }}
                className={`pb-3 px-3.5 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'border-[#0050d1] text-[#0050d1]'
                    : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <Star className="w-4 h-4" />
                <span>Client Reviews</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                  {reviews.length}
                </span>
              </button>
            </div>

            {/* Tab Contents (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {/* ===============================================================
                  TAB 1: SELECTED WORK VIDEOS
                  =============================================================== */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  {/* Subheader and Action buttons */}
                  {!isAddingNewProject && !editingProjectId && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                      <div>
                        <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                          Showcase Projects Grid ({projects.length} videos)
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                          Edit titles, creators, categories, duration, views, thumbnails, and breakdown links.
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleResetAllProjects}
                          className="px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Reset Defaults</span>
                        </button>

                        <button
                          type="button"
                          onClick={startAddNewProject}
                          className="px-4 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm hover:brightness-110 cursor-pointer"
                          style={{ backgroundColor: '#0050d1' }}
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add New Video</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {projectSavedMsg && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Changes saved to Selected Work successfully!</span>
                    </div>
                  )}

                  {/* Project Form (Add or Edit) */}
                  {(isAddingNewProject || editingProjectId) ? (
                    <form onSubmit={handleSaveProjectForm} className="space-y-5 bg-neutral-50 dark:bg-neutral-800/40 p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-700/80">
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-700">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded-lg bg-[#0050d1]/10 text-[#0050d1]">
                            {isAddingNewProject ? <Plus className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                          </span>
                          <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                            {isAddingNewProject ? 'Add New Portfolio Project' : `Edit "${projectForm.title || 'Project'}"`}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingProjectId(null);
                            setIsAddingNewProject(false);
                          }}
                          className="text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Title */}
                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Video Title *
                          </label>
                          <input
                            type="text"
                            required
                            value={projectForm.title || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                            placeholder="e.g. 100 Days Hardcore Survival - Ep. 12"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        {/* Category */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Category
                          </label>
                          <select
                            value={projectForm.category || 'Gaming'}
                            onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value as ProjectItem['category'] })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Duration */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Duration
                          </label>
                          <input
                            type="text"
                            value={projectForm.duration || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, duration: e.target.value })}
                            placeholder="e.g. 19:28"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        {/* Creator Name */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Creator / Channel Name
                          </label>
                          <input
                            type="text"
                            value={projectForm.creatorName || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, creatorName: e.target.value })}
                            placeholder="e.g. ElectricEnzo"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        {/* Creator Subs */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Channel Subs / Badge
                          </label>
                          <input
                            type="text"
                            value={projectForm.creatorSubs || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, creatorSubs: e.target.value })}
                            placeholder="e.g. 3.79M Subscribers"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        {/* Views */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Views Count
                          </label>
                          <input
                            type="text"
                            value={projectForm.views || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, views: e.target.value })}
                            placeholder="e.g. 1.2M Views"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        {/* Retention Rate */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Retention Rate
                          </label>
                          <input
                            type="text"
                            value={projectForm.retentionRate || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, retentionRate: e.target.value })}
                            placeholder="e.g. 74.1%"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        {/* Thumbnail */}
                        <div className="sm:col-span-2 space-y-2">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center justify-between">
                            <span>Thumbnail Image</span>
                            <span className="text-[11px] text-neutral-400 font-normal">URL or File Upload</span>
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={projectForm.thumbnail || ''}
                              onChange={(e) => setProjectForm({ ...projectForm, thumbnail: e.target.value })}
                              placeholder="https://images.unsplash.com/... or paste image URL"
                              className="flex-1 px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                            />
                            <button
                              type="button"
                              onClick={() => projectThumbFileRef.current?.click()}
                              className="px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload File</span>
                            </button>
                            <input
                              ref={projectThumbFileRef}
                              type="file"
                              accept="image/*"
                              onChange={handleProjectThumbUpload}
                              className="hidden"
                            />
                          </div>
                          {projectForm.thumbnail && (
                            <div className="mt-2 relative w-32 aspect-16/10 rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-700">
                              <img src={projectForm.thumbnail} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>

                        {/* Video URL */}
                        <div className="sm:col-span-2 space-y-2">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center justify-between">
                            <span>Video Source</span>
                            <span className="text-[11px] text-neutral-400 font-normal">YouTube / MP4 URL or Local Video</span>
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={projectForm.videoUrl || ''}
                              onChange={(e) => setProjectForm({ ...projectForm, videoUrl: e.target.value })}
                              placeholder="e.g. https://www.youtube.com/watch?v=... or direct MP4 link"
                              className="flex-1 px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                            />
                            <button
                              type="button"
                              onClick={() => projectVideoFileRef.current?.click()}
                              className="px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload Video</span>
                            </button>
                            <input
                              ref={projectVideoFileRef}
                              type="file"
                              accept="video/*"
                              onChange={handleProjectVideoUpload}
                              className="hidden"
                            />
                          </div>
                        </div>

                        {/* Description */}
                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Description & Case Study Breakdown
                          </label>
                          <textarea
                            rows={3}
                            value={projectForm.description || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                            placeholder="Explain the pacing, style, transitions, retention strategy..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        {/* Breakdown Metrics */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Timeline Cuts
                          </label>
                          <input
                            type="number"
                            value={projectForm.timelineCuts || 150}
                            onChange={(e) => setProjectForm({ ...projectForm, timelineCuts: Number(e.target.value) })}
                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            SFX Tracks Count
                          </label>
                          <input
                            type="number"
                            value={projectForm.sfxTracks || 25}
                            onChange={(e) => setProjectForm({ ...projectForm, sfxTracks: Number(e.target.value) })}
                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs"
                          />
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProjectId(null);
                            setIsAddingNewProject(false);
                          }}
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md hover:brightness-110 cursor-pointer"
                          style={{ backgroundColor: '#0050d1' }}
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>{isAddingNewProject ? 'Add to Showcase' : 'Save Changes'}</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Project List Table / Grid */
                    <div className="grid grid-cols-1 gap-3">
                      {projects.map((p, index) => (
                        <div
                          key={p.id}
                          className="p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-800/40 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3.5 min-w-0 flex-1">
                            {/* Thumbnail */}
                            <div className="relative w-20 aspect-16/10 rounded-xl overflow-hidden bg-neutral-900 shrink-0 border border-neutral-200/80 dark:border-neutral-700">
                              <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover" />
                              <span className="absolute bottom-1 right-1 px-1 py-0.2 rounded text-[9px] font-mono font-bold bg-black/80 text-white">
                                {p.duration}
                              </span>
                            </div>

                            {/* Info */}
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300">
                                  {p.category}
                                </span>
                                <span className="text-xs text-neutral-500 font-medium truncate">
                                  {p.creatorName} • {p.views}
                                </span>
                              </div>
                              <h4 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white truncate">
                                {p.title}
                              </h4>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                            {/* Move Up */}
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => handleMoveProject(index, 'up')}
                              className="p-1.5 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-500 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                              title="Move Up"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>

                            {/* Move Down */}
                            <button
                              type="button"
                              disabled={index === projects.length - 1}
                              onClick={() => handleMoveProject(index, 'down')}
                              className="p-1.5 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-500 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                              title="Move Down"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>

                            {/* Edit */}
                            <button
                              type="button"
                              onClick={() => startEditProject(p)}
                              className="px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-[#0050d1] bg-white dark:bg-neutral-900 text-xs font-bold text-neutral-700 dark:text-neutral-200 hover:text-[#0050d1] flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3 h-3 text-[#0050d1]" />
                              <span>Edit</span>
                            </button>

                            {/* Delete */}
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(p.id, p.title)}
                              className="p-1.5 rounded-xl hover:bg-red-500/10 text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                              title="Delete project"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ===============================================================
                  TAB 2: VIDEO INTRO (SHOWREEL)
                  =============================================================== */}
              {activeTab === 'intro' && (
                <form onSubmit={handleSaveIntroAction} className="space-y-6 max-w-3xl mx-auto">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div>
                      <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                        Hero Intro Video & Showreel
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                        Controls the featured video in your hero section and showreel breakdown modal.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleResetIntroDefaults}
                      className="px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset Default</span>
                    </button>
                  </div>

                  {introSavedMsg && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Intro video details saved successfully!</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        Showreel Title
                      </label>
                      <input
                        type="text"
                        required
                        value={introTitle}
                        onChange={(e) => setIntroTitle(e.target.value)}
                        placeholder="e.g. Workflow Showreel & Editing Breakdown"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        Category Tag
                      </label>
                      <input
                        type="text"
                        value={introCategory}
                        onChange={(e) => setIntroCategory(e.target.value)}
                        placeholder="e.g. SHOWREEL & BREAKDOWN"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={introDuration}
                        onChange={(e) => setIntroDuration(e.target.value)}
                        placeholder="e.g. 03:14"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                      />
                    </div>

                    {/* Video File / Link */}
                    <div className="sm:col-span-2 space-y-2">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center justify-between">
                        <span>Video Source (File Upload or Web URL)</span>
                        <span className="text-[11px] text-neutral-400 font-normal">MP4, WebM, or YouTube</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={introVideoUrl}
                          onChange={(e) => setIntroVideoUrl(e.target.value)}
                          placeholder="Paste direct MP4 link or YouTube URL..."
                          className="flex-1 px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                        />
                        <button
                          type="button"
                          onClick={() => introVideoFileRef.current?.click()}
                          className="px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload MP4</span>
                        </button>
                        <input
                          ref={introVideoFileRef}
                          type="file"
                          accept="video/*"
                          onChange={handleIntroVideoFileUpload}
                          className="hidden"
                        />
                      </div>
                    </div>

                    {/* Thumbnail */}
                    <div className="sm:col-span-2 space-y-2">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center justify-between">
                        <span>Hero Video Thumbnail</span>
                        <span className="text-[11px] text-neutral-400 font-normal">High-res JPG / PNG</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={introThumbnailUrl}
                          onChange={(e) => setIntroThumbnailUrl(e.target.value)}
                          placeholder="Image web URL..."
                          className="flex-1 px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                        />
                        <button
                          type="button"
                          onClick={() => introThumbFileRef.current?.click()}
                          className="px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Image</span>
                        </button>
                        <input
                          ref={introThumbFileRef}
                          type="file"
                          accept="image/*"
                          onChange={handleIntroThumbFileUpload}
                          className="hidden"
                        />
                      </div>

                      {introThumbnailUrl && (
                        <div className="mt-2 relative w-48 aspect-16/10 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700">
                          <img src={introThumbnailUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        Description & Showreel Notes
                      </label>
                      <textarea
                        rows={3}
                        value={introDescription}
                        onChange={(e) => setIntroDescription(e.target.value)}
                        placeholder="Multi-cam pacing, sound design soundscapes, and retention-engineered visual hooks."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md hover:brightness-110 cursor-pointer"
                      style={{ backgroundColor: '#0050d1' }}
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Intro Showreel</span>
                    </button>
                  </div>
                </form>
              )}

              {/* ===============================================================
                  TAB 3: PROFILE PICTURE (AVATAR STUDIO)
                  =============================================================== */}
              {activeTab === 'avatar' && (
                <div className="space-y-6">
                  {/* Avatar Subtabs */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center gap-1.5 p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setAvatarTab('adjust')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          avatarTab === 'adjust'
                            ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-bold'
                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                        }`}
                      >
                        Adjust & Fit
                      </button>
                      <button
                        type="button"
                        onClick={() => setAvatarTab('upload')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          avatarTab === 'upload'
                            ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-bold'
                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                        }`}
                      >
                        Upload File
                      </button>
                      <button
                        type="button"
                        onClick={() => setAvatarTab('url')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          avatarTab === 'url'
                            ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-bold'
                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                        }`}
                      >
                        Web Link
                      </button>
                      <button
                        type="button"
                        onClick={() => setAvatarTab('presets')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          avatarTab === 'presets'
                            ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-bold'
                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                        }`}
                      >
                        Presets
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSourceImage(DEFAULT_AVATAR);
                          setZoom(1);
                          setPanX(0);
                          setPanY(0);
                          setRotation(0);
                        }}
                        className="px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Default Photo</span>
                      </button>
                    </div>
                  </div>

                  {avatarSavedMsg && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Profile picture updated successfully!</span>
                    </div>
                  )}

                  {/* Subtab Contents */}
                  {avatarTab === 'upload' && (
                    <div className="p-8 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-2xl text-center space-y-4 bg-neutral-50/50 dark:bg-neutral-800/20">
                      <div className="w-12 h-12 rounded-full bg-[#0050d1]/10 text-[#0050d1] flex items-center justify-center mx-auto">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                          Upload your photo from your computer
                        </h4>
                        <p className="text-xs text-neutral-500 mt-1">
                          Supports high-resolution PNG, JPG, or WebP. You can zoom and position after upload.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => avatarFileRef.current?.click()}
                        className="px-5 py-2.5 rounded-full text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm hover:brightness-110 cursor-pointer"
                        style={{ backgroundColor: '#0050d1' }}
                      >
                        <Upload className="w-4 h-4" />
                        <span>Choose Photo File</span>
                      </button>
                      <input
                        ref={avatarFileRef}
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarFileUpload}
                        className="hidden"
                      />
                    </div>
                  )}

                  {avatarTab === 'url' && (
                    <div className="space-y-4 max-w-lg mx-auto p-4 bg-neutral-50 dark:bg-neutral-800/30 rounded-2xl border border-neutral-200 dark:border-neutral-700">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        Paste Public Image URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          value={customAvatarUrl}
                          onChange={(e) => {
                            setCustomAvatarUrl(e.target.value);
                            setAvatarUrlError('');
                          }}
                          placeholder="https://images.unsplash.com/... or your CDN link"
                          className="flex-1 px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs text-neutral-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                        />
                        <button
                          type="button"
                          onClick={handleApplyAvatarUrl}
                          className="px-4 py-2.5 rounded-xl text-white text-xs font-bold shrink-0 transition-all shadow-xs hover:brightness-110 cursor-pointer"
                          style={{ backgroundColor: '#0050d1' }}
                        >
                          Apply Link
                        </button>
                      </div>
                      {avatarUrlError && (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {avatarUrlError}
                        </p>
                      )}
                    </div>
                  )}

                  {avatarTab === 'presets' && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {AVATAR_PRESETS.map((preset) => (
                        <div
                          key={preset.id}
                          onClick={() => {
                            setSourceImage(preset.url);
                            setZoom(1);
                            setPanX(0);
                            setPanY(0);
                            setRotation(0);
                            setAvatarTab('adjust');
                          }}
                          className="group p-2 rounded-2xl border border-neutral-200 dark:border-neutral-700 hover:border-[#0050d1] bg-white dark:bg-neutral-800 transition-all cursor-pointer"
                        >
                          <div className="aspect-square rounded-xl overflow-hidden mb-2 bg-neutral-900">
                            <img src={preset.url} alt={preset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          </div>
                          <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200 block truncate text-center">
                            {preset.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Adjust & Fit View (Interactive canvas + Sliders) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Left: Interactive Drag-to-Position Canvas */}
                    <div className="md:col-span-6 flex flex-col items-center">
                      <span className="text-xs font-semibold text-neutral-400 mb-2">
                        Drag to reposition • Scroll mouse to zoom
                      </span>
                      <div
                        onMouseDown={handleMouseDown}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onWheel={handleWheel}
                        className="relative w-64 h-80 rounded-3xl overflow-hidden border-2 border-dashed border-[#0050d1]/60 bg-amber-400 shadow-xl cursor-grab active:cursor-grabbing select-none"
                      >
                        <div
                          className="w-full h-full flex items-center justify-center transition-transform"
                          style={{
                            transform: `translate(${panX}px, ${panY}px) scale(${zoom}) rotate(${rotation}deg)`,
                            transformOrigin: 'center center',
                          }}
                        >
                          <img
                            src={sourceImage}
                            alt="Adjusting Avatar"
                            draggable={false}
                            className="w-full h-full object-cover pointer-events-none select-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right: Controls & Sliders */}
                    <div className="md:col-span-6 space-y-4">
                      {/* Zoom */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold text-neutral-700 dark:text-neutral-300">
                          <span className="flex items-center gap-1.5">
                            <ZoomIn className="w-3.5 h-3.5 text-[#0050d1]" />
                            Zoom / Scale
                          </span>
                          <span className="font-mono text-neutral-500">{Math.round(zoom * 100)}%</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="3"
                          step="0.05"
                          value={zoom}
                          onChange={(e) => setZoom(parseFloat(e.target.value))}
                          className="w-full accent-[#0050d1] cursor-pointer"
                        />
                      </div>

                      {/* Pan X */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold text-neutral-700 dark:text-neutral-300">
                          <span>Pan Horizontal (X)</span>
                          <span className="font-mono text-neutral-500">{panX}px</span>
                        </div>
                        <input
                          type="range"
                          min="-150"
                          max="150"
                          value={panX}
                          onChange={(e) => setPanX(parseInt(e.target.value))}
                          className="w-full accent-[#0050d1] cursor-pointer"
                        />
                      </div>

                      {/* Pan Y */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold text-neutral-700 dark:text-neutral-300">
                          <span>Pan Vertical (Y)</span>
                          <span className="font-mono text-neutral-500">{panY}px</span>
                        </div>
                        <input
                          type="range"
                          min="-150"
                          max="150"
                          value={panY}
                          onChange={(e) => setPanY(parseInt(e.target.value))}
                          className="w-full accent-[#0050d1] cursor-pointer"
                        />
                      </div>

                      {/* Rotate & Reset Buttons */}
                      <div className="flex items-center gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setRotation((prev) => (prev + 90) % 360)}
                          className="px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>Rotate 90° ({rotation}°)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setZoom(1);
                            setPanX(0);
                            setPanY(0);
                            setRotation(0);
                          }}
                          className="px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-500 transition-colors cursor-pointer"
                        >
                          Reset Sliders
                        </button>
                      </div>

                      {/* Visitor Lock Toggle */}
                      <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={lockOnSave}
                            onChange={(e) => setLockOnSave(e.target.checked)}
                            className="rounded accent-[#0050d1]"
                          />
                          <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                            Keep edit buttons hidden from visitors (re-open with Ctrl+Alt+Shift+C)
                          </span>
                        </label>
                      </div>

                      {/* Save Avatar Button */}
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleSaveAvatarAction}
                          className="w-full py-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md hover:brightness-110 cursor-pointer"
                          style={{ backgroundColor: '#0050d1' }}
                        >
                          <Save className="w-4 h-4" />
                          <span>Save & Apply Profile Picture</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ===============================================================
                  TAB 4: CLIENT REVIEWS
                  =============================================================== */}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {!isAddingNewReview && !editingReviewId && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                      <div>
                        <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                          Verified Client Reviews ({reviews.length})
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                          Manage real Upwork client reviews shown in your portfolio (prices are never displayed).
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleResetDefaultReviews}
                          className="px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Reset Defaults</span>
                        </button>

                        <button
                          type="button"
                          onClick={startAddNewReview}
                          className="px-4 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm hover:brightness-110 cursor-pointer"
                          style={{ backgroundColor: '#0050d1' }}
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Upwork Review</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {reviewSavedMsg && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Review saved successfully!</span>
                    </div>
                  )}

                  {(isAddingNewReview || editingReviewId) ? (
                    <form onSubmit={handleSaveReviewForm} className="space-y-4 bg-neutral-50 dark:bg-neutral-800/40 p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-700/80">
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-700">
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                          {isAddingNewReview ? 'Add Upwork Client Review' : 'Edit Upwork Client Review'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingReviewId(null);
                            setIsAddingNewReview(false);
                          }}
                          className="text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Contract Title *
                          </label>
                          <input
                            type="text"
                            required
                            value={reviewForm.contractTitle || ''}
                            onChange={(e) => setReviewForm({ ...reviewForm, contractTitle: e.target.value })}
                            placeholder="e.g. Faceless Documentary/Storytelling Video Editor"
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Platform Source
                          </label>
                          <select
                            value={reviewForm.source || 'Upwork'}
                            onChange={(e) => setReviewForm({ ...reviewForm, source: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          >
                            <option value="Upwork">Upwork</option>
                            <option value="Direct Client">Direct Client</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Rating (1.0 - 5.0)
                          </label>
                          <input
                            type="number"
                            step="0.1"
                            min="1"
                            max="5"
                            value={reviewForm.rating ?? 5.0}
                            onChange={(e) => setReviewForm({ ...reviewForm, rating: parseFloat(e.target.value) })}
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Label (Optional)
                          </label>
                          <input
                            type="text"
                            value={reviewForm.clientRole || ''}
                            onChange={(e) => setReviewForm({ ...reviewForm, clientRole: e.target.value })}
                            placeholder="Upwork Review"
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Date (Optional)
                          </label>
                          <input
                            type="text"
                            value={reviewForm.date || ''}
                            onChange={(e) => setReviewForm({ ...reviewForm, date: e.target.value })}
                            placeholder="e.g. Aug 7, 2026 - Aug 11, 2026"
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Client Review Quote *
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={reviewForm.quote || ''}
                            onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })}
                            placeholder="Paste exact feedback from Upwork..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Endorsed Skills (Comma separated)
                          </label>
                          <input
                            type="text"
                            value={reviewSkillsInput}
                            onChange={(e) => setReviewSkillsInput(e.target.value)}
                            placeholder="Collaborative, Committed to Quality, Detail Oriented"
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0050d1]"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 shadow-md hover:brightness-110 cursor-pointer"
                          style={{ backgroundColor: '#0050d1' }}
                        >
                          <Save className="w-4 h-4" />
                          <span>Save Review</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      {reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-[#0050d1]/10 text-[#0050d1]">
                                {rev.source || 'Upwork'}
                              </span>
                              <span className="text-xs font-bold text-amber-500">
                                ★ {rev.rating.toFixed(1)}
                              </span>
                              {rev.date && (
                                <span className="text-[11px] text-neutral-400">{rev.date}</span>
                              )}
                            </div>
                            <h4 className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                              {rev.contractTitle}
                            </h4>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 italic line-clamp-2">
                              {rev.quote}
                            </p>
                            {rev.reviewUrl && (
                              <a
                                href={rev.reviewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0050d1] hover:underline pt-1"
                              >
                                <span className="truncate max-w-xs">{rev.reviewUrl}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => startEditReview(rev)}
                              className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 cursor-pointer"
                              title="Edit Review"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-red-50 dark:hover:bg-red-950/40 text-red-500 cursor-pointer"
                              title="Delete Review"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
      </div>
    </div>
  );
};
