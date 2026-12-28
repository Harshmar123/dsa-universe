'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import {
  BookOpen,
  Brain,
  Boxes,
  Check,
  ChevronRight,
  GitBranch,
  GraduationCap,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  X,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState, type ReactNode } from 'react'

import { ProgressProvider, useProgress } from '@/components/progress/progress-provider'
import { AI_MODULES, TOTAL_COURSE_TOPICS } from '@/lib/ai-curriculum'
import { MODULES, TOTAL_TOPICS, topicIdFromHref, topicSlug } from '@/lib/curriculum'
import { cn } from '@/lib/utils'

type NavItem = {
  href: string
  label: string
  icon: LucideIcon
  exact?: boolean
  badge?: string
}

type NavGroup = {
  label: string
  items: NavItem[]
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ href: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true }],
  },
  {
    label: '3D Labs',
    items: [
      { href: '/labs/array', label: 'Array 3D', icon: Boxes, badge: 'Live' },
      { href: '/labs/linked-list', label: 'Singly Linked List 3D', icon: GitBranch, badge: 'Live' },
    ],
  },
  {
    label: 'Lessons',
    items: [
      {
        href: '/learn/data-and-information',
        label: '01 · Data & Information',
        icon: BookOpen,
        badge: 'New',
      },
    ],
  },
  {
    label: 'AI',
    items: [{ href: '/ai', label: 'AI Foundations', icon: Brain }],
  },
]

const ROUTE_META: Record<string, { section: string; title: string }> = {
  '/': { section: 'Overview', title: 'Dashboard' },
  '/labs/array': { section: '3D Labs', title: 'Array 3D' },
  '/labs/linked-list': { section: '3D Labs', title: 'Singly Linked List 3D' },
  '/learn/data-and-information': { section: 'Lessons', title: 'Data and Information' },
  '/ai': { section: 'Artificial Intelligence', title: 'AI Foundations' },
}

const SIDEBAR_KEY = 'dsa-universe.ui.sidebar'

function isActive(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href
  return pathname === item.href || pathname.startsWith(`${item.href}/`)
}

function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-xl border border-primary/45 bg-primary/10 shadow-[0_0_22px_-6px_rgba(41,226,255,0.65)]',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none">
        <rect x="4" y="13" width="4" height="7" rx="1" fill="currentColor" opacity="0.55" />
        <rect x="10" y="8.5" width="4" height="11.5" rx="1" fill="currentColor" opacity="0.8" />
        <rect x="16" y="4" width="4" height="16" rx="1" fill="currentColor" />
        <circle cx="6" cy="7.5" r="1.4" fill="currentColor" />
        <circle cx="12" cy="4.2" r="1.4" fill="currentColor" opacity="0.7" />
      </svg>
    </span>
  )
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      aria-label="DSA UNIVERSE — dashboard"
    >
      <BrandMark className="text-primary" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-sans text-[15px] font-bold tracking-[0.14em] text-foreground">
            DSA UNIVERSE
          </span>
          <span className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-faint">
            INTERACTIVE 3D LEARNING
          </span>
        </span>
      )}
    </Link>
  )
}

function NavLinks({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const { completed, hydrated } = useProgress()

  return (
    <nav aria-label="Main navigation" className="flex flex-col gap-6">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-1.5">
          {!collapsed && (
            <p className="px-2.5 pb-1 font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
              {group.label}
            </p>
          )}
          <ul className="flex flex-col gap-1">
            {group.items.map((item) => {
              const active = isActive(pathname, item)
              const Icon = item.icon
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      'group relative flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2.5 text-[13.5px] font-medium text-muted-foreground transition-colors outline-none hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60',
                      active &&
                        'border-primary/25 bg-primary/10 text-primary hover:bg-primary/12 hover:text-primary',
                      collapsed && 'justify-center px-0',
                    )}
                  >
                    {active && !collapsed && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -left-3 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary"
                      />
                    )}
                    <Icon className="size-[18px] shrink-0" strokeWidth={1.8} />
                    {!collapsed && (
                      <>
                        <span className="min-w-0 flex-1 leading-snug">{item.label}</span>
                        {item.badge && (
                          <span
                            className={cn(
                              'rounded-full border px-1.5 py-0.5 font-mono text-[9px] tracking-wider uppercase',
                              active
                                ? 'border-primary/40 bg-primary/15 text-primary'
                                : 'border-line-strong bg-surface-2 text-muted-foreground',
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && (
                      <span className="sr-only">
                        {item.label}
                        {item.badge ? ` (${item.badge})` : ''}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      {!collapsed && (
        <div className="flex flex-col gap-1.5">
          <p className="px-2.5 pb-1 font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
            DSA · {TOTAL_TOPICS} topics
          </p>
          {MODULES.map((module) => {
            const active = module.topics.some((topic) => isActive(pathname, {
              href: topic.href ?? '',
              label: topic.title,
              icon: BookOpen,
            }))
            return (
              <details key={module.id} open={active} className="group/course">
                <summary className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-[12px] font-medium text-muted-foreground outline-none transition-colors hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60">
                  <span className="min-w-0 truncate">
                    <span className="mr-2 font-mono text-[10px] text-primary">{module.code}</span>
                    {module.title}
                  </span>
                  <span className="ml-2 shrink-0 font-mono text-[9px] text-faint">
                    {module.topics.length}
                  </span>
                </summary>
                <ul className="ml-2 flex flex-col gap-0.5 border-l border-line pl-2">
                  {module.topics.map((topic, index) => {
                    const href = topic.href ?? '#'
                    const topicId = topicIdFromHref(href)
                    const selected = isActive(pathname, {
                      href,
                      label: topic.title,
                      icon: BookOpen,
                    })
                    return (
                      <li key={topic.title}>
                        <Link
                          href={href}
                          onClick={onNavigate}
                          aria-current={selected ? 'page' : undefined}
                          className={cn(
                            'flex items-start gap-2 rounded-md px-2 py-1.5 text-[11.5px] leading-snug transition-colors outline-none hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60',
                            selected ? 'bg-primary/10 text-primary' : 'text-muted-foreground',
                          )}
                        >
                          <span className="mt-px w-5 shrink-0 font-mono text-[9px] text-faint">
                            {hydrated && topicId && completed.includes(topicId) ? (
                              <Check className="size-3 text-primary" aria-label="Completed" />
                            ) : (
                              String(index + 1).padStart(2, '0')
                            )}
                          </span>
                          <span className="min-w-0">{topic.title}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </details>
            )
          })}
          <div className="mt-5 flex flex-col gap-1.5">
            <p className="px-2.5 pb-1 font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
              AI · {AI_MODULES.reduce((sum, module) => sum + module.topics.length, 0)} topics
            </p>
            {AI_MODULES.map((module) => {
              const active = module.topics.some((topic) => topic.href === pathname)
              return (
                <details key={module.id} open={active} className="group/course">
                  <summary className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-[12px] font-medium text-muted-foreground outline-none transition-colors hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60">
                    <span className="min-w-0 truncate">
                      <span className="mr-2 font-mono text-[10px] text-violet">{module.code}</span>
                      {module.title}
                    </span>
                    <span className="ml-2 shrink-0 font-mono text-[9px] text-faint">{module.topics.length}</span>
                  </summary>
                  <ul className="ml-2 flex flex-col gap-0.5 border-l border-line pl-2">
                    {module.topics.map((topic, index) => {
                      const selected = topic.href === pathname
                      const topicId = `ai-${topicSlug(topic.title)}`
                      return (
                        <li key={topic.title}>
                          <Link
                            href={topic.href}
                            onClick={onNavigate}
                            aria-current={selected ? 'page' : undefined}
                            className={cn(
                              'flex items-start gap-2 rounded-md px-2 py-1.5 text-[11.5px] leading-snug transition-colors outline-none hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60',
                              selected ? 'bg-primary/10 text-primary' : 'text-muted-foreground',
                            )}
                          >
                            <span className="mt-px w-5 shrink-0 font-mono text-[9px] text-faint">
                              {hydrated && completed.includes(topicId) ? (
                                <Check className="size-3 text-primary" aria-label="Completed" />
                              ) : String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="min-w-0">{topic.title}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </details>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}

function SidebarProgress() {
  const { completed, hydrated, resetProgress } = useProgress()
  const done = hydrated ? completed.length : 0
  const percent = Math.round((done / TOTAL_COURSE_TOPICS) * 100)

  return (
    <div className="rounded-xl border border-line bg-surface/70 p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
          Your progress
        </span>
        <span className="font-mono text-[11px] text-primary">
          {done}/{TOTAL_COURSE_TOPICS}
        </span>
      </div>
      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2"
        role="progressbar"
        aria-label="Topics completed"
        aria-valuemin={0}
        aria-valuemax={TOTAL_COURSE_TOPICS}
        aria-valuenow={done}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500"
          style={{ width: `${Math.max(percent, done > 0 ? 4 : 0)}%` }}
        />
      </div>
      <p className="mt-2.5 text-[12px] leading-relaxed text-muted-foreground">
        {done > 0
          ? `Shabaash! ${done} ${done === 1 ? 'topic' : 'topics'} complete hain — aise hi aage badho.`
          : 'Koi topic complete mark karo — progress yahin dikhega.'}
      </p>
      {done > 0 && (
        <button
          type="button"
          onClick={resetProgress}
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-md font-mono text-[10px] tracking-wider text-faint uppercase transition-colors outline-none hover:text-signal focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <RotateCcw className="size-3" />
          Reset progress
        </button>
      )}
    </div>
  )
}

function SidebarBody({
  collapsed = false,
  onNavigate,
  showBrand = true,
}: {
  collapsed?: boolean
  onNavigate?: () => void
  showBrand?: boolean
}) {
  return (
    <>
      {showBrand && (
        <div className={cn('flex h-[72px] items-center px-5', collapsed && 'justify-center px-0')}>
          <Brand compact={collapsed} />
        </div>
      )}
      <div className={cn('flex-1 overflow-y-auto px-3 py-2', collapsed && 'px-2')}>
        <NavLinks collapsed={collapsed} onNavigate={onNavigate} />
      </div>
      {!collapsed && (
        <div className="px-3 pb-4">
          <SidebarProgress />
        </div>
      )}
    </>
  )
}

function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const pathname = usePathname()
  const isCoursePage = pathname.startsWith('/learn/') || pathname.startsWith('/ai')
  const courseEntry = MODULES.flatMap((module) =>
    module.topics.map((topic) => ({ module, topic })),
  ).find(({ topic }) => topic.href === pathname)
  const aiEntry = AI_MODULES.flatMap((module) =>
    module.topics.map((topic) => ({ module, topic })),
  ).find(({ topic }) => topic.href === pathname)
  const meta = ROUTE_META[pathname] ?? (courseEntry
    ? { section: courseEntry.module.title, title: courseEntry.topic.title }
    : aiEntry
      ? { section: aiEntry.module.title, title: aiEntry.topic.title }
      : { section: 'DSA UNIVERSE', title: 'Workspace' })

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex h-[60px] items-center gap-3 border-b border-line bg-background/85 px-4 backdrop-blur-md sm:px-6',
        isCoursePage && 'course-topbar',
      )}
    >
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open navigation menu"
        className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-foreground transition-colors outline-none hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60 lg:hidden"
      >
        <Menu className="size-[18px]" />
      </button>

      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex items-center gap-2 text-[13px]">
          <li className="hidden font-mono tracking-[0.14em] text-faint uppercase sm:block">
            DSA UNIVERSE
          </li>
          <li aria-hidden="true" className="hidden text-faint sm:block">
            <ChevronRight className="size-3.5" />
          </li>
          <li className="hidden text-muted-foreground sm:block">{meta.section}</li>
          <li aria-hidden="true" className="hidden text-faint sm:block">
            <ChevronRight className="size-3.5" />
          </li>
          <li className="truncate font-medium text-foreground" aria-current="page">
            {meta.title}
          </li>
        </ol>
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase md:inline-flex">
          <GraduationCap className="size-3.5 text-primary" />
          CS · THEORY + PRACTICE
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-primary uppercase">
        <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
        {TOTAL_COURSE_TOPICS} topics
        </span>
      </div>
    </header>
  )
}

function ShellInner({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(SIDEBAR_KEY) === '1')
    } catch {
      // Storage unavailable — keep the expanded sidebar.
    }
  }, [])

  const toggleCollapsed = useCallback(() => {
    setCollapsed((current) => {
      const next = !current
      try {
        window.localStorage.setItem(SIDEBAR_KEY, next ? '1' : '0')
      } catch {
        // Ignore storage failures; collapse still works for this session.
      }
      return next
    })
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  return (
    <div className="flex min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 lg:flex',
          collapsed ? 'w-[76px]' : 'w-[268px]',
        )}
        aria-label="Sidebar"
      >
        <SidebarBody collapsed={collapsed} />
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-pressed={collapsed}
          className={cn(
            'mx-3 mb-3 inline-flex items-center gap-2 rounded-lg border border-line px-2.5 py-2 font-mono text-[10px] tracking-[0.14em] text-faint uppercase transition-colors outline-none hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60',
            collapsed && 'justify-center px-0',
          )}
        >
          {collapsed ? (
            <PanelLeftOpen className="size-4" />
          ) : (
            <>
              <PanelLeftClose className="size-4" />
              Collapse
            </>
          )}
        </button>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="absolute inset-0 cursor-default bg-background/75 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="absolute inset-y-0 left-0 flex w-[292px] max-w-[86vw] flex-col border-r border-sidebar-border bg-sidebar shadow-2xl"
              initial={reduceMotion ? false : { x: -300 }}
              animate={{ x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { x: -300 }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            >
              <div className="flex h-[72px] items-center justify-between pr-3 pl-5">
                <Brand />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="grid size-9 place-items-center rounded-lg border border-line text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  <X className="size-[18px]" />
                </button>
              </div>
              <div className="flex min-h-0 flex-1 flex-col">
                <SidebarBody showBrand={false} onNavigate={() => setMobileOpen(false)} />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenMenu={() => setMobileOpen(true)} />
        <main id="main" className={cn('flex-1', (pathname.startsWith('/learn/') || pathname.startsWith('/ai')) && 'course-main')}>
          {children}
        </main>
        <footer className="border-t border-line px-4 py-5 sm:px-6 lg:px-10">
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 text-[12px] text-faint sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/soumee-maity-logo.png"
                alt="Soumee Maity — Dream, Code, Innovate"
                width={288}
                height={192}
                className="h-16 w-24 rounded-lg border border-line bg-black object-contain"
              />
              <div>
                <p>DSA UNIVERSE · DSA + AI · Hinglish lessons and interactive labs</p>
                <p className="mt-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase">
                  DEV BY SOUMEE MAITY
                </p>
              </div>
            </div>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase">
              Understand · Visualize · Code · Master
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ProgressProvider>
      <ShellInner>{children}</ShellInner>
    </ProgressProvider>
  )
}
