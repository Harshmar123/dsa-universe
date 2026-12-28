import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Code2, Sparkles } from 'lucide-react'

import { AI_MODULES, AI_TOPIC_COUNT } from '@/lib/ai-curriculum'
import { topicSlug } from '@/lib/curriculum'

export const metadata: Metadata = {
  title: 'Artificial Intelligence Course',
  description: 'A structured AI learning track from first principles to advanced concepts, with interactive visual models.',
}

export default function AIOverviewPage() {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1060px]">
        <header className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface to-surface p-6 sm:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-primary uppercase">
              <Sparkles className="size-3.5" />
              Foundations → advanced
            </div>
            <h1 className="mt-4 max-w-3xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
              Artificial Intelligence, built from first principles.
            </h1>
            <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
              Learn search, logic, machine learning and responsible AI through intuition, precise definitions,
              worked examples, interactive visual models and progressively harder challenges.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-lg border border-line bg-background/70 px-3 py-2 text-[12px] text-foreground">{AI_MODULES.length} modules</span>
              <span className="rounded-lg border border-line bg-background/70 px-3 py-2 text-[12px] text-foreground">{AI_TOPIC_COUNT} lessons</span>
              <span className="rounded-lg border border-line bg-background/70 px-3 py-2 text-[12px] text-foreground">Interactive 3D concept labs</span>
            </div>
          </div>
        </header>

        <div className="mt-8 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">The learning path</p>
            <h2 className="mt-1 text-xl font-semibold text-foreground">Eight connected modules</h2>
          </div>
          <Link href="/" className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] text-muted-foreground hover:text-primary sm:inline-flex">
            DSA course <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          {AI_MODULES.map((module, moduleIndex) => (
            <section key={module.id} className="overflow-hidden rounded-2xl border border-line bg-surface/80">
              <div className="flex items-start gap-3 border-b border-line p-4 sm:p-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 font-mono text-[12px] text-primary">
                  {String(moduleIndex + 1).padStart(2, '0')}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground">{module.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{module.subtitle}</p>
                </div>
                <span className="hidden shrink-0 font-mono text-[10px] text-faint sm:block">{module.topics.length} lessons</span>
              </div>
              <div className="grid gap-2 p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-3">
                {module.topics.map((topic, topicIndex) => (
                  <Link
                    key={topic.title}
                    href={`/ai/${topicSlug(topic.title)}`}
                    className="group flex min-h-14 items-center gap-3 rounded-xl border border-line/80 bg-background/45 px-3 py-2.5 transition-colors hover:border-primary/35 hover:bg-primary/5"
                  >
                    <span className="font-mono text-[10px] text-faint">{String(topicIndex + 1).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1 text-[12px] font-medium leading-snug text-foreground/90 group-hover:text-primary">{topic.title}</span>
                    <ArrowRight className="size-3.5 shrink-0 text-faint group-hover:text-primary" />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-line bg-surface/80 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
            <Code2 className="size-4 text-primary" /> Coding &amp; function notes
          </h2>
          <p className="mt-2 max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground">
            Short implementation patterns to connect the lesson concepts to working code. Check each
            function&apos;s input assumptions, return value and complexity before using it.
          </p>
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <article className="min-w-0 rounded-xl border border-line bg-background/60 p-4">
              <h3 className="text-[13px] font-semibold text-foreground">Binary search · C++</h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                Input must be sorted. The invariant keeps a possible answer inside [lo, hi].
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-[#080d16] p-3 text-[10.5px] leading-relaxed text-slate-100"><code>{`int binarySearch(const vector<int>& a, int key) {
  int lo = 0, hi = static_cast<int>(a.size()) - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == key) return mid;
    if (a[mid] < key) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`}</code></pre>
              <p className="mt-2 font-mono text-[10px] text-primary">O(log n) time · O(1) space</p>
            </article>

            <article className="min-w-0 rounded-xl border border-line bg-background/60 p-4">
              <h3 className="text-[13px] font-semibold text-foreground">Breadth-first search · C++</h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                Requires &lt;vector&gt;, &lt;queue&gt; and &lt;stdexcept&gt;. Source and neighbor
                indices must be valid; mark vertices when enqueued so each enters once.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-[#080d16] p-3 text-[10.5px] leading-relaxed text-slate-100"><code>{`vector<int> bfs(const vector<vector<int>>& g,
                int source) {
                if (source < 0 || source >= static_cast<int>(g.size()))
                  throw out_of_range("source");
  vector<bool> seen(g.size(), false);
  queue<int> q;
  vector<int> order;
  q.push(source);
  seen[source] = true;
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : g[u]) if (!seen[v]) {
      seen[v] = true;
      q.push(v);
    }
  }
  return order;
}`}</code></pre>
              <p className="mt-2 font-mono text-[10px] text-primary">O(V + E) time · O(V) space</p>
            </article>

            <article className="min-w-0 rounded-xl border border-line bg-background/60 p-4">
              <h3 className="text-[13px] font-semibold text-foreground">ML training step · pseudocode</h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                Keep prediction, loss, gradient calculation and parameter updates as separate steps.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-[#080d16] p-3 text-[10.5px] leading-relaxed text-slate-100"><code>{`function trainStep(model, batch, optimizer):
  prediction = model.forward(batch.inputs)
  loss = lossFunction(prediction, batch.targets)
  gradients = model.backward(loss)
  optimizer.update(model.parameters, gradients)
  return loss

function predict(model, input):
  model.setEvaluationMode()
  return model.forward(input)`}</code></pre>
              <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                Training learns parameters; prediction uses the learned model without an update.
              </p>
            </article>
          </div>
        </section>
      </div>
    </div>
  )
}
