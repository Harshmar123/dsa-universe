import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { TopicLesson } from '@/components/lesson/topic-lesson'
import { findTopicGuide, getAllTopicIds } from '@/lib/topic-guides'

type PageProps = {
  params: Promise<{ topicId: string }>
}

export function generateStaticParams() {
  return getAllTopicIds()
    .filter((topicId) => topicId !== 'data-and-information')
    .map((topicId) => ({ topicId }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topicId } = await params
  const guide = findTopicGuide(topicId)
  if (!guide) return { title: 'Topic not found' }

  return {
    title: `${guide.topic.title} — ${guide.module.code}`,
    description: `${guide.topic.title}: Hinglish DSA lesson, 3D concept lab, worked example, correctness proof lens and complexity notes.`,
  }
}

export default async function TopicPage({ params }: PageProps) {
  const { topicId } = await params
  const guide = findTopicGuide(topicId)
  if (!guide || topicId === 'data-and-information') notFound()

  return <TopicLesson guide={guide} />
}
