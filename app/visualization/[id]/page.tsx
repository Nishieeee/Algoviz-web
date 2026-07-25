import React from 'react';
import { notFound } from 'next/navigation';
import { getTopicById, getAllTopics } from '@/lib/topics';
import { VisualizationWorkbench } from '@/components/visualization/VisualizationWorkbench';

// Generate static params for all available topics (100% offline static prerendering)
export async function generateStaticParams() {
  const topics = getAllTopics();
  return topics.map((t) => ({ id: t.id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function VisualizationPage({ params }: PageProps) {
  const { id } = await params;
  const topic = getTopicById(id);

  if (!topic) {
    notFound();
  }

  return <VisualizationWorkbench topic={topic} />;
}
