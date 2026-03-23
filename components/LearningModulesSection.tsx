export default function LearningModulesSection() {
  return (
    <section
      id="modules"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">3 个学习模块</h2>
        <p className="max-w-2xl text-sm leading-6 text-zinc-600">
          先把“能用起来”作为第一目标，再逐步建立方法论。每个模块都围绕真实产出设计。
        </p>
      </div>

      <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
        <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">模块 1</div>
              <div className="mt-1 text-lg font-semibold">AI 入门与工具箱</div>
            </div>
            <div className="rounded-2xl bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
              夯基础
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            <li>认识常见 AI 能力与边界</li>
            <li>常用工具的选择与场景</li>
            <li>建立可复用的学习方式</li>
          </ul>
        </div>

        <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">模块 2</div>
              <div className="mt-1 text-lg font-semibold">Prompt 与工作流</div>
            </div>
            <div className="rounded-2xl bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
              可复制
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            <li>写出稳定的提示词结构</li>
            <li>用模板快速迭代输出质量</li>
            <li>把任务拆成可执行步骤</li>
          </ul>
        </div>

        <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">模块 3</div>
              <div className="mt-1 text-lg font-semibold">从 0 到 1 做产品</div>
            </div>
            <div className="rounded-2xl bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
              真产出
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            <li>选题、定位、核心价值</li>
            <li>原型、验证、改进路线</li>
            <li>发布与收集第一批反馈</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

