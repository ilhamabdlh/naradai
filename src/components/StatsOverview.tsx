import { TrendingUp, TrendingDown, AlertTriangle, Users } from "lucide-react";

export function StatsOverview() {
  const stats = [
    {
      label: "Conversations Analyzed",
      value: "847.2K",
      change: "+12.5%",
      trend: "up",
      icon: Users,
    },
    {
      label: "Sentiment Score",
      value: "72",
      change: "-3.2%",
      trend: "down",
      icon: TrendingDown,
    },
    {
      label: "Active Issues",
      value: "23",
      change: "+8",
      trend: "up",
      icon: AlertTriangle,
    },
    {
      label: "Engagement Rate",
      value: "8.4%",
      change: "+2.1%",
      trend: "up",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="relative overflow-hidden rounded-2xl bg-white backdrop-blur-sm border border-slate-200 p-6 hover:border-violet-300 transition-colors shadow-sm hover:shadow-md"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-100 to-cyan-100 flex items-center justify-center">
                <Icon className="w-6 h-6 text-violet-600" />
              </div>
              <span
                className={`flex items-center gap-1 text-sm px-2.5 py-1 rounded-full ${
                  stat.trend === "up"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div>
              <div className="text-3xl text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}