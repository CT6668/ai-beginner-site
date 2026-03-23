import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-20 sm:pb-16">
      <div className="grid items-center gap-10 lg:gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600">
            面向零基础 AI 学习者 · 结构化学习路径
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl md:text-6xl">
            给 AI 小白的实操
            <br />
            学习平台
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
            不用先学复杂理论，直接跟做项目，用 AI 真正做出能展示、能复用、能拿结果的作品。
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/courses"
              className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-7 text-sm font-semibold text-white shadow-md shadow-zinc-900/20 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
            >
              领取 7 天 AI 上手清单
            </Link>
            <a
              href="#modules"
              className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-7 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20"
            >
              查看实操课程gogogo
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-medium">先做出来，再理解</div>
              <div className="mt-1 text-sm text-zinc-600">先做出来，再理解</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-medium">每一步都有明确结果</div>
              <div className="mt-1 text-sm text-zinc-600">每一步都有明确结果</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-medium">用 AI 陪你完成，而不是自己硬扛</div>
              <div className="mt-1 text-sm text-zinc-600">用 AI 陪你完成，而不是自己硬扛</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-b from-zinc-50 to-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">学习看板</div>
                <div className="mt-1 text-xs text-zinc-500">你将完成的关键里程碑</div>
              </div>
              <div className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600">
                示例
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {[
                { title: "目标用户与场景", desc: "把想法变成清晰需求" },
                { title: "Prompt 模板与迭代", desc: "让 AI 输出稳定可控" },
                { title: "产品原型与验证", desc: "做出能演示的版本" },
                { title: "上线与增长起步", desc: "把产品发出去并获取反馈" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
                >
                  <div className="text-sm font-medium">{item.title}</div>
                  <div className="mt-1 text-sm text-zinc-600">{item.desc}</div>
                </div>
              ))}
            </div>

            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-zinc-900/5 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

