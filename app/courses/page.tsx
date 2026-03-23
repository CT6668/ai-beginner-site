import SiteHeader from "../../components/SiteHeader";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900">
      <SiteHeader />

      <main>
        <section className="mx-auto w-full max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-20 sm:pb-16">
          <div className="flex flex-col gap-3">
            <p className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600">
              面向零基础 AI 学习者 · 3 门实操课程
            </p>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl md:text-6xl">
              课程体系
            </h1>
            <p className="max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              按“先做出来，再理解”的节奏学习。每门课都围绕真实产出，让你在课程结束时拿到可以展示、可以复用的成果。
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
            <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">课程 1</div>
                  <div className="mt-1 text-lg font-semibold">AI 入门与工具箱</div>
                </div>
                <div className="rounded-2xl bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
                  从 0 开始
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-600">
                认识常见 AI 能力与边界，学会选择合适的工具，并建立一套可复用的学习节奏。
              </p>
              <a
                href="#"
                className="mt-auto inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-7 text-sm font-semibold text-white shadow-md shadow-zinc-900/20 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
              >
                咨询学习
              </a>
            </div>

            <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">课程 2</div>
                  <div className="mt-1 text-lg font-semibold">Prompt 与工作流</div>
                </div>
                <div className="rounded-2xl bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                  可复制
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-600">
                把任务拆成步骤，学习稳定的提示词结构，用模板迭代输出质量，快速做出可展示的结果。
              </p>
              <a
                href="#"
                className="mt-auto inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-7 text-sm font-semibold text-white shadow-md shadow-zinc-900/20 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
              >
                咨询学习
              </a>
            </div>

            <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">课程 3</div>
                  <div className="mt-1 text-lg font-semibold">从 0 到 1 做产品</div>
                </div>
                <div className="rounded-2xl bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
                  真产出
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-600">
                从选题、定位到原型验证，完成一个能演示的 AI 产品原型，并学会如何上线与收集反馈。
              </p>
              <a
                href="#"
                className="mt-auto inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-7 text-sm font-semibold text-white shadow-md shadow-zinc-900/20 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
              >
                咨询学习
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

