export default function CtaFooterSection() {
  return (
    <section id="cta" className="bg-zinc-900">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              今天就开始，用 30 天做出第一个真实产品
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-300">
              这是一个首页骨架示例：结构完整、文案可信、无接口依赖。你可以在此基础上继续补充课程细节、价格、案例与报名入口。
            </p>
          </div>
          <div className="md:col-span-4 md:flex md:justify-end">
            <a
              href="#"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-zinc-900 shadow-md shadow-black/20 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 md:w-auto"
            >
              领取 7 天 AI 上手清单
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} AI 小白实战营 · 让学习更简单，让产出更确定
        </div>
      </div>
    </section>
  );
}

