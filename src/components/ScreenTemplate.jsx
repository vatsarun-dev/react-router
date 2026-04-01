const stats = [
  { label: "Visitors", value: "24.8K", change: "+8.2%" },
  { label: "Revenue", value: "$18.4K", change: "+4.6%" },
  { label: "Conversion", value: "6.31%", change: "+1.3%" },
];

const ScreenTemplate = ({ title, tag = "Dashboard Page" }) => {
  return (
    <section className="p-6 md:p-8">
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-[28px] border border-[var(--panel-border)] bg-[var(--panel-bg)] p-7 shadow-[var(--soft-shadow)] backdrop-blur">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                {tag}
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">
                {title}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                This screen is connected through declarative routing and kept
                inside the admin layout so every route feels like part of the
                same dashboard experience.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-lg">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                Status
              </p>
              <p className="mt-1 text-lg font-medium">Live Route</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white/80 p-4"
              >
                <p className="text-sm text-slate-500">{item.label}</p>
                <div className="mt-3 flex items-end justify-between gap-3">
                  <p className="text-2xl font-semibold text-slate-900">
                    {item.value}
                  </p>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                    {item.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[28px] border border-[var(--panel-border)] bg-white p-6 shadow-[var(--soft-shadow)]">
            <p className="text-sm font-medium text-slate-500">Quick Summary</p>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  Active View
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  {title}
                </p>
              </div>
              <div className="rounded-2xl bg-blue-50 p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-blue-400">
                  Routing
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Powered by React Router with shared layout context for the
                  sidebar and top navigation.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[var(--panel-border)] bg-white p-6 shadow-[var(--soft-shadow)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Progress</p>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                This Week
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {[72, 58, 86].map((value, index) => (
                <div key={value}>
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
                    <span>Module {index + 1}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-slate-900"
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScreenTemplate;
