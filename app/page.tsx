import { Hero } from '@/components/home/hero'
import { AITrackCard } from '@/components/home/ai-track-card'
import { LabSection } from '@/components/home/lab-cards'
import { LessonStrip } from '@/components/home/lesson-strip'
import { ModuleGrid } from '@/components/home/module-grid'

export default function DashboardPage() {
  return (
    <>
      <Hero />
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-14 px-4 py-12 sm:px-6 lg:gap-20 lg:px-10 lg:py-16">
        <ModuleGrid />
        <AITrackCard />
        <LabSection />
        <LessonStrip />
      </div>
    </>
  )
}
