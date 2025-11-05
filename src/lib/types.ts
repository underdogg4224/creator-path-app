/**
 * Core type definitions for Creator Path App
 */

// Node types for different milestone categories
export type NodeType = 'milestone' | 'goal' | 'insight' | 'blocker' | 'achievement';

// View modes for path visualization
export type ViewMode = 'timeline' | 'graph' | 'kanban' | 'calendar';

// Position for node placement
export interface Position {
  x: number;
  y: number;
}

// Individual node in a creator path
export interface PathNode {
  id: string;
  title: string;
  description: string;
  type: NodeType;
  position: Position;
  date?: Date;
  completed: boolean;
  tags?: string[];
  metadata?: Record<string, any>;
  color?: string;
}

// Connection between two nodes
export interface PathConnection {
  id: string;
  sourceId: string;
  targetId: string;
  label?: string;
  type?: 'leads-to' | 'depends-on' | 'inspires' | 'blocks';
}

// Complete path object
export interface Path {
  id: string;
  title: string;
  description: string;
  nodes: PathNode[];
  connections: PathConnection[];
  createdAt: Date;
  updatedAt: Date;
  userId?: string;
  isPublic: boolean;
  tags?: string[];
  viewMode?: ViewMode;
}

// Form data for creating/editing a path
export interface PathFormData {
  title: string;
  description: string;
  tags?: string[];
  isPublic?: boolean;
}

// Form data for creating/editing a node
export interface NodeFormData {
  title: string;
  description: string;
  type: NodeType;
  date?: Date;
  tags?: string[];
  color?: string;
}

// Export configuration for PDF generation
export interface ExportConfig {
  format: 'pdf' | 'png' | 'json';
  includeMetadata: boolean;
  template?: 'default' | 'portfolio' | 'report' | 'presentation';
  pageSize?: 'a4' | 'letter' | 'a3';
}

// Animation configuration
export interface AnimationConfig {
  duration: number;
  delay: number;
  easing: 'easeInQuad' | 'easeOutQuad' | 'easeInOutQuad' | 'linear' | 'spring';
  direction?: 'normal' | 'reverse' | 'alternate';
}

// User preferences
export interface UserPreferences {
  theme: 'dark' | 'light';
  defaultViewMode: ViewMode;
  animationsEnabled: boolean;
  autoSave: boolean;
  exportDefaults: ExportConfig;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Filter options for paths
export interface PathFilters {
  tags?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  nodeTypes?: NodeType[];
  searchQuery?: string;
}

// Statistics for a path
export interface PathStats {
  totalNodes: number;
  completedNodes: number;
  totalConnections: number;
  progress: number; // 0-100
  daysSinceCreated: number;
  lastModified: Date;
}
