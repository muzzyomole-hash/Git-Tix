
const stats = [
  {
    title: "Total Users",
    value: "120",
    icon: "👥",
    description: "Registered accounts",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Total Events",
    value: "35",
    icon: "🎪",
    description: "Events on GateTix",
    color: "bg-amber-100 text-amber-700",
  },
  {
    title: "Tickets Sold",
    value: "450",
    icon: "🎟️",
    description: "Tickets purchased",
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Total Revenue",
    value: "₦2,500,000",
    icon: "💰",
    description: "Total ticket revenue",
    color: "bg-purple-100 text-purple-700",
  },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-5 md:p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
              GateTix Management
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
              Admin Dashboard
            </h1>

            <p className="text-slate-500 mt-2">
              Manage your platform and monitor its performance.
            </p>
          </div>

          <div className="bg-white rounded-xl px-5 py-3 shadow-sm border border-slate-200">
            <p className="text-xs text-slate-400 font-semibold uppercase">
              Account status
            </p>
            <p className="text-green-600 font-bold mt-1">
              ● Administrator
            </p>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="bg-slate-900 rounded-2xl p-7 md:p-10 text-white mb-8 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <p className="text-amber-400 font-semibold mb-3">
              WELCOME BACK, ADMIN 👋
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Your events. Your platform. Your control.
            </h2>

            <p className="text-slate-300 leading-relaxed">
              Keep track of users, events, ticket sales and revenue
              from one convenient dashboard.
            </p>
          </div>

          <div className="absolute -right-10 -bottom-20 w-64 h-64 rounded-full border-[35px] border-amber-400/10" />
          <div className="absolute right-20 -top-20 w-40 h-40 rounded-full border-[25px] border-white/5" />
        </div>

        {/* Statistics */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Platform Overview
          </h2>
          <span className="text-sm text-slate-500">
            Demo statistics
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${stat.color}`}>
                  {stat.icon}
                </div>

                <span className="text-green-600 text-sm font-semibold">
                  Overview
                </span>
              </div>

              <p className="text-slate-500 text-sm font-medium">
                {stat.title}
              </p>

              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2 break-words">
                {stat.value}
              </h3>

              <p className="text-xs text-slate-400 mt-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-bold text-slate-900 mb-5">
          Quick Actions
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-3xl mb-4">👥</div>
            <h3 className="font-bold text-lg text-slate-900">
              Manage Users
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Monitor registered attendees and organisers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-3xl mb-4">🎪</div>
            <h3 className="font-bold text-lg text-slate-900">
              Manage Events
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Keep track of events created on the platform.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-3xl mb-4">🎟️</div>
            <h3 className="font-bold text-lg text-slate-900">
              Ticket Monitoring
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Monitor ticket purchases and booking activity.
            </p>
          </div>

        </div>

        {/* Activity Section */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Recent Activity
          </h2>

          <p className="text-slate-500 text-sm mb-5">
            Your platform activity will appear here.
          </p>

          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
              🎉
            </div>

            <div>
              <p className="font-semibold text-slate-800">
                Welcome to GateTix Admin
              </p>
              <p className="text-sm text-slate-500">
                Your administration dashboard is ready.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-slate-400 mt-10">
          © 2026 GateTix. All rights reserved.
        </p>

      </div>
    </div>
  );
}
