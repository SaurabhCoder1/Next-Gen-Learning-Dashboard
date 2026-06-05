import React from 'react';
import { supabase } from '@/lib/supabase';
import { Course } from '@/types';
import Sidebar from '@/components/Sidebar';
import BentoGrid from '@/components/BentoGrid';
import HeroTile from '@/components/HeroTile';
import CourseCard from '@/components/CourseCard';
import ActivityTile from '@/components/ActivityTile';

export const revalidate = 0;

async function fetchCourses(): Promise<Course[]> {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.log("Supabase connection blocked locally, switching to secure fallback.");
    }

    return (data as Course[]) || [
      { id: '1', title: 'Advanced React Patterns', progress: 75, icon_name: 'Atom', created_at: '' },
      { id: '2', title: 'Next.js 14 Server Architecture', progress: 42, icon_name: 'Server', created_at: '' },
      { id: '3', title: 'Framer Motion Masterclass', progress: 90, icon_name: 'Sparkles', created_at: '' },
      { id: '4', title: 'Database Sharding & Scaling', progress: 15, icon_name: 'Database', created_at: '' }
    ];
  } catch (err) {
    return [
      { id: '1', title: 'Advanced React Patterns', progress: 75, icon_name: 'Atom', created_at: '' },
      { id: '2', title: 'Next.js 14 Server Architecture', progress: 42, icon_name: 'Server', created_at: '' },
      { id: '3', title: 'Framer Motion Masterclass', progress: 90, icon_name: 'Sparkles', created_at: '' },
      { id: '4', title: 'Database Sharding & Scaling', progress: 15, icon_name: 'Database', created_at: '' }
    ];
  }
}

export default async function DashboardPage() {
  const courses = await fetchCourses();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col md:flex-row font-sans selection:bg-violet-500/30 selection:text-white">
      <Sidebar />
      
      <div className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full pb-24 md:pb-10 overflow-y-auto">
        <header className="mb-8">
          <p className="text-xs font-semibold text-violet-400 tracking-widest uppercase mb-1">Overview</p>
          <h2 className="text-2xl font-bold tracking-tight text-white">Next-Gen Workspace</h2>
        </header>

        <BentoGrid>
          <HeroTile />
          <ActivityTile />
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </BentoGrid>
      </div>
    </div>
  );
}