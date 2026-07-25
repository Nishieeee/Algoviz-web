'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getAllTopics } from '@/lib/topics';
import { IdeWorkbenchPreview } from '@/components/ui/IdeWorkbenchPreview';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Terminal, Settings, Play, Search, Code, Cpu } from 'lucide-react';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allTopics = getAllTopics();

  const filteredTopics = allTopics.filter((topic) => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    const matchesSearch =
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto font-mono text-xs">
      {/* Studio Header & Shortcuts */}
      <section className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold text-[var(--text-primary)] tracking-tight font-sans flex items-center gap-2">
              <Terminal className="w-6 h-6 text-[var(--primary-brand)]" />
              <span>C++ Code & Memory Studio</span>
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-1 font-mono">
              Designed for 1st and 2nd-year CS students at WMSU. Step through execution lines & RAM memory states offline.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <Link href="/settings">
              <Button variant="outline" size="sm" className="gap-1.5">
                <Settings className="w-3.5 h-3.5" />
                <span>Preferences</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Debugger Keyboard Shortcuts Toolbar */}
        <div className="p-2.5 rounded ide-panel flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-muted)] font-mono border border-[var(--border-color)]">
          <span className="font-bold text-[var(--syntax-keyword)] flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>KEYBOARD SHORTCUTS:</span>
          </span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">Space</kbd> Play/Pause</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">F8</kbd> Step Forward</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">F7</kbd> Step Back</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">R</kbd> Reset</span>
        </div>

        {/* Live IDE Debugger Workbench Preview */}
        <IdeWorkbenchPreview />
      </section>

      {/* Modules Explorer & Topic List */}
      <section className="space-y-4 pt-4 border-t border-[var(--border-color)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-base md:text-lg font-bold text-[var(--text-primary)] font-sans flex items-center gap-2">
              <Code className="w-5 h-5 text-[var(--primary-brand)]" />
              <span>C++ Topic Modules</span>
              <Badge variant="secondary">
                {filteredTopics.length} Files Loaded
              </Badge>
            </h2>
          </div>

          {/* Filter Search Input */}
          <div className="w-full md:w-64 relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search filename or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded ide-panel text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary-brand)] transition-colors font-mono"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList>
            <TabsTrigger value="all">All Modules</TabsTrigger>
            <TabsTrigger value="foundations">01_foundations</TabsTrigger>
            <TabsTrigger value="data_structures">02_data_structures</TabsTrigger>
            <TabsTrigger value="algorithms">03_algorithms</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Topics Table Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTopics.map((topic) => (
            <Card key={topic.id} className="hover:border-[var(--primary-brand)] transition-colors group">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[var(--syntax-keyword)]">📄 {topic.filename}</span>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="outline" className="capitalize">
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="keyword" className="uppercase">
                      {topic.category.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                <CardTitle className="group-hover:text-[var(--primary-brand)] transition-colors pt-1">
                  {topic.title}
                </CardTitle>
                <CardDescription>{topic.summary}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="p-2.5 rounded bg-[var(--bg-editor)] border border-[var(--border-color)] text-[11px] text-[var(--text-secondary)] overflow-x-auto">
                  <pre>{topic.codeSnippet}</pre>
                </div>
              </CardContent>

              <CardFooter className="justify-between text-[11px]">
                <span className="text-[var(--text-muted)]">{topic.frames.length} Execution Frames</span>
                <Link href={`/visualization/${topic.id}`}>
                  <Button size="sm" className="gap-1">
                    <span>Run Debugger</span>
                    <Play className="w-3 h-3 fill-current" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
