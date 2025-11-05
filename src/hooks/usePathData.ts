import { useState, useCallback } from 'react';
import type { Path, PathNode, PathConnection } from '@/lib/types';
import { generateId } from '@/lib/validators';
import { useLocalStorage } from './useLocalStorage';

/**
 * Custom hook for managing path data with CRUD operations
 */
export function usePathData(pathId?: string) {
  const [paths, setPaths] = useLocalStorage<Path[]>('creator-paths', []);
  const [currentPath, setCurrentPath] = useState<Path | null>(
    pathId ? paths.find((p) => p.id === pathId) || null : null
  );

  /**
   * Create a new path
   */
  const createPath = useCallback(
    (title: string, description: string): Path => {
      const newPath: Path = {
        id: generateId(),
        title,
        description,
        nodes: [],
        connections: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        isPublic: false,
        tags: [],
      };

      setPaths((prev) => [...prev, newPath]);
      setCurrentPath(newPath);
      return newPath;
    },
    [setPaths]
  );

  /**
   * Update path metadata
   */
  const updatePath = useCallback(
    (pathId: string, updates: Partial<Path>): void => {
      setPaths((prev) =>
        prev.map((path) =>
          path.id === pathId
            ? { ...path, ...updates, updatedAt: new Date() }
            : path
        )
      );

      if (currentPath?.id === pathId) {
        setCurrentPath((prev) =>
          prev ? { ...prev, ...updates, updatedAt: new Date() } : null
        );
      }
    },
    [setPaths, currentPath]
  );

  /**
   * Delete a path
   */
  const deletePath = useCallback(
    (pathId: string): void => {
      setPaths((prev) => prev.filter((path) => path.id !== pathId));
      if (currentPath?.id === pathId) {
        setCurrentPath(null);
      }
    },
    [setPaths, currentPath]
  );

  /**
   * Add a node to the current path
   */
  const addNode = useCallback(
    (pathId: string, node: Omit<PathNode, 'id'>): void => {
      const newNode: PathNode = {
        ...node,
        id: generateId(),
        completed: false,
      };

      setPaths((prev) =>
        prev.map((path) =>
          path.id === pathId
            ? {
                ...path,
                nodes: [...path.nodes, newNode],
                updatedAt: new Date(),
              }
            : path
        )
      );

      if (currentPath?.id === pathId) {
        setCurrentPath((prev) =>
          prev
            ? {
                ...prev,
                nodes: [...prev.nodes, newNode],
                updatedAt: new Date(),
              }
            : null
        );
      }
    },
    [setPaths, currentPath]
  );

  /**
   * Update a node
   */
  const updateNode = useCallback(
    (pathId: string, nodeId: string, updates: Partial<PathNode>): void => {
      setPaths((prev) =>
        prev.map((path) =>
          path.id === pathId
            ? {
                ...path,
                nodes: path.nodes.map((node) =>
                  node.id === nodeId ? { ...node, ...updates } : node
                ),
                updatedAt: new Date(),
              }
            : path
        )
      );

      if (currentPath?.id === pathId) {
        setCurrentPath((prev) =>
          prev
            ? {
                ...prev,
                nodes: prev.nodes.map((node) =>
                  node.id === nodeId ? { ...node, ...updates } : node
                ),
                updatedAt: new Date(),
              }
            : null
        );
      }
    },
    [setPaths, currentPath]
  );

  /**
   * Delete a node
   */
  const deleteNode = useCallback(
    (pathId: string, nodeId: string): void => {
      setPaths((prev) =>
        prev.map((path) =>
          path.id === pathId
            ? {
                ...path,
                nodes: path.nodes.filter((node) => node.id !== nodeId),
                connections: path.connections.filter(
                  (conn) => conn.sourceId !== nodeId && conn.targetId !== nodeId
                ),
                updatedAt: new Date(),
              }
            : path
        )
      );

      if (currentPath?.id === pathId) {
        setCurrentPath((prev) =>
          prev
            ? {
                ...prev,
                nodes: prev.nodes.filter((node) => node.id !== nodeId),
                connections: prev.connections.filter(
                  (conn) => conn.sourceId !== nodeId && conn.targetId !== nodeId
                ),
                updatedAt: new Date(),
              }
            : null
        );
      }
    },
    [setPaths, currentPath]
  );

  /**
   * Add a connection between nodes
   */
  const addConnection = useCallback(
    (pathId: string, connection: Omit<PathConnection, 'id'>): void => {
      const newConnection: PathConnection = {
        ...connection,
        id: generateId(),
      };

      setPaths((prev) =>
        prev.map((path) =>
          path.id === pathId
            ? {
                ...path,
                connections: [...path.connections, newConnection],
                updatedAt: new Date(),
              }
            : path
        )
      );

      if (currentPath?.id === pathId) {
        setCurrentPath((prev) =>
          prev
            ? {
                ...prev,
                connections: [...prev.connections, newConnection],
                updatedAt: new Date(),
              }
            : null
        );
      }
    },
    [setPaths, currentPath]
  );

  /**
   * Get all paths
   */
  const getAllPaths = useCallback((): Path[] => {
    return paths;
  }, [paths]);

  /**
   * Get path by ID
   */
  const getPathById = useCallback(
    (id: string): Path | undefined => {
      return paths.find((path) => path.id === id);
    },
    [paths]
  );

  return {
    paths,
    currentPath,
    setCurrentPath,
    createPath,
    updatePath,
    deletePath,
    addNode,
    updateNode,
    deleteNode,
    addConnection,
    getAllPaths,
    getPathById,
  };
}
