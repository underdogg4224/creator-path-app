'use client';

import React from 'react';
import Link from 'next/link';
import type { Path } from '@/lib/types';
import { Card, Badge } from '@/components/ui';

export interface PathCardProps {
  path: Path;
  onDelete?: (id: string) => void;
}

export const PathCard: React.FC<PathCardProps> = ({ path, onDelete }) => {
  const completedNodes = path.nodes.filter((node) => node.completed).length;
  const totalNodes = path.nodes.length;
  const progress = totalNodes > 0 ? Math.round((completedNodes / totalNodes) * 100) : 0;

  return (
    <Card hoverable className="animate-fade-in">
      <Link href={`/dashboard/${path.id}`}>
        <div className="cursor-pointer">
          <h3 className="text-xl font-bold mb-2 hover:text-primary transition-colors">
            {path.title}
          </h3>
          <p className="text-base-content/70 mb-4 line-clamp-2">{path.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {path.tags?.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" size="sm">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-base-content/60">
              <span className="font-semibold">{totalNodes}</span> milestones
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm text-base-content/60">{progress}% complete</div>
              <progress
                className="progress progress-primary w-20"
                value={progress}
                max="100"
              ></progress>
            </div>
          </div>

          <div className="text-xs text-base-content/50 mt-2">
            Updated {new Date(path.updatedAt).toLocaleDateString()}
          </div>
        </div>
      </Link>

      {onDelete && (
        <div className="card-actions justify-end mt-4">
          <button
            className="btn btn-error btn-sm"
            onClick={(e) => {
              e.preventDefault();
              if (confirm('Are you sure you want to delete this path?')) {
                onDelete(path.id);
              }
            }}
          >
            Delete
          </button>
        </div>
      )}
    </Card>
  );
};
