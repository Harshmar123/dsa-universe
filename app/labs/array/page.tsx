import type { Metadata } from 'next'

import { ArrayLab } from '@/components/labs/array/array-lab'

export const metadata: Metadata = {
  title: 'Array 3D Lab',
  description:
    'Interactive 3D array visualizer: insert, delete, update and search step by step with Hinglish narration, pseudocode and complexity analysis.',
}

export default function ArrayLabPage() {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <ArrayLab />
    </div>
  )
}
