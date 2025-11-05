'use client';

import React from 'react';
import type { PathNode as PathNodeType } from '@/lib/types';
import { NodeTypeBadge } from '@/components/ui';

export interface PathNodeProps {
  node: PathNodeType;
  onEdit?: (node: PathNodeType) => void;
  onDelete?: (nodeId: string) => void;
  onToggleComplete?: (nodeId: string) => void;
}

export const PathNode: React.FC<PathNodeProps> = ({
  node,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  return (
    <div
      className={`card bg-base-200 border-l-4 ${
        node.completed ? 'border-success opacity-70' : 'border-primary'
      } transition-all`}
    >
      <div className="card-body p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                className="checkbox checkbox-sm checkbox-primary"
                checked={node.completed}
                onChange={() => onToggleComplete?.(node.id)}
              />
              <h4
                className={`font-semibold ${
                  node.completed ? 'line-through text-base-content/50' : ''
                }`}
              >
                {node.title}
              </h4>
            </div>
            <p className="text-sm text-base-content/70 mb-2">{node.description}</p>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <NodeTypeBadge type={node.type} />
              {node.date && (
                <span className="text-xs text-base-content/60">
                  {new Date(node.date).toLocaleDateString()}
                </span>
              )}
              {node.tags?.map((tag, index) => (
                <span key={index} className="badge badge-sm badge-ghost">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-1">
            {onEdit && (
              <button
                className="btn btn-ghost btn-xs"
                onClick={() => onEdit(node)}
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                className="btn btn-ghost btn-xs text-error"
                onClick={() => {
                  if (confirm('Delete this node?')) {
                    onDelete(node.id);
                  }
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
