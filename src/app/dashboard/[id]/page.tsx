'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { usePathData } from '@/hooks/usePathData';
import { Button, Modal } from '@/components/ui';
import { PathNode as PathNodeComponent } from '@/components/path/PathNode';
import { NodeForm } from '@/components/forms/NodeForm';
import type { NodeFormData, PathNode as PathNodeType } from '@/lib/types';
import { downloadPathPDF } from '@/lib/pdf-generator';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';

export default function PathDetailPage() {
  const params = useParams();
  const router = useRouter();
  const pathId = params.id as string;

  const {
    currentPath,
    setCurrentPath,
    getPathById,
    addNode,
    updateNode,
    deleteNode,
  } = usePathData(pathId);

  const [isAddNodeModalOpen, setIsAddNodeModalOpen] = useState(false);
  const [isEditNodeModalOpen, setIsEditNodeModalOpen] = useState(false);
  const [editingNode, setEditingNode] = useState<PathNodeType | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    const path = getPathById(pathId);
    if (path) {
      setCurrentPath(path);
    } else {
      router.push('/dashboard');
    }
  }, [pathId, getPathById, setCurrentPath, router]);

  if (!currentPath) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  const handleAddNode = (data: NodeFormData) => {
    addNode(pathId, {
      title: data.title,
      description: data.description,
      type: data.type,
      date: data.date,
      position: { x: 0, y: 0 },
      completed: false,
    });
    setIsAddNodeModalOpen(false);
  };

  const handleEditNode = (node: PathNodeType) => {
    setEditingNode(node);
    setIsEditNodeModalOpen(true);
  };

  const handleUpdateNode = (data: NodeFormData) => {
    if (editingNode) {
      updateNode(pathId, editingNode.id, {
        title: data.title,
        description: data.description,
        type: data.type,
        date: data.date,
      });
      setIsEditNodeModalOpen(false);
      setEditingNode(null);
    }
  };

  const handleToggleComplete = (nodeId: string) => {
    const node = currentPath.nodes.find((n) => n.id === nodeId);
    if (node) {
      updateNode(pathId, nodeId, { completed: !node.completed });
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await downloadPathPDF(currentPath);
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const completedNodes = currentPath.nodes.filter((node) => node.completed).length;
  const totalNodes = currentPath.nodes.length;
  const progress = totalNodes > 0 ? Math.round((completedNodes / totalNodes) * 100) : 0;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-base-200 border-b border-base-content/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                ← Back
              </Button>
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{currentPath.title}</h1>
              <p className="text-base-content/70">{currentPath.description}</p>
            </div>

            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={handleExportPDF}
                loading={isExporting}
              >
                Export PDF
              </Button>
              <Button onClick={() => setIsAddNodeModalOpen(true)}>
                + Add Node
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-base-content/70">
                {completedNodes} of {totalNodes} milestones completed
              </span>
              <span className="text-sm font-semibold">{progress}%</span>
            </div>
            <progress
              className="progress progress-primary w-full"
              value={progress}
              max="100"
            ></progress>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentPath.nodes.length === 0 ? (
          <FadeIn>
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold mb-4">No Milestones Yet</h2>
              <p className="text-base-content/70 mb-8 max-w-md mx-auto">
                Start building your path by adding your first milestone, goal, or
                insight.
              </p>
              <Button size="lg" onClick={() => setIsAddNodeModalOpen(true)}>
                Add First Milestone
              </Button>
            </div>
          </FadeIn>
        ) : (
          <div className="space-y-4">
            {currentPath.nodes
              .slice()
              .sort((a, b) => {
                if (!a.date || !b.date) return 0;
                return new Date(a.date).getTime() - new Date(b.date).getTime();
              })
              .map((node, index) => (
                <FadeIn key={node.id} delay={index * 50}>
                  <PathNodeComponent
                    node={node}
                    onEdit={handleEditNode}
                    onDelete={() => deleteNode(pathId, node.id)}
                    onToggleComplete={handleToggleComplete}
                  />
                </FadeIn>
              ))}
          </div>
        )}
      </main>

      {/* Add Node Modal */}
      <Modal
        isOpen={isAddNodeModalOpen}
        onClose={() => setIsAddNodeModalOpen(false)}
        title="Add New Milestone"
      >
        <NodeForm
          onSubmit={handleAddNode}
          onCancel={() => setIsAddNodeModalOpen(false)}
        />
      </Modal>

      {/* Edit Node Modal */}
      <Modal
        isOpen={isEditNodeModalOpen}
        onClose={() => {
          setIsEditNodeModalOpen(false);
          setEditingNode(null);
        }}
        title="Edit Milestone"
      >
        {editingNode && (
          <NodeForm
            initialData={{
              title: editingNode.title,
              description: editingNode.description,
              type: editingNode.type,
              date: editingNode.date,
            }}
            onSubmit={handleUpdateNode}
            onCancel={() => {
              setIsEditNodeModalOpen(false);
              setEditingNode(null);
            }}
            submitLabel="Update Node"
          />
        )}
      </Modal>
    </div>
  );
}
