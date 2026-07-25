import { AlgorithmTopic } from '@/types/visualization';

// Static imported JSON manifests for offline server/client hydration
import variablesAndTypes from '@/public/data/topics/variables_and_types.json';
import arrayTraversal from '@/public/data/topics/array_traversal.json';
import bubbleSort from '@/public/data/topics/bubble_sort.json';
import selectionSort from '@/public/data/topics/selection_sort.json';

const TOPIC_REGISTRY: AlgorithmTopic[] = [
  variablesAndTypes as unknown as AlgorithmTopic,
  arrayTraversal as unknown as AlgorithmTopic,
  bubbleSort as unknown as AlgorithmTopic,
  selectionSort as unknown as AlgorithmTopic,
];


/**
 * Get all available algorithm topics offline
 */
export function getAllTopics(): AlgorithmTopic[] {
  return TOPIC_REGISTRY;
}

/**
 * Get a specific algorithm topic by ID
 */
export function getTopicById(id: string): AlgorithmTopic | undefined {
  return TOPIC_REGISTRY.find((topic) => topic.id === id);
}

/**
 * Get topics filtered by category
 */
export function getTopicsByCategory(
  category: 'foundations' | 'data_structures' | 'algorithms' | 'all'
): AlgorithmTopic[] {
  if (category === 'all') return TOPIC_REGISTRY;
  return TOPIC_REGISTRY.filter((topic) => topic.category === category);
}
