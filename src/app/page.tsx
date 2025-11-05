'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { FadeIn } from '@/components/animations/FadeIn';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Map Your Creative Journey
            </h1>
          </FadeIn>

          <FadeIn delay={200}>
            <p className="text-xl md:text-2xl text-base-content/80 mb-8 max-w-2xl mx-auto">
              A visual, interactive platform to track your research, creative projects,
              and career milestones in a way that mirrors how you actually think.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="min-w-[200px]">
                  Get Started
                </Button>
              </Link>
              <Button variant="ghost" size="lg" className="min-w-[200px]">
                Learn More
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-base-200/50">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={600}>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why Creator Path?
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={700}>
              <div className="card bg-base-200 border border-base-content/10">
                <div className="card-body text-center">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="card-title justify-center mb-2">Visual Thinking</h3>
                  <p className="text-base-content/70">
                    Map your journey spatially, not linearly. See connections and
                    patterns that lists can't show.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={800}>
              <div className="card bg-base-200 border border-base-content/10">
                <div className="card-body text-center">
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="card-title justify-center mb-2">Beautiful Exports</h3>
                  <p className="text-base-content/70">
                    Generate professional PDFs for portfolios, grant applications,
                    or career reviews.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={900}>
              <div className="card bg-base-200 border border-base-content/10">
                <div className="card-body text-center">
                  <div className="text-4xl mb-4">🚀</div>
                  <h3 className="card-title justify-center mb-2">Track Progress</h3>
                  <p className="text-base-content/70">
                    Mark milestones, celebrate achievements, and see how far
                    you've come.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={1000}>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Perfect For
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="card bg-base-200">
              <div className="card-body">
                <h3 className="card-title">Researchers</h3>
                <ul className="list-disc list-inside text-base-content/70 space-y-2">
                  <li>Map research trajectories</li>
                  <li>Track hypothesis evolution</li>
                  <li>Document methodology</li>
                  <li>Generate research portfolios</li>
                </ul>
              </div>
            </div>

            <div className="card bg-base-200">
              <div className="card-body">
                <h3 className="card-title">Content Creators</h3>
                <ul className="list-disc list-inside text-base-content/70 space-y-2">
                  <li>Plan content strategies</li>
                  <li>Track audience milestones</li>
                  <li>Visualize content series</li>
                  <li>Create media kits</li>
                </ul>
              </div>
            </div>

            <div className="card bg-base-200">
              <div className="card-body">
                <h3 className="card-title">Educators</h3>
                <ul className="list-disc list-inside text-base-content/70 space-y-2">
                  <li>Design course curricula</li>
                  <li>Track student projects</li>
                  <li>Document teaching philosophy</li>
                  <li>Professional development</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 bg-base-200/50">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn delay={1100}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Mapping Your Path Today
            </h2>
            <p className="text-lg text-base-content/70 mb-8">
              No signup required. Your data stays in your browser.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="min-w-[200px]">
                Create Your First Path
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 border-t border-base-content/10">
        <div className="max-w-6xl mx-auto text-center text-base-content/60 text-sm">
          <p>Built with Next.js, TypeScript, and Tailwind CSS</p>
          <p className="mt-2">© 2024 Creator Path App. MIT License.</p>
        </div>
      </footer>
    </div>
  );
}
