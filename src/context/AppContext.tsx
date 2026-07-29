'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, dictionary, Translations } from '@/lib/i18n';
import { AIAnalysisResult, runAIDetection } from '@/lib/aiEngine';
import { FORUM_POSTS, ForumPost, CROPS_DATA } from '@/lib/mockData';

export type UserRole = 'FARMER' | 'EXPERT' | 'ADMIN';

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  location: string;
  avatar: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'DISEASE_ALERT' | 'EXPERT_REPLY' | 'WEATHER_WARNING' | 'SYSTEM';
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  isLoggedIn: boolean;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
  detectionHistory: AIAnalysisResult[];
  addDetection: (result: AIAnalysisResult) => void;
  verifyDetection: (id: string, correctedDisease?: string, expertNotes?: string) => void;
  forumPosts: ForumPost[];
  addForumPost: (title: string, crop: string, category: ForumPost['category'], content: string, image?: string) => void;
  addComment: (postId: string, commentText: string) => void;
  toggleLikePost: (postId: string) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

const defaultUser: UserProfile = {
  name: 'Rajesh Patel',
  email: 'farmer.rajesh@crophealth.agri',
  role: 'FARMER',
  phone: '+91 98765 43210',
  location: 'Anantapur, Andhra Pradesh',
  avatar: '👨‍🌾'
};

const initialNotifications: AppNotification[] = [
  {
    id: 'n1',
    title: 'High Humidity Weather Risk Alert',
    message: 'Monsoon humidity level reached 88%. High risk of Tomato Late Blight. Apply preventive bio-fungicide spray.',
    time: '30 mins ago',
    read: false,
    type: 'WEATHER_WARNING'
  },
  {
    id: 'n2',
    title: 'Expert Answer Received',
    message: 'Dr. Suresh Kumar replied to your post regarding Tomato leaf chlorosis.',
    time: '2 hours ago',
    read: false,
    type: 'EXPERT_REPLY'
  },
  {
    id: 'n3',
    title: 'New Government Scheme Notification',
    message: 'PM Fasal Bima Yojana registration opened for Rabi season crops in your district.',
    time: '1 day ago',
    read: true,
    type: 'SYSTEM'
  }
];

const initialHistory: AIAnalysisResult[] = [
  {
    id: 'scan-init-1',
    crop: 'Tomato',
    cropScientificName: 'Solanum lycopersicum',
    disease: 'Late Blight',
    diseaseScientificName: 'Phytophthora infestans',
    isHealthy: false,
    confidence: 98.6,
    severity: 'High',
    imageUrl: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    timestamp: '2026-07-28, 10:30 AM',
    infectedRegions: [{ x: 30, y: 40, width: 30, height: 30, intensity: 0.9 }],
    symptoms: ['Irregular water-soaked dark green lesions', 'White downy mold on underside of leaves'],
    causes: ['High humidity (>90%)', 'Leaf wetness > 10 hours'],
    organicTreatment: ['Spray Copper Octanoate (1%) every 5-7 days', 'Apply Neem oil + Trichoderma viride biopesticide'],
    chemicalTreatment: ['Spray Ridomil Gold MZ (Metalaxyl 8% + Mancozeb 64%) @ 2g/L water'],
    recommendedPesticides: ['Ridomil Gold MZ', 'Kocide 3000'],
    fertilizers: ['Calcium Nitrate foliar spray to strengthen leaf walls'],
    prevention: ['Wide crop row spacing (60cm)', 'Drip irrigation instead of sprinklers'],
    recoveryTime: '10 - 14 Days',
    expertVerified: true,
    expertNotes: 'Diagnosis confirmed by Dr. Suresh Kumar on July 28.'
  },
  {
    id: 'scan-init-2',
    crop: 'Corn (Maize)',
    cropScientificName: 'Zea mays',
    disease: 'Common Rust',
    diseaseScientificName: 'Puccinia sorghi',
    isHealthy: false,
    confidence: 96.8,
    severity: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
    timestamp: '2026-07-25, 03:15 PM',
    infectedRegions: [{ x: 45, y: 35, width: 25, height: 25, intensity: 0.7 }],
    symptoms: ['Oval powdery golden-brown pustules on both leaf sides'],
    causes: ['Cool temperatures (16-22°C) with dew'],
    organicTreatment: ['Spray wettable sulfur @ 3g/L'],
    chemicalTreatment: ['Spray Headline AMP @ 1ml/L'],
    recommendedPesticides: ['Headline AMP', 'Tilt 250 EC'],
    fertilizers: ['Muriate of Potash (MOP) to build stress tolerance'],
    prevention: ['Plant rust-resistant seed hybrids'],
    recoveryTime: '7 - 10 Days',
    expertVerified: false
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [role, setRole] = useState<UserRole>('FARMER');
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [detectionHistory, setDetectionHistory] = useState<AIAnalysisResult[]>(initialHistory);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(FORUM_POSTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(initialNotifications);

  useEffect(() => {
    // Sync dark mode class on html tag
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const login = (email: string, userRole: UserRole) => {
    setIsLoggedIn(true);
    setRole(userRole);
    if (userRole === 'FARMER') {
      setUser({
        name: 'Rajesh Patel',
        email,
        role: 'FARMER',
        phone: '+91 98765 43210',
        location: 'Anantapur, Andhra Pradesh',
        avatar: '👨‍🌾'
      });
    } else if (userRole === 'EXPERT') {
      setUser({
        name: 'Dr. Suresh Kumar',
        email,
        role: 'EXPERT',
        phone: '+91 94433 22110',
        location: 'ICAR Agricultural Research Institute',
        avatar: '👨‍🔬'
      });
    } else {
      setUser({
        name: 'Admin Director',
        email,
        role: 'ADMIN',
        phone: '+91 91100 00999',
        location: 'Headquarters System Control',
        avatar: '🛡️'
      });
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const addDetection = (result: AIAnalysisResult) => {
    setDetectionHistory((prev) => [result, ...prev]);
    // Also trigger notification
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: `AI Diagnosis Complete: ${result.disease}`,
      message: `Scanned ${result.crop} leaf with ${result.confidence}% confidence. Severity: ${result.severity}.`,
      time: 'Just now',
      read: false,
      type: 'DISEASE_ALERT'
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const verifyDetection = (id: string, correctedDisease?: string, expertNotes?: string) => {
    setDetectionHistory((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            disease: correctedDisease || item.disease,
            expertVerified: true,
            expertNotes: expertNotes || 'Verified by Agriculture Expert.'
          };
        }
        return item;
      })
    );
  };

  const addForumPost = (
    title: string,
    crop: string,
    category: ForumPost['category'],
    content: string,
    image?: string
  ) => {
    const newPost: ForumPost = {
      id: `post-${Date.now()}`,
      author: user.name,
      authorRole: user.role === 'EXPERT' ? 'Agriculture Expert' : user.role === 'ADMIN' ? 'Admin' : 'Farmer',
      authorAvatar: user.avatar,
      title,
      crop,
      category,
      content,
      image,
      date: 'Just now',
      likes: 0,
      commentsCount: 0,
      comments: []
    };
    setForumPosts((prev) => [newPost, ...prev]);
  };

  const addComment = (postId: string, commentText: string) => {
    setForumPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const newComment = {
            id: `c-${Date.now()}`,
            author: user.name,
            authorRole: (user.role === 'EXPERT' ? 'Agriculture Expert' : user.role === 'ADMIN' ? 'Admin' : 'Farmer') as 'Farmer' | 'Agriculture Expert' | 'Admin',
            text: commentText,
            date: 'Just now',
            isVerifiedExpert: user.role === 'EXPERT'
          };
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
            comments: [...p.comments, newComment]
          };
        }
        return p;
      })
    );
  };

  const toggleLikePost = (postId: string) => {
    setForumPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return { ...p, likes: p.likes + 1 };
        }
        return p;
      })
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t: dictionary[language],
        theme,
        toggleTheme,
        role,
        setRole,
        user,
        setUser,
        isLoggedIn,
        login,
        logout,
        detectionHistory,
        addDetection,
        verifyDetection,
        forumPosts,
        addForumPost,
        addComment,
        toggleLikePost,
        notifications,
        markNotificationRead,
        clearNotifications
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
