"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type PackageKey = "A" | "B" | "C" | "D" | "F" | "G" | "I2" | "PMEC";

type SummaryKpi = {
  label: string;
  value: string;
  helper: string;
};

type PackagePayment = {
  key: PackageKey;
  name: string;
  paid: number;
  value: number;
};

type PsCard = {
  key: PackageKey;
  total: number;
  used: number;
  inReview: number;
};

type CoStatus = "Proposed" | "In Review" | "Approved" | "Rejected";

type ChangeOrderRow = {
  id: string;
  pkg: PackageKey;
  title: string;
  status: CoStatus;
  est: string;
  actual: string | null;
  variance: string | null;
  date: string;
};

const summaryKpis: SummaryKpi[] = [
  {
    label: "Actual Total Contract Value",
    value: "AED 813,800,000",
    helper: "Base AED 803,000,000 • +COs AED 8,120,000 • +Claims AED 2,680,000",
  },
  {
    label: "Paid to Date",
    value: "AED 316,500,000",
    helper: "of Actual Value • 39% paid",
  },
  {
    label: "Change Orders (COs)",
    value: "9",
    helper: "Approved 4 • In Review 2 • Proposed 3 • Rejected 0",
  },
  {
    label: "Claims",
    value: "8",
    helper: "Approved 3 • In Review 2 • Submitted 2 • Rejected 1",
  },
];

const packageCircleColors: Record<PackageKey, string> = {
  A: "bg-blue-600",
  B: "bg-emerald-500",
  C: "bg-orange-500",
  D: "bg-rose-500",
  F: "bg-purple-500",
  G: "bg-teal-500",
  I2: "bg-amber-500",
  PMEC: "bg-fuchsia-600",
};

const packagePayments: PackagePayment[] = [
  { key: "A", name: "Package A - Systems", paid: 48_000_000, value: 120_000_000 },
  { key: "B", name: "Package B - Track", paid: 41_000_000, value: 95_000_000 },
  { key: "C", name: "Package C - Civil", paid: 72_000_000, value: 180_000_000 },
  { key: "D", name: "Package D - Stations", paid: 19_000_000, value: 85_000_000 },
  { key: "F", name: "Package F - Rolling Stock", paid: 109_000_000, value: 210_000_000 },
  { key: "G", name: "Package G - O&M", paid: 9_500_000, value: 60_000_000 },
  { key: "I2", name: "Package I2 - Integration", paid: 11_000_000, value: 35_000_000 },
  { key: "PMEC", name: "PMEC - Consulting", paid: 7_000_000, value: 18_000_000 },
];

const psCards: PsCard[] = [
  { key: "A", total: 10_000_000, used: 2_200_000, inReview: 3_500_000 },
  { key: "B", total: 7_500_000, used: 2_325_000, inReview: 900_000 },
  { key: "C", total: 12_000_000, used: 5_280_000, inReview: 3_600_000 },
  { key: "D", total: 4_000_000, used: 400_000, inReview: 720_000 },
  { key: "F", total: 8_500_000, used: 4_335_000, inReview: 1_785_000 },
  { key: "G", total: 2_500_000, used: 150_000, inReview: 225_000 },
  { key: "I2", total: 3_200_000, used: 896_000, inReview: 224_000 },
  { key: "PMEC", total: 1_800_000, used: 216_000, inReview: 180_000 },
];

const changeOrders: ChangeOrderRow[] = [
  {
    id: "CO-A-001",
    pkg: "A",
    title: "Scope Interface Adjustment",
    status: "In Review",
    est: "AED 3,200,000",
    actual: null,
    variance: null,
    date: "05 Sept 2025",
  },
  {
    id: "CO-A-002",
    pkg: "A",
    title: "Cybersecurity Upgrade",
    status: "Proposed",
    est: "AED 1,150,000",
    actual: null,
    variance: null,
    date: "10 Oct 2025",
  },
  {
    id: "CO-B-001",
    pkg: "B",
    title: "Ballast Spec Update",
    status: "Approved",
    est: "AED 2,000,000",
    actual: "AED 1,850,000",
    variance: "-AED 150,000",
    date: "22 Jul 2025",
  },
  {
    id: "CO-C-004",
    pkg: "C",
    title: "Retaining Wall Change",
    status: "Approved",
    est: "AED 4,900,000",
    actual: "AED 5,200,000",
    variance: "AED 300,000",
    date: "30 Mar 2025",
  },
  {
    id: "CO-D-003",
    pkg: "D",
    title: "Station Canopy Redesign",
    status: "In Review",
    est: "AED 2,700,000",
    actual: null,
    variance: null,
    date: "18 Sept 2025",
  },
  {
    id: "CO-F-002",
    pkg: "F",
    title: "Brake System Mod",
    status: "Proposed",
    est: "AED 6,000,000",
    actual: null,
    variance: null,
    date: "08 Oct 2025",
  },
  {
    id: "CO-G-005",
    pkg: "G",
    title: "Maintenance Tooling",
    status: "Approved",
    est: "AED 800,000",
    actual: "AED 780,000",
    variance: "-AED 20,000",
    date: "11 May 2025",
  },
];

const coStatusColor: Record<CoStatus, string> = {
  "Proposed": "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100",
  "In Review": "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-100",
  "Approved": "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100",
  "Rejected": "bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-100",
};

const statusFilters: (CoStatus | "All")[] = ["All", "Proposed", "In Review", "Approved", "Rejected"];

export default function DashboardPage() {
  const [pkgFilter, setPkgFilter] = useState<PackageKey | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CoStatus | "All">("All");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("theme");
    if (!stored) {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", prefersDark);
      return;
    }
    document.documentElement.classList.toggle("dark", stored === "dark");
  }, []);

  const filteredCos = changeOrders.filter((co) => {
    const pkgOk = pkgFilter === "ALL" || co.pkg === pkgFilter;
    const searchOk =
      !search ||
      co.title.toLowerCase().includes(search.toLowerCase()) ||
      co.id.toLowerCase().includes(search.toLowerCase());
    const statusOk = statusFilter === "All" || co.status === statusFilter;
    return pkgOk && searchOk && statusOk;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Project Control &amp; Contract Management Dashboard
            </h1>
            <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
              Real-time visibility over Payments, COs, Claims, AP, and Provisional Sums across all contracts.
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Export buttons */}
        <div className="flex flex-wrap gap-3">
          <Button size="lg" className="rounded-full px-6 shadow-soft">
            Export Summary
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-6">
            Export Payments
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-6">
            Export COs
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-6">
            Export Claims
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-6">
            Export PS
          </Button>
        </div>

        {/* Packages + search + period filters */}
        <Card className="border-dashed">
          <CardContent className="pt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground">Packages:</span>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(packageCircleColors) as PackageKey[]).map((pkg) => (
                  <button
                    key={pkg}
                    onClick={() => setPkgFilter(pkgFilter === pkg ? "ALL" : pkg)}
                    className={cn(
                      "h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold text-white transition",
                      packageCircleColors[pkg],
                      pkgFilter === pkg && "ring-2 ring-offset-2 ring-offset-background ring-primary"
                    )}
                  >
                    {pkg}
                  </button>
                ))}
                <button
                  onClick={() => setPkgFilter("ALL")}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium border",
                    pkgFilter === "ALL"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "text-muted-foreground border-border"
                  )}
                >
                  All
                </button>
                <button
                  onClick={() => setPkgFilter("ALL")}
                  className="px-3 py-1 rounded-full text-xs font-medium text-muted-foreground hover:bg-muted"
                >
                  None
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 justify-between">
              <div className="flex-1 min-w-[220px] max-w-md">
                <Input
                  placeholder="Search titles or CO IDs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-10 rounded-full"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {["All", "Last 30d", "Last 60d", "Last 90d", "YTD"].map((label, idx) => (
                  <button
                    key={label}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium border",
                      idx === 0
                        ? "bg-foreground text-background border-foreground"
                        : "border-transparent bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary KPIs */}
        <div className="grid gap-4 md:grid-cols-4">
          {summaryKpis.map((kpi) => (
            <Card key={kpi.label} className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
                  {kpi.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-xl font-semibold">{kpi.value}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{kpi.helper}</p>
                {kpi.label === "Paid to Date" && (
                  <div className="space-y-1">
                    <Progress value={39} />
                    <p className="text-[11px] text-muted-foreground">39% of Actual Contract Value</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payments by Contract */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold tracking-tight">Payments by Contract</h2>
            <Button variant="outline" size="sm" className="rounded-full">
              Export CSV
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {packagePayments.map((pkg) => {
              const pct = Math.round((pkg.paid / pkg.value) * 100);
              return (
                <Card key={pkg.key} className="shadow-soft border-[1.5px]">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <Badge
                          variant="outline"
                          className={cn(
                            "rounded-full text-[11px] font-semibold border-0 px-2 py-0.5 text-white",
                            packageCircleColors[pkg.key]
                          )}
                        >
                          {pkg.key}
                        </Badge>
                        <div className="text-sm font-medium leading-snug">{pkg.name}</div>
                      </div>
                      <div className="text-2xl font-semibold">{pct}%</div>
                    </div>
                    <div className="space-y-2">
                      <Progress value={pct} />
                      <div className="flex justify-between text-[11px] text-muted-foreground">
                        <span>
                          Paid: <span className="font-medium">AED {pkg.paid.toLocaleString()}</span>
                        </span>
                        <span>
                          Value: <span className="font-medium">AED {pkg.value.toLocaleString()}</span>
                        </span>
                      </div>
                    </div>
                    <Button size="sm" className="w-full rounded-full text-xs">
                      Details
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Provisional Sum */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold tracking-tight">Provisional Sum Utilization</h2>
            <Button variant="outline" size="sm" className="rounded-full">
              Export CSV
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {psCards.map((ps) => {
              const remaining = ps.total - ps.used - ps.inReview;
              const usedPct = Math.round((ps.used / ps.total) * 100);
              const inReviewPct = Math.round((ps.inReview / ps.total) * 100);
              const remainingPct = Math.max(0, 100 - usedPct - inReviewPct);
              return (
                <Card key={ps.key} className="shadow-soft border-[1.5px]">
                  <CardContent className="pt-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <Badge
                          variant="outline"
                          className={cn(
                            "rounded-full text-[11px] font-semibold border-0 px-2 py-0.5 text-white",
                            packageCircleColors[ps.key]
                          )}
                        >
                          {ps.key}
                        </Badge>
                        <div className="text-sm font-medium leading-snug">Package {ps.key}</div>
                      </div>
                      <div className="text-xs text-muted-foreground text-right">
                        <div className="uppercase tracking-wide font-semibold mb-1">
                          Total Provisional Sum
                        </div>
                        <div className="text-base font-semibold">
                          AED {ps.total.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span>Used</span>
                        <span className="font-medium">
                          AED {ps.used.toLocaleString()} • {usedPct}%
                        </span>
                      </div>
                      <Progress value={usedPct} />
                      <div className="flex items-center justify-between text-[11px]">
                        <span>In Review</span>
                        <span className="font-medium">
                          AED {ps.inReview.toLocaleString()} • {inReviewPct}%
                        </span>
                      </div>
                      <Progress value={inReviewPct} />
                      <div className="flex items-center justify-between text-[11px]">
                        <span>Remaining</span>
                        <span className="font-medium">
                          AED {remaining.toLocaleString()} • {remainingPct}%
                        </span>
                      </div>
                      <Progress value={remainingPct} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Change Orders Table */}
        <section className="space-y-3 mb-8">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold tracking-tight">Change Orders (COs)</h2>
            <div className="flex items-center gap-2">
              <div className="flex flex-wrap gap-1">
                {statusFilters.map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status === "All" ? "All" : status)}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium",
                      statusFilter === status || (status === "All" && statusFilter === "All")
                        ? "bg-foreground text-background"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
              <Button variant="outline" size="sm" className="rounded-full">
                Export CSV
              </Button>
            </div>
          </div>

          <Card className="overflow-hidden shadow-soft">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 text-left">CO ID</th>
                      <th className="px-4 py-3 text-left">Package</th>
                      <th className="px-4 py-3 text-left">Title</th>
                      <th className="px-4 py-3 text-left">Status</th>
                      <th className="px-4 py-3 text-left">Estimated</th>
                      <th className="px-4 py-3 text-left">Actual</th>
                      <th className="px-4 py-3 text-left">Variance</th>
                      <th className="px-4 py-3 text-left">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCos.map((co, index) => (
                      <tr
                        key={co.id}
                        className={cn(
                          "border-t border-border",
                          index % 2 === 0 ? "bg-background" : "bg-muted/40"
                        )}
                      >
                        <td className="px-4 py-2 whitespace-nowrap font-medium">{co.id}</td>
                        <td className="px-4 py-2 whitespace-nowrap">
                          <span
                            className={cn(
                              "inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold text-white",
                              packageCircleColors[co.pkg]
                            )}
                          >
                            {co.pkg}
                          </span>
                        </td>
                        <td className="px-4 py-2 min-w-[220px]">{co.title}</td>
                        <td className="px-4 py-2 whitespace-nowrap">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium",
                              coStatusColor[co.status]
                            )}
                          >
                            {co.status}
                          </span>
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap">{co.est}</td>
                        <td className="px-4 py-2 whitespace-nowrap">{co.actual ?? "—"}</td>
                        <td
                          className={cn(
                            "px-4 py-2 whitespace-nowrap",
                            co.variance?.startsWith("-AED") ? "text-emerald-600" : "",
                            co.variance && !co.variance.startsWith("-AED") ? "text-rose-600" : ""
                          )}
                        >
                          {co.variance ?? "—"}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap">{co.date}</td>
                      </tr>
                    ))}
                    {filteredCos.length === 0 && (
                      <tr>
                        <td
                          colSpan={8}
                          className="px-4 py-6 text-center text-sm text-muted-foreground"
                        >
                          No change orders match the selected filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
