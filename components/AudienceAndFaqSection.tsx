export default function AudienceAndFaqSection() {
  return (
    <>
      <section id="audience" className="bg-zinc-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight">适合人群</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                你不需要“先学会所有东西”。只要你愿意动手，我们就从最小可行的产出开始。
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { t: "完全零基础", d: "完全零基础，想真正开始学 AI 的人" },
                  {
                    t: "副业 / 个人产品",
                    d: "想做副业、做个人产品、做小项目的人",
                  },
                  {
                    t: "产品 / 运营 / 自由职业",
                    d: "产品经理、运营、自由职业者、个体创业者",
                  },
                  { t: "不想只看概念", d: "不想只看概念，想直接动手拿结果的人" },
                ].map((item) => (
                  <div
                    key={item.t}
                    className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
                  >
                    <div className="text-sm font-semibold">{item.t}</div>
                    <div className="mt-2 text-sm text-zinc-600">{item.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold tracking-tight">常见问题（FAQ）</h2>
          <p className="max-w-2xl text-sm leading-6 text-zinc-600">
            这里先放最常见的几个问题，后续你可以随时增删。
          </p>
        </div>

        <div className="mt-8 grid gap-4">
          {[
            {
              q: "我完全没有编程基础，能学吗？",
              a: "可以。这里的学习方式不是先背很多语法，而是先跟着做出结果，再慢慢理解背后的逻辑。",
            },
            {
              q: "学完之后，我能得到什么？",
              a: "你会做出自己的网页、小程序或产品原型，也会学会怎么用 AI 帮你更快完成开发和交付。",
            },
            {
              q: "这套内容和普通 AI 教程有什么区别？",
              a: "这里不是只讲工具功能，而是围绕真实项目来学。每一步都强调实操、结果和可复用的方法。",
            },
          ].map((item) => (
            <div
              key={item.q}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="text-sm font-semibold">{item.q}</div>
              <div className="mt-2 text-sm leading-6 text-zinc-600">{item.a}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

