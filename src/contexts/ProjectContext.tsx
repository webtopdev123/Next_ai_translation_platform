'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';
export interface ReferenceFile {
  size: number;
  sourceLanguage: string;
  targetLanguages: string[];
  gs_url: string;
  content_type: string;
  name: string;
  path: string;
  updated_at?: string;
}

export interface SpecialInstructions {
  id?: string;
  text: string;
  name: string;
  targetLanguage: string;
  updated_at?: string;
  created_at?: string;
}

export interface TranslationMemoryFile {
  size: number;
  sourceLanguage: string;
  targetLanguages: string[];
  threshold: number;
  write: boolean;
  disable: boolean;
  gs_url: string;
  content_type: string;
  name: string;
  path: string;
  updated_at?: string;
}

export interface DocumentFile {
  selected: boolean;
  size: number;
  sourceLanguage: string;
  targetLanguages: string[];
  gs_url: string;
  content_type: string;
  name: string;
  path: string;
  updated_at?: string;
  progress: number;
  status: 'New' | 'In Progress' | 'Invoiced' | 'Cancelled' | 'Finished' | 'On hold';
  assignee: string;
}

export interface GlossaryFile {
  size: number;
  sourceLanguage: string;
  targetLanguages: string[];
  gs_url: string;
  content_type: string;
  name: string;
  path: string;
  updated_at?: string;
}

export interface ProjectFiles {
  documents: DocumentFile[];
  translationMemories: TranslationMemoryFile[];
  glossaries: GlossaryFile[];
  referenceFiles: ReferenceFile[];
}

// Define Project interface based on the existing structure
export interface Project {
  projectId: string;
  projectName: string;
  progress: number;
  status: 'New' | 'In Progress' | 'Invoiced' | 'Cancelled' | 'Finished' | 'On hold';
  assignee: string;
  price: number;
  currency: string;
  description: string;
  startDate: string;
  dueDate: string;
  domain: string;
  sourceLanguage: string;
  targetLanguages: string[];
  files: ProjectFiles;
  specialInstructions: SpecialInstructions[];
  selected?: boolean;
  created_at?: string;
  updated_at?: string;
}


type UploadTranslationMemoriesResponse = {
  projectId: string;
  translationMemories: TranslationMemoryFile[]; // adjust type if it's not string[]
  addedCount: number;
  total: number;
};

type UploadGlossariesResponse = {
  projectId: string;
  glossaries: GlossaryFile[]; // adjust type if it's not string[]
  addedCount: number;
  total: number;
};

type UploadReferenceFilesResponse = {
  projectId: string;
  referenceFiles: ReferenceFile[]; // adjust type if it's not string[]
  addedCount: number;
  total: number;
};

type UploadSpecialInstructionsResponse = {
  projectId: string;
  createdCount: number;
  items: SpecialInstructions[]; // the newly created items
  allItemsCount: number;
};


// Define API request/response interfaces
export interface ProjectCreateRequest {
  meta: string;
  documents: File[];
  translation_memories: File[];
  glossaries: File[];
  reference_files: File[];
  special_instructions: File[];
}

export interface ProjectUpdateRequest {
  id: string;
  name?: string;
  description?: string;
  domain?: string;
  due?: string;
  assignees?: string;
  cost?: string;
  progress?: number;
  status?: Project['status'];
}

export interface ProjectApiResponse {
  success: boolean;
  items?: Project | Project[];
  error?: string;
  message?: string;
}

// Define context type
interface ProjectContextType {
  // State
  projects: Project[];
  loading: boolean;
  error: string | null;
  selectedProjects: string[];
  
  // Actions
  fetchProjects: () => Promise<void>;
  createProject: (projectData: ProjectCreateRequest | FormData) => Promise<Project>;
  updateProject: (projectData: ProjectUpdateRequest) => Promise<Project>;
  deleteProject: (projectId: string) => Promise<void>;
  deleteProjects: (projectIds: string[]) => Promise<void>;
  
  // Selection management
  selectProject: (projectId: string, selected: boolean) => void;
  selectAllProjects: (selected: boolean) => void;
  clearSelection: () => void;
  
  // Filtering and search
  getProjectsByStatus: (status: Project['status'] | Project['status'][]) => Project[];
  searchProjects: (query: string) => Project[];
  
  // Utility functions
  getProjectById: (id: string) => Project | undefined;
  refreshProjects: () => Promise<void>;
  
  // File management APIs
  uploadTranslationMemories: (projectId: string, files: File[], replace?: boolean) => Promise<UploadTranslationMemoriesResponse>;
  deleteTranslationMemories: (projectId: string, filePaths: string[]) => Promise<{projectId: string, deletedCount: number, notFound: string[], translationMemories: TranslationMemoryFile[]}>;
  uploadGlossaries: (projectId: string, files: File[], replace?: boolean) => Promise<UploadGlossariesResponse>;
  deleteGlossaries: (projectId: string, filePaths: string[]) => Promise<{projectId: string, deletedCount: number, notFound: string[], glossaries: GlossaryFile[]}>;
  uploadReferenceFiles: (projectId: string, files: File[], replace?: boolean) => Promise<UploadReferenceFilesResponse>;
  deleteReferenceFiles: (projectId: string, filePaths: string[]) => Promise<{projectId: string, deletedCount: number, notFound: string[], referenceFiles: ReferenceFile[]}>;
  uploadSpecialInstructions: (projectId: string, text: string, name: string, targetLanguages: string, replace?: boolean) => Promise<UploadSpecialInstructionsResponse>;
  deleteSpecialInstructions: (projectId: string, ids: string[]) => Promise<{projectId: string, deletedCount: number, notFound: string[], items: SpecialInstructions[]}>;
  
  // Download APIs
  downloadFile: (projectId: string, filePath: string, filename?: string) => Promise<void>;
  downloadSelectedFiles: (projectId: string, filePaths: string[]) => Promise<void>;
  getDownloadUrl: (projectId: string, filePath: string, filename?: string) => Promise<string>;
}

const ProjectContext = createContext<ProjectContextType>({
  projects: [],
  loading: false,
  error: null,
  selectedProjects: [],
  fetchProjects: async () => { throw new Error('ProjectContext not initialized'); },
  createProject: async () => { throw new Error('ProjectContext not initialized'); },
  updateProject: async () => { throw new Error('ProjectContext not initialized'); },
  deleteProject: async () => { throw new Error('ProjectContext not initialized'); },
  deleteProjects: async () => { throw new Error('ProjectContext not initialized'); },
  selectProject: () => { throw new Error('ProjectContext not initialized'); },
  selectAllProjects: () => { throw new Error('ProjectContext not initialized'); },
  clearSelection: () => { throw new Error('ProjectContext not initialized'); },
  getProjectsByStatus: () => [],
  searchProjects: () => [],
  getProjectById: () => undefined,
  refreshProjects: async () => { throw new Error('ProjectContext not initialized'); },
  uploadTranslationMemories: async () => { throw new Error('ProjectContext not initialized'); },
  deleteTranslationMemories: async () => { throw new Error('ProjectContext not initialized'); },
  uploadGlossaries: async () => { throw new Error('ProjectContext not initialized'); },
  deleteGlossaries: async () => { throw new Error('ProjectContext not initialized'); },
  uploadReferenceFiles: async () => { throw new Error('ProjectContext not initialized'); },
  deleteReferenceFiles: async () => { throw new Error('ProjectContext not initialized'); },
  uploadSpecialInstructions: async () => { throw new Error('ProjectContext not initialized'); },
  deleteSpecialInstructions: async () => { throw new Error('ProjectContext not initialized'); },
  downloadFile: async () => { throw new Error('ProjectContext not initialized'); },
  downloadSelectedFiles: async () => { throw new Error('ProjectContext not initialized'); },
  getDownloadUrl: async () => { throw new Error('ProjectContext not initialized'); },
});

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

// API service functions
const projectApi = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8001',
  
  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const config: RequestInit = {
      credentials: 'include',
      headers: {
        ...options.headers,
      },
      ...options,
    };

    // If headers is an empty object (for FormData), don't set Content-Type
    if (options.headers && Object.keys(options.headers).length === 0) {
      delete config.headers;
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || `HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  },

  async getProjects(): Promise<Project[]> {
    const response = await this.request<ProjectApiResponse>('/projects');
    return response.items as Project[] || [];
  },

  async createProject(projectData: ProjectCreateRequest | FormData): Promise<Project> {
    
    // Check if projectData is FormData
    const isFormData = projectData instanceof FormData;
    
    const response = await this.request<Project>('/projects', {
      method: 'POST',
      body: isFormData ? projectData : JSON.stringify(projectData),
      headers: isFormData ? {} : { 'Content-Type': 'application/json' }, // Don't set Content-Type for FormData
    });
    return response;
  },

  async updateProject(projectData: ProjectUpdateRequest): Promise<Project> {
    const { id, ...updateData } = projectData;
    const response = await this.request<ProjectApiResponse>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
    return response.items as Project;
  },

  async deleteProject(projectId: string): Promise<void> {
    await this.request(`/projects/${projectId}`, {
      method: 'DELETE',
    });
  },

  async deleteProjects(projectIds: string[]): Promise<void> {
    await this.request('/projects/bulk-delete', {
      method: 'DELETE',
      body: JSON.stringify({ projectIds }),
    });
  },

  // async getProjectById(projectId: string): Promise<Project> {
  //   const response = await this.request<Project>(`/projects/${projectId}`);
  //   return response as Project;
  // },

  async getDownloadUrl(projectId: string, filePath: string, filename?: string): Promise<string> {
    const params = new URLSearchParams({
      path: filePath,
      expires: '3600', // 1 hour
      redirect: 'false'
    });
    
    if (filename) {
      params.append('filename', filename);
    }

    const response = await this.request<{ url: string }>(`/projects/${projectId}/files/url?${params}`);
    return response.url;
  },

  async downloadFile(projectId: string, filePath: string, filename?: string): Promise<void> {
    try {
      const downloadUrl = await this.getDownloadUrl(projectId, filePath, filename);
      
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || filePath.split('/').pop() || 'download';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      throw error;
    }
  },

  async downloadSelectedFiles(projectId: string, filePaths: string[]): Promise<void> {
    try {
      // Download files one by one
      for (let i = 0; i < filePaths.length; i++) {
        const filePath = filePaths[i];
        console.log(`Downloading file ${i + 1}/${filePaths.length}: ${filePath}`);
        await this.downloadFile(projectId, filePath);
        // Add a small delay between downloads to avoid overwhelming the browser
        if (i < filePaths.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
    } catch (error) {
      console.error('Bulk download failed:', error);
      throw error;
    }
  },
};

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  
  // Get user from AuthContext to check authentication status
  const { user } = useAuth();

  // Fetch projects from API
  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const fetchedProjects = await projectApi.getProjects();
      setProjects(fetchedProjects);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch projects';
      setError(errorMessage);
      console.error('Failed to fetch projects:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new project
  const createProject = useCallback(async (projectData: ProjectCreateRequest | FormData): Promise<Project> => {
    setLoading(true);
    setError(null);
    
    try {
      const newProject = await projectApi.createProject(projectData);
      setProjects(prev => [newProject, ...prev]);
      return newProject;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create project';
      setError(errorMessage);
      console.error('Failed to create project:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update an existing project
  const updateProject = useCallback(async (projectData: ProjectUpdateRequest): Promise<Project> => {
    setLoading(true);
    setError(null);
    
    try {
      const updatedProject = await projectApi.updateProject(projectData);
      setProjects(prev => 
        prev.map(project => 
          project.projectId === projectData.id ? updatedProject : project
        )
      );
      return updatedProject;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update project';
      setError(errorMessage);
      console.error('Failed to update project:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete a single project
  const deleteProject = useCallback(async (projectId: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      await projectApi.deleteProject(projectId);
      setProjects(prev => prev.filter(project => project.projectId !== projectId));
      setSelectedProjects(prev => prev.filter(id => id !== projectId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete project';
      setError(errorMessage);
      console.error('Failed to delete project:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete multiple projects
  const deleteProjects = useCallback(async (projectIds: string[]): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      await projectApi.deleteProjects(projectIds);
      setProjects(prev => prev.filter(project => !projectIds.includes(project.projectId)));
      setSelectedProjects(prev => prev.filter(id => !projectIds.includes(id)));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete projects';
      setError(errorMessage);
      console.error('Failed to delete projects:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Selection management
  const selectProject = useCallback((projectId: string, selected: boolean) => {
    setSelectedProjects(prev => {
      if (selected) {
        return prev.includes(projectId) ? prev : [...prev, projectId];
      } else {
        return prev.filter(id => id !== projectId);
      }
    });
  }, []);

  const selectAllProjects = useCallback((selected: boolean) => {
    if (selected) {
      setSelectedProjects(projects.map(project => project.projectId));
    } else {
      setSelectedProjects([]);
    }
  }, [projects]);

  const clearSelection = useCallback(() => {
    setSelectedProjects([]);
  }, []);

  // Filtering and search functions
  const getProjectsByStatus = useCallback((status: Project['status'] | Project['status'][]) => {
    const statusArray = Array.isArray(status) ? status : [status];
    return projects.filter(project => statusArray.includes(project.status));
  }, [projects]);

  const searchProjects = useCallback((query: string) => {
    if (!query.trim()) return projects;
    
    const lowercaseQuery = query.toLowerCase();
    return projects.filter(project => 
      project.projectName.toLowerCase().includes(lowercaseQuery) ||
      project.description.toLowerCase().includes(lowercaseQuery) ||
      project.domain.toLowerCase().includes(lowercaseQuery) 
     
    );
  }, [projects]);

  // Utility functions
  const getProjectById = useCallback((id: string) => {
    return projects.find(project => project.projectId === id);
  }, [projects]);

  const refreshProjects = useCallback(async () => {
    await fetchProjects();
  }, [fetchProjects]);

  // Load projects only when user is authenticated
  useEffect(() => {
    if (user) {
      fetchProjects();
    } else {
      // Clear projects when user logs out
      setProjects([]);
      setError(null);
    }
  }, [user, fetchProjects]);

  // File management functions
  const uploadTranslationMemories = useCallback(async (projectId: string, files: File[], replace: boolean = false) => {
    const formData = new FormData();
    files.forEach(file => formData.append('tms', file));
    formData.append('replace', replace.toString());
    
    return await projectApi.request<UploadTranslationMemoriesResponse>(`/projects/${projectId}/tms`, {
      method: 'POST',
      body: formData,
    });
  }, []);

  const deleteTranslationMemories = useCallback(async (projectId: string, filePaths: string[]) => {
    const payload = {
      paths: filePaths
    };
    
    console.log('Sending delete request for TMs:', {
      projectId,
      payload,
      url: `/projects/${projectId}/tms?delete_blobs=true`
    });
    
    const response = await projectApi.request<{projectId: string, deletedCount: number, notFound: string[], translationMemories: TranslationMemoryFile[]}>(`/projects/${projectId}/tms?delete_blobs=true`, {
      method: 'DELETE',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });
    
    console.log('Delete TMs API response:', response);
    return response;
  }, []);

  const uploadGlossaries = useCallback(async (projectId: string, files: File[], replace: boolean = false) => {
    const formData = new FormData();
    files.forEach(file => formData.append('glossaries', file));
    formData.append('replace', replace.toString());
    
    return await projectApi.request<UploadGlossariesResponse>(`/projects/${projectId}/glossaries`, {
      method: 'POST',
      body: formData,
    });
  }, []);

  const deleteGlossaries = useCallback(async (projectId: string, filePaths: string[]) => {
    const payload = {
      paths: filePaths
    };
    
    return await projectApi.request<{projectId: string, deletedCount: number, notFound: string[], glossaries: GlossaryFile[]}>(`/projects/${projectId}/glossaries?delete_blobs=true`, {
      method: 'DELETE',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });
  }, []);

  const uploadReferenceFiles = useCallback(async (projectId: string, files: File[], replace: boolean = false) => {
    const formData = new FormData();
    files.forEach(file => formData.append('reference_files', file));
    formData.append('replace', replace.toString());
    
    return await projectApi.request<UploadReferenceFilesResponse>(`/projects/${projectId}/reference-files`, {
      method: 'POST',
      body: formData,
    });
  }, []);

  const deleteReferenceFiles = useCallback(async (projectId: string, filePaths: string[]) => {
    const payload = {
      paths: filePaths
    };
    
    return await projectApi.request<{projectId: string, deletedCount: number, notFound: string[], referenceFiles: ReferenceFile[]}>(`/projects/${projectId}/reference-files?delete_blobs=true`, {
      method: 'DELETE',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });
  }, []);

  const uploadSpecialInstructions = useCallback(async (projectId: string, text: string, name: string, targetLanguages: string ) => {
    const payload = {
      items: [{
        name: name,
        text: text,
        targetLanguage: targetLanguages
      }]
    };

    console.log("------payload------", JSON.stringify(payload));
    
    return await projectApi.request<UploadSpecialInstructionsResponse>(`/projects/${projectId}/special-instructions`, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });
  }, []);

  const deleteSpecialInstructions = useCallback(async (projectId: string, ids: string[]) => {
    const payload = {
      ids: ids
    };
    
    return await projectApi.request<{projectId: string, deletedCount: number, notFound: string[], items: SpecialInstructions[]}>(`/projects/${projectId}/special-instructions`, {
      method: 'DELETE',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });
  }, []);

  // Download functions
  const downloadFile = useCallback(async (projectId: string, filePath: string, filename?: string) => {
    try {
      await projectApi.downloadFile(projectId, filePath, filename);
    } catch (error) {
      console.error('Download failed:', error);
      throw error;
    }
  }, []);

  const downloadSelectedFiles = useCallback(async (projectId: string, filePaths: string[]) => {
    try {
      await projectApi.downloadSelectedFiles(projectId, filePaths);
    } catch (error) {
      console.error('Bulk download failed:', error);
      throw error;
    }
  }, []);

  const getDownloadUrl = useCallback(async (projectId: string, filePath: string, filename?: string) => {
    try {
      return await projectApi.getDownloadUrl(projectId, filePath, filename);
    } catch (error) {
      console.error('Get download URL failed:', error);
      throw error;
    }
  }, []);

  const value: ProjectContextType = {
    projects,
    loading,
    error,
    selectedProjects,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
    deleteProjects,
    selectProject,
    selectAllProjects,
    clearSelection,
    getProjectsByStatus,
    searchProjects,
    getProjectById,
    refreshProjects,
    uploadTranslationMemories,
    deleteTranslationMemories,
    uploadGlossaries,
    deleteGlossaries,
    uploadReferenceFiles,
    deleteReferenceFiles,
    uploadSpecialInstructions,
    deleteSpecialInstructions,
    downloadFile,
    downloadSelectedFiles,
    getDownloadUrl,
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};