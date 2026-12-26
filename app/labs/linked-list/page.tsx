import type { Metadata } from 'next'

import { LinkedListLab } from '@/components/labs/linked-list/linked-list-lab'

export const metadata: Metadata = {
  title: 'Singly Linked List 3D Lab',
  description:
    'Interactive 3D singly linked list visualizer: insert and delete at head, tail or index, and search with live head, prev, curr and temp pointers, Hinglish narration and pseudocode.',
}

export default function LinkedListLabPage() {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <LinkedListLab />
    </div>
  )
}
