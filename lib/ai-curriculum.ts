import curriculumData from '@/lib/ai-curriculum.json'

import { TOTAL_TOPICS, topicSlug } from '@/lib/curriculum'

export type AITopic = {
  title: string
  goal: string
  theory: string
  definition: string
  steps: string[]
  example: string
  advanced: string
  pitfalls: string
  takeaway: string
  challenge: string
  complexity: string
  space: string
  properties: string
  lab?: string
  href: string
}

type SourceModule = {
  title: string
  subtitle: string
  topics: Omit<AITopic, 'href'>[]
}

export type AIModule = {
  id: number
  code: string
  title: string
  subtitle: string
  topics: AITopic[]
}

const sourceModules: SourceModule[] = curriculumData

export const AI_MODULES: AIModule[] = sourceModules.map((module, index) => ({
  id: index + 1,
  code: `AI${index + 1}`,
  title: module.title.replace(/^Module\s+\d+\s*[–—-]\s*/, ''),
  subtitle: module.subtitle,
  topics: module.topics.map((topic) => ({
    ...topic,
    href: `/ai/${topicSlug(topic.title)}`,
  })),
}))

export const AI_TOPIC_COUNT = AI_MODULES.reduce((count, module) => count + module.topics.length, 0)
export const TOTAL_COURSE_TOPICS = TOTAL_TOPICS + AI_TOPIC_COUNT

export function findAITopic(topicId: string) {
  for (const module of AI_MODULES) {
    const topic = module.topics.find((item) => topicSlug(item.title) === topicId)
    if (topic) {
      return {
        module,
        topic,
        topicIndex: module.topics.indexOf(topic),
        topicId: `ai-${topicId}`,
      }
    }
  }
  return undefined
}

export function getAllAITopicIds() {
  return AI_MODULES.flatMap((module) => module.topics.map((topic) => topicSlug(topic.title)))
}
