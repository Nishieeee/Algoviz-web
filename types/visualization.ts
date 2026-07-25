export type DataStructureType = 'array' | 'variables' | 'linked_list' | 'stack' | 'queue';

export type ElementState = 'default' | 'comparing' | 'swapping' | 'sorted' | 'active';

export interface MemoryVariable {
  name: string;
  value: string | number | boolean;
  type?: string;
  address?: string;
  highlighted?: boolean;
}

export interface ArrayElement {
  index: number;
  value: number | string;
  address?: string;
  state?: ElementState;
}

export interface MemoryState {
  variables?: MemoryVariable[];
  array?: ArrayElement[];
  pointers?: Record<string, number>; // e.g., { i: 0, j: 1, min_idx: 0 }
}

export interface VisualFrame {
  id: string;
  activeLine: number; // 1-based line index in codeSnippet
  description: string; // Explanation of execution step
  memoryState: MemoryState;
}

export interface AlgorithmTopic {
  id: string;
  filename: string;
  title: string;
  category: 'foundations' | 'data_structures' | 'algorithms';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  summary: string;
  codeSnippet: string; // C++ source code
  frames: VisualFrame[];
}
