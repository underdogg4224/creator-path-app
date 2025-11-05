'use client';

import React, { useState } from 'react';
import { usePathData } from '@/hooks/usePathData';
import { Button, Modal } from '@/components/ui';
import { PathCard } from '@/components/path/PathCard';
import { PathForm } from '@/components/forms/PathForm';
import type { PathFormData } from '@/lib/types';
import { FadeIn } from '@/components/animations/FadeIn';

export default function DashboardPage() {
  const { paths, createPath, deletePath } = usePathData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreatePath = (data: PathFormData) => {
    createPath(data.title, data.description);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-base-200 border-b border-base-content/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Creator Path</h1>
              <p className="text-base-content/70 mt-1">
                Visualize your creative journey
              </p>
            </div>
            <Button onClick={() => setIsModalOpen(true)}>
              + New Path
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {paths.length === 0 ? (
          <FadeIn>
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold mb-4">No Paths Yet</h2>
              <p className="text-base-content/70 mb-8 max-w-md mx-auto">
                Start mapping your creative journey by creating your first path.
                Track milestones, insights, and achievements along the way.
              </p>
              <Button size="lg" onClick={() => setIsModalOpen(true)}>
                Create Your First Path
              </Button>
            </div>
          </FadeIn>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paths.map((path, index) => (
              <FadeIn key={path.id} delay={index * 100}>
                <PathCard path={path} onDelete={deletePath} />
              </FadeIn>
            ))}
          </div>
        )}
      </main>

      {/* Create Path Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Path"
      >
        <PathForm onSubmit={handleCreatePath} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}
