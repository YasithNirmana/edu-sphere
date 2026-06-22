import { prisma } from "@/lib/prisma";
import { GraduationCap, Users, DollarSign, TrendingUp, CreditCard, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const studentCount = await prisma.studentInfo.count();
    return {
      students: studentCount,
      staff: 125,
      status: "Operational",
    };
  } catch (error) {
    console.error("Database status check failed:", error);
    return {
      students: 0,
      staff: 0,
      status: "Offline",
    };
  }
}

export default async function Home() {
  const stats = await getStats();

  const funnelStages = [
    { name: "Applications", count: 250, percentage: 100, conversion: 100, bg: "bg-primary/15 dark:bg-primary/25", border: "border-primary/25 dark:border-primary/35", text: "text-primary dark:text-primary-foreground", badgeBg: "bg-primary/20 dark:bg-primary/30" },
    { name: "Interviews", count: 180, percentage: 72, conversion: 72.0, bg: "bg-primary/10 dark:bg-primary/20", border: "border-primary/20 dark:border-primary/30", text: "text-primary/90 dark:text-primary-foreground/90", badgeBg: "bg-primary/15 dark:bg-primary/25" },
    { name: "Offers", count: 120, percentage: 48, conversion: 66.7, bg: "bg-primary/5 dark:bg-primary/15", border: "border-primary/15 dark:border-primary/20", text: "text-primary/80 dark:text-primary-foreground/80", badgeBg: "bg-primary/10 dark:bg-primary/20" },
    { name: "Accepted", count: 95, percentage: 38, conversion: 79.2, bg: "bg-primary/5 dark:bg-primary/10", border: "border-primary/10 dark:border-primary/15", text: "text-primary/70 dark:text-primary-foreground/75", badgeBg: "bg-primary/8 dark:bg-primary/15" },
    { name: "Enrolled", count: 89, percentage: 35.6, conversion: 93.7, bg: "bg-primary/5 dark:bg-primary/10", border: "border-primary/10 dark:border-primary/15", text: "text-primary/70 dark:text-primary-foreground/75", badgeBg: "bg-primary/8 dark:bg-primary/15" },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      {/* Grid of Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Students Card */}
        <div className="group relative overflow-hidden border border-border/80 rounded-2xl bg-card text-card-foreground p-5 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 hover:border-blue-500/30">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-blue-500 blur-2xl opacity-10 dark:opacity-15 group-hover:opacity-20 transition-all duration-300" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Enrolled Students
              </span>
              <p className="text-3xl font-extrabold tracking-tight text-foreground">{stats.students}</p>
            </div>
            <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
              <GraduationCap className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 relative z-10">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <ArrowUpRight className="h-3 w-3" /> +4.2%
            </span>
            <span className="text-xs text-muted-foreground">vs last semester</span>
          </div>
        </div>

        {/* Total Staff Card */}
        <div className="group relative overflow-hidden border border-border/80 rounded-2xl bg-card text-card-foreground p-5 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 hover:border-violet-500/30">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-violet-500 blur-2xl opacity-10 dark:opacity-15 group-hover:opacity-20 transition-all duration-300" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Total Staff
              </span>
              <p className="text-3xl font-extrabold tracking-tight text-foreground">{stats.staff}</p>
            </div>
            <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400 group-hover:scale-110 transition-transform duration-300">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 relative z-10">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-violet-500/10 px-2 py-0.5 text-xs font-semibold text-violet-600 dark:text-violet-400">
              Active
            </span>
            <span className="text-xs text-muted-foreground">12 departments</span>
          </div>
        </div>

        {/* Revenue Card */}
        <div className="group relative overflow-hidden border border-border/80 rounded-2xl bg-card text-card-foreground p-5 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 hover:border-emerald-500/30">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-emerald-500 blur-2xl opacity-10 dark:opacity-15 group-hover:opacity-20 transition-all duration-300" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Revenue
              </span>
              <p className="text-3xl font-extrabold tracking-tight text-foreground">$87.9K</p>
            </div>
            <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 relative z-10">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="h-3 w-3" /> +12.4%
            </span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        </div>

        {/* Outstanding Balance Card */}
        <div className="group relative overflow-hidden border border-border/80 rounded-2xl bg-card text-card-foreground p-5 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 hover:border-amber-500/30">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-amber-500 blur-2xl opacity-10 dark:opacity-15 group-hover:opacity-20 transition-all duration-300" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Outstanding Balance
              </span>
              <p className="text-3xl font-extrabold tracking-tight text-foreground">$12.3K</p>
            </div>
            <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300">
              <CreditCard className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 relative z-10">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              Pending
            </span>
            <span className="text-xs text-muted-foreground">8.4% of total billed</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Admissions Funnel Chart */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs relative overflow-hidden flex flex-col justify-between">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-foreground">Admissions Conversion Funnel</h3>
            <p className="text-xs text-muted-foreground">Current academic cycle progression metrics</p>
          </div>

          <div className="flex flex-col items-center w-full max-w-md mx-auto space-y-0.5">
            {funnelStages.map((stage, idx) => (
              <div key={stage.name} className="w-full flex flex-col items-center">
                {idx > 0 && (
                  <div className="flex flex-col items-center my-1 relative w-full h-8 justify-center">
                    {/* Vertical connector line */}
                    <div className="w-0.5 h-full bg-linear-to-b from-muted-foreground/20 to-muted-foreground/5" />
                    {/* Conversion rate badge */}
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card border border-border px-2 py-0.5 rounded-full text-[10px] font-semibold text-muted-foreground whitespace-nowrap shadow-2xs">
                      {stage.conversion}% conversion
                    </span>
                  </div>
                )}

                <div
                  style={{ width: `${stage.percentage}%` }}
                  className={`group/item relative flex items-center justify-between p-3.5 rounded-xl border ${stage.border} ${stage.bg} text-foreground shadow-2xs hover:shadow-xs hover:scale-[1.02] transition-all duration-300 min-w-[170px] select-none`}
                >
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 rounded-xl" />

                  <div className="flex items-center gap-2.5 relative z-10">
                    <span className={`flex size-6 items-center justify-center rounded ${stage.badgeBg} ${stage.text} text-xs font-bold leading-none`}>
                      {idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold tracking-tight text-foreground">{stage.name}</span>
                  </div>

                  <div className="text-right pl-2 relative z-10 flex flex-col items-end">
                    <span className="text-sm sm:text-base font-extrabold text-foreground leading-none">{stage.count}</span>
                    <span className="text-[9px] text-muted-foreground font-medium mt-0.5">
                      {stage.percentage}% yield
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications Card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs relative overflow-hidden flex flex-col justify-between h-full">
          <div className="flex flex-col h-full">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-foreground">Recent Applications</h3>
              <p className="text-xs text-muted-foreground">Latest admission registrations and status updates</p>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground font-semibold">
                    <th className="pb-3 font-medium">Student</th>
                    <th className="pb-3 font-medium">Year</th>
                    <th className="pb-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-xs sm:text-sm">
                  {[
                    { name: "Amara Silva", year: "Freshman", status: "Enrolled", statusStyle: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 dark:bg-emerald-500/20" },
                    { name: "Liam Chen", year: "Transfer", status: "Interviewing", statusStyle: "bg-blue-500/10 text-blue-700 dark:text-blue-400 dark:bg-blue-500/20" },
                    { name: "Sophia Martinez", year: "Freshman", status: "Offer Made", statusStyle: "bg-violet-500/10 text-violet-700 dark:text-violet-400 dark:bg-violet-500/20" },
                    { name: "Omar Yusuf", year: "Graduate", status: "Accepted", statusStyle: "bg-teal-500/10 text-teal-700 dark:text-teal-400 dark:bg-teal-500/20" },
                    { name: "Chloe Henderson", year: "Freshman", status: "Applied", statusStyle: "bg-slate-500/10 text-slate-700 dark:text-slate-400 dark:bg-slate-500/20" },
                    { name: "Ji-Woo Kim", year: "Graduate", status: "Enrolled", statusStyle: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 dark:bg-emerald-500/20" },
                    { name: "Omar Yusuf", year: "Graduate", status: "Accepted", statusStyle: "bg-teal-500/10 text-teal-700 dark:text-teal-400 dark:bg-teal-500/20" },
                    { name: "Chloe Henderson", year: "Freshman", status: "Applied", statusStyle: "bg-slate-500/10 text-slate-700 dark:text-slate-400 dark:bg-slate-500/20" },
                    { name: "Ji-Woo Kim", year: "Graduate", status: "Enrolled", statusStyle: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 dark:bg-emerald-500/20" },
                    { name: "Omar Yusuf", year: "Graduate", status: "Accepted", statusStyle: "bg-teal-500/10 text-teal-700 dark:text-teal-400 dark:bg-teal-500/20" }
                  ].map((row, idx) => (
                    <tr key={idx} className="group/row hover:bg-muted/30 transition-colors">
                      <td className="py-3 font-medium text-foreground">{row.name}</td>
                      <td className="py-3 text-muted-foreground">{row.year}</td>
                      <td className="py-3 text-right">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${row.statusStyle}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 border-t border-border pt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Showing 10 latest entries</span>
            <Link href="/students" className="text-primary hover:underline font-medium">
              View directory &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* System info / logs */}
      <div className="border border-border rounded-xl bg-card text-card-foreground p-5 shadow-xs">
        <h2 className="font-semibold text-base mb-2">Platform Context</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Database synchronization is powered by Prisma ORM connected to PostgreSQL. To test student additions or schema adjustments, navigate to the <Link href="/students" className="text-primary underline hover:text-primary/80">Students Directory</Link>.
        </p>
      </div>
    </div>
  );
}
