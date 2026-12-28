import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AILesson } from '@/components/lesson/ai-lesson'
import { findAITopic, getAllAITopicIds } from '@/lib/ai-curriculum'

export function generateStaticParams() {
  return getAllAITopicIds().map((topicId) => ({ topicId }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topicId: string }>
}): Promise<Metadata> {
  const { topicId } = await params
  const result = findAITopic(topicId)
  return result
    ? { title: `${result.topic.title} · AI`, description: result.topic.goal }
    : { title: 'AI lesson not found' }
}

export default async function AITopicPage({
  params,
}: {
  params: Promise<{ topicId: string }>
}) {
  const { topicId } = await params
  const result = findAITopic(topicId)
  if (!result) notFound()

  return (
    <AILesson
      module={result.module}
      topic={result.topic}
      topicIndex={result.topicIndex}
      topicId={`ai-${topicId}`}
    />
  )
}
