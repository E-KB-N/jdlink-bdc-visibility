import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpDown,
  Building2,
  CheckCircle2,
  CreditCard,
  Fuel,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const DEPOTS = ['All Depots', 'Tema Depot', 'Takoradi Depot', 'Kumasi Depot', 'Tamale Depot'];
const PRODUCTS = ['All Products', 'AGO (Diesel)', 'PMS (Petrol)', 'LPG'];
const WINDOWS = [
  { label: 'Last 30 Days', days: 30 },
  { label: 'Last 60 Days', days: 60 },
  { label: 'Last 90 Days', days: 90 },
];

const DAILY_BASE_DATA = [
  { day: 'Day 1', date: '2026-09-21', depot: 'Tema Depot', product: 'AGO (Diesel)', lifted: 420000, bookStock: 1850000, physicalStock: 1846000, margin: 189000 },
  { day: 'Day 2', date: '2026-09-26', depot: 'Takoradi Depot', product: 'PMS (Petrol)', lifted: 310000, bookStock: 1220000, physicalStock: 1218000, margin: 139500 },
  { day: 'Day 3', date: '2026-10-01', depot: 'Kumasi Depot', product: 'AGO (Diesel)', lifted: 280000, bookStock: 980000, physicalStock: 973500, margin: 126000 },
  { day: 'Day 4', date: '2026-10-06', depot: 'Tamale Depot', product: 'LPG', lifted: 145000, bookStock: 510000, physicalStock: 508200, margin: 72500 },
  { day: 'Day 5', date: '2026-10-11', depot: 'Tema Depot', product: 'PMS (Petrol)', lifted: 390000, bookStock: 1710000, physicalStock: 1705000, margin: 175500 },
  { day: 'Day 6', date: '2026-10-16', depot: 'Takoradi Depot', product: 'AGO (Diesel)', lifted: 340000, bookStock: 1310000, physicalStock: 1300800, margin: 153000 },
  { day: 'Day 7', date: '2026-10-21', depot: 'Kumasi Depot', product: 'PMS (Petrol)', lifted: 265000, bookStock: 940000, physicalStock: 936200, margin: 119250 },
  { day: 'Day 8', date: '2026-10-26', depot: 'Tema Depot', product: 'LPG', lifted: 185000, bookStock: 690000, physicalStock: 688900, margin: 92500 },
  { day: 'Day 9', date: '2026-10-31', depot: 'Tamale Depot', product: 'AGO (Diesel)', lifted: 215000, bookStock: 760000, physicalStock: 754100, margin: 96750 },
  { day: 'Day 10', date: '2026-11-05', depot: 'Tema Depot', product: 'AGO (Diesel)', lifted: 465000, bookStock: 1920000, physicalStock: 1916500, margin: 209250 },
  { day: 'Day 11', date: '2026-11-10', depot: 'Takoradi Depot', product: 'PMS (Petrol)', lifted: 325000, bookStock: 1190000, physicalStock: 1185900, margin: 146250 },
  { day: 'Day 12', date: '2026-11-15', depot: 'Kumasi Depot', product: 'AGO (Diesel)', lifted: 295000, bookStock: 1020000, physicalStock: 1011200, margin: 132750 },
  { day: 'Day 13', date: '2026-11-20', depot: 'Tema Depot', product: 'PMS (Petrol)', lifted: 430000, bookStock: 1680000, physicalStock: 1676000, margin: 193500 },
  { day: 'Day 14', date: '2026-11-25', depot: 'Tamale Depot', product: 'PMS (Petrol)', lifted: 198000, bookStock: 640000, physicalStock: 636800, margin: 89100 },
  { day: 'Day 15', date: '2026-11-30', depot: 'Takoradi Depot', product: 'AGO (Diesel)', lifted: 358000, bookStock: 1295000, physicalStock: 1286500, margin: 161100 },
  { day: 'Day 16', date: '2026-12-04', depot: 'Tema Depot', product: 'AGO (Diesel)', lifted: 492000, bookStock: 1990000, physicalStock: 1987000, margin: 221400 },
  { day: 'Day 17', date: '2026-12-09', depot: 'Kumasi Depot', product: 'LPG', lifted: 162000, bookStock: 580000, physicalStock: 577600, margin: 81000 },
  { day: 'Day 18', date: '2026-12-14', depot: 'Tema Depot', product: 'PMS (Petrol)', lifted: 455000, bookStock: 1750000, physicalStock: 1745200, margin: 204750 },
  { day: 'Day 19', date: '2026-12-18', depot: 'Takoradi Depot', product: 'LPG', lifted: 158000, bookStock: 540000, physicalStock: 538400, margin: 79000 },
];

const DEPOT_RECONCILIATION = [
  { depot: 'Tema Depot', product: 'AGO (Diesel)', openingL: 2450000, receiptsL: 1850000, liftedL: 2120000, bookClosingL: 2180000, physicalClosingL: 2175400, coverDays: 14.2 },
  { depot: 'Tema Depot', product: 'PMS (Petrol)', openingL: 1980000, receiptsL: 1400000, liftedL: 1630000, bookClosingL: 1750000, physicalClosingL: 1745200, coverDays: 11.8 },
  { depot: 'Takoradi Depot', product: 'AGO (Diesel)', openingL: 1510000, receiptsL: 920000, liftedL: 1135000, bookClosingL: 1295000, physicalClosingL: 1286500, coverDays: 9.4 },
  { depot: 'Takoradi Depot', product: 'PMS (Petrol)', openingL: 1320000, receiptsL: 780000, liftedL: 910000, bookClosingL: 1190000, physicalClosingL: 1185900, coverDays: 10.6 },
  { depot: 'Kumasi Depot', product: 'AGO (Diesel)', openingL: 1180000, receiptsL: 650000, liftedL: 810000, bookClosingL: 1020000, physicalClosingL: 1011200, coverDays: 7.9 },
  { depot: 'Kumasi Depot', product: 'LPG', openingL: 620000, receiptsL: 340000, liftedL: 380000, bookClosingL: 580000, physicalClosingL: 577600, coverDays: 12.1 },
  { depot: 'Tamale Depot', product: 'AGO (Diesel)', openingL: 890000, receiptsL: 410000, liftedL: 540000, bookClosingL: 760000, physicalClosingL: 754100, coverDays: 8.5 },
  { depot: 'Tamale Depot', product: 'PMS (Petrol)', openingL: 720000, receiptsL: 360000, liftedL: 440000, bookClosingL: 640000, physicalClosingL: 636800, coverDays: 10.2 },
];

const OMC_ACCOUNTS = [
  { omc: 'Apex Energy Ghana', tier: 'Tier 1', depot: 'Tema Depot', creditLimit: 6500000, balance: 4820000, daysPastDue: 0, status: 'Healthy' },
  { omc: 'Horizon Petroleum', tier: 'Tier 1', depot: 'Tema Depot', creditLimit: 5200000, balance: 4680000, daysPastDue: 18, status: 'Watch' },
  { omc: 'Coastal Oil & Gas', tier: 'Tier 2', depot: 'Takoradi Depot', creditLimit: 3800000, balance: 3640000, daysPastDue: 34, status: 'Overdue' },
  { omc: 'Ashanti Fuel Hub', tier: 'Tier 2', depot: 'Kumasi Depot', creditLimit: 3200000, balance: 2150000, daysPastDue: 4, status: 'Healthy' },
  { omc: 'Savannah Energy Ltd', tier: 'Tier 2', depot: 'Tamale Depot', creditLimit: 2400000, balance: 2290000, daysPastDue: 27, status: 'Watch' },
  { omc: 'Meridian Fuels', tier: 'Tier 1', depot: 'Takoradi Depot', creditLimit: 4500000, balance: 2940000, daysPastDue: 0, status: 'Healthy' },
  { omc: 'Northern Star Oil', tier: 'Tier 3', depot: 'Tamale Depot', creditLimit: 1800000, balance: 1760000, daysPastDue: 41, status: 'Overdue' },
];

const formatNumber = (val) => new Intl.NumberFormat('en-GH').format(Math.round(val));
const formatGHS = (val) => `GHS ${(val / 1000000).toFixed(2)}M`;
const formatLitres = (val) => `${(val / 1000000).toFixed(2)}M L`;

export default function JDLinkOilBDCDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDepot, setSelectedDepot] = useState('All Depots');
  const [selectedProduct, setSelectedProduct] = useState('All Products');
  const [windowDays, setWindowDays] = useState(90);
  const [sortAsc, setSortAsc] = useState(false);

  const filteredDaily = useMemo(() => {
    const cutoff = new Date('2026-12-18');
    cutoff.setDate(cutoff.getDate() - windowDays);
    return DAILY_BASE_DATA.filter((row) => {
      const matchesDepot = selectedDepot === 'All Depots' || row.depot === selectedDepot;
      const matchesProduct = selectedProduct === 'All Products' || row.product === selectedProduct;
      const matchesDate = new Date(row.date) >= cutoff;
      return matchesDepot && matchesProduct && matchesDate;
    });
  }, [selectedDepot, selectedProduct, windowDays]);

  const filteredReconciliation = useMemo(() => {
    const rows = DEPOT_RECONCILIATION.filter((row) => {
      const matchesDepot = selectedDepot === 'All Depots' || row.depot === selectedDepot;
      const matchesProduct = selectedProduct === 'All Products' || row.product === selectedProduct;
      return matchesDepot && matchesProduct;
    }).map((row) => {
      const varianceL = row.physicalClosingL - row.bookClosingL;
      const variancePct = (varianceL / row.bookClosingL) * 100;
      return { ...row, varianceL, variancePct };
    });

    return rows.sort((a, b) =>
      sortAsc ? a.variancePct - b.variancePct : b.variancePct - a.variancePct
    );
  }, [selectedDepot, selectedProduct, sortAsc]);

  const filteredOMCs = useMemo(() => {
    return OMC_ACCOUNTS.filter(
      (row) => selectedDepot === 'All Depots' || row.depot === selectedDepot
    );
  }, [selectedDepot]);

  const kpis = useMemo(() => {
    const totalLifted = filteredDaily.reduce((sum, r) => sum + r.lifted, 0);
    const totalMargin = filteredDaily.reduce((sum, r) => sum + r.margin, 0);
    const totalBook = filteredReconciliation.reduce((sum, r) => sum + r.bookClosingL, 0);
    const totalPhysical = filteredReconciliation.reduce((sum, r) => sum + r.physicalClosingL, 0);
    const variancePct = totalBook > 0 ? ((totalPhysical - totalBook) / totalBook) * 100 : 0;
    const totalCreditLimit = filteredOMCs.reduce((sum, r) => sum + r.creditLimit, 0);
    const totalExposure = filteredOMCs.reduce((sum, r) => sum + r.balance, 0);
    const utilizationPct = totalCreditLimit > 0 ? (totalExposure / totalCreditLimit) * 100 : 0;

    return {
      totalLifted,
      totalMargin,
      variancePct,
      totalExposure,
      utilizationPct,
    };
  }, [filteredDaily, filteredReconciliation, filteredOMCs]);

  const depotBarData = useMemo(() => {
    const grouped = {};
    filteredDaily.forEach((r) => {
      if (!grouped[r.depot]) {
        grouped[r.depot] = { depot: r.depot.replace(' Depot', ''), liftedM: 0, marginK: 0 };
      }
      grouped[r.depot].liftedM += r.lifted / 1000000;
      grouped[r.depot].marginK += r.margin / 1000;
    });
    return Object.values(grouped).map((d) => ({
      ...d,
      liftedM: Number(d.liftedM.toFixed(2)),
      marginK: Number(d.marginK.toFixed(1)),
    }));
  }, [filteredDaily]);

  const tabs = [
    { id: 'overview', label: 'Executive Overview', icon: Activity },
    { id: 'reconciliation', label: 'Depot Reconciliation', icon: Fuel },
    { id: 'credit', label: 'OMC Credit & Aging', icon: CreditCard },
    { id: 'governance', label: 'Data Governance', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-sm tracking-wide">
              JD
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900">
                JD-Link Oil | BDC Commercial & Operational Visibility
              </h1>
              <p className="text-xs text-slate-500">
                Illustrative Analytics Prototype • Synthetic Downstream Petroleum Dataset • Built by Edward Kojo Boateng Ntow
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={windowDays}
              onChange={(e) => setWindowDays(Number(e.target.value))}
              className="text-xs bg-white border border-slate-300 rounded-md px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              {WINDOWS.map((w) => (
                <option key={w.days} value={w.days}>
                  {w.label}
                </option>
              ))}
            </select>
            <select
              value={selectedDepot}
              onChange={(e) => setSelectedDepot(e.target.value)}
              className="text-xs bg-white border border-slate-300 rounded-md px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              {DEPOTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="text-xs bg-white border border-slate-300 rounded-md px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              {PRODUCTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex gap-6 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Total Product Liftings</span>
              <Fuel className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-2 text-2xl font-semibold text-slate-900">
              {formatLitres(kpis.totalLifted)}
            </div>
            <div className="mt-1 text-xs text-emerald-700 font-medium">
              Filtered window ({windowDays} days)
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Estimated Gross Margin</span>
              <TrendingUp className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-2 text-2xl font-semibold text-slate-900">
              {formatGHS(kpis.totalMargin)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Illustrative margin tracking
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Physical vs Book Variance</span>
              <AlertTriangle
                className={`w-4 h-4 ${
                  Math.abs(kpis.variancePct) > 0.5 ? 'text-red-600' : 'text-emerald-600'
                }`}
              />
            </div>
            <div
              className={`mt-2 text-2xl font-semibold ${
                Math.abs(kpis.variancePct) > 0.5 ? 'text-red-600' : 'text-emerald-700'
              }`}
            >
              {kpis.variancePct.toFixed(2)}%
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Tolerance threshold: ±0.50%
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>OMC Credit Exposure</span>
              <Building2 className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-2 text-2xl font-semibold text-slate-900">
              {formatGHS(kpis.totalExposure)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Utilization: {kpis.utilizationPct.toFixed(1)}% of credit limits
            </div>
          </div>
        </div>

        {/* Tab Views */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-5">
              <h2 className="text-sm font-semibold text-slate-900">Lifting Volume Trend (Litres)</h2>
              <p className="text-xs text-slate-500 mb-4">
                Daily product dispatch across selected depots and products
              </p>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={filteredDaily}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis
                      tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                    />
                    <Tooltip
                      formatter={(val) => [`${formatNumber(val)} L`, 'Volume Lifted']}
                    />
                    <Area
                      type="monotone"
                      dataKey="lifted"
                      stroke="#0f172a"
                      fill="#cbd5e1"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <h2 className="text-sm font-semibold text-slate-900">Volume by Depot (Million L)</h2>
              <p className="text-xs text-slate-500 mb-4">
                Regional dispatch distribution
              </p>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={depotBarData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="depot" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip formatter={(val) => [`${val}M L`, 'Total Lifted']} />
                    <Legend />
                    <Bar dataKey="liftedM" name="Million Litres" radius={[4, 4, 0, 0]}>
                      {depotBarData.map((_, idx) => (
                        <Cell
                          key={idx}
                          fill={idx === 0 ? '#0f172a' : idx === 1 ? '#059669' : '#475569'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reconciliation' && (
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Depot Stock Reconciliation & Cover Days
                </h2>
                <p className="text-xs text-slate-500">
                  Comparing book closing stock against physical dip measurements
                </p>
              </div>
              <button
                onClick={() => setSortAsc((prev) => !prev)}
                className="flex items-center gap-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-md px-3 py-1.5 hover:bg-slate-50"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                Sort Variance %
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-5 py-3">Depot</th>
                    <th className="px-5 py-3">Product</th>
                    <th className="px-5 py-3 text-right">Book Closing (L)</th>
                    <th className="px-5 py-3 text-right">Physical Dip (L)</th>
                    <th className="px-5 py-3 text-right">Variance (L)</th>
                    <th className="px-5 py-3 text-right">Variance %</th>
                    <th className="px-5 py-3 text-right">Cover Days</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredReconciliation.map((row, idx) => {
                    const isAlert = Math.abs(row.variancePct) > 0.5;
                    return (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-medium text-slate-900">{row.depot}</td>
                        <td className="px-5 py-3 text-slate-600">{row.product}</td>
                        <td className="px-5 py-3 text-right font-mono text-xs">
                          {formatNumber(row.bookClosingL)}
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-xs">
                          {formatNumber(row.physicalClosingL)}
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-xs">
                          {formatNumber(row.varianceL)}
                        </td>
                        <td
                          className={`px-5 py-3 text-right font-semibold text-xs ${
                            isAlert ? 'text-red-600' : 'text-emerald-700'
                          }`}
                        >
                          {row.variancePct.toFixed(2)}%
                        </td>
                        <td className="px-5 py-3 text-right text-xs text-slate-700">
                          {row.coverDays.toFixed(1)} d
                        </td>
                        <td className="px-5 py-3">
                          {isAlert ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-700 border border-red-200">
                              <AlertTriangle className="w-3 h-3" /> Audit Required
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" /> Within Tolerance
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'credit' && (
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200">
              <h2 className="text-sm font-semibold text-slate-900">
                OMC Credit Exposure & Aging Monitoring
              </h2>
              <p className="text-xs text-slate-500">
                Tracks credit utilization limits and past due balances across partner OMCs
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-5 py-3">OMC Account</th>
                    <th className="px-5 py-3">Tier</th>
                    <th className="px-5 py-3">Primary Depot</th>
                    <th className="px-5 py-3 text-right">Credit Limit</th>
                    <th className="px-5 py-3 text-right">Balance</th>
                    <th className="px-5 py-3 text-right">Utilization</th>
                    <th className="px-5 py-3 text-right">Days Past Due</th>
                    <th className="px-5 py-3">Risk Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredOMCs.map((row, idx) => {
                    const util = (row.balance / row.creditLimit) * 100;
                    return (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-medium text-slate-900">{row.omc}</td>
                        <td className="px-5 py-3 text-slate-600 text-xs">{row.tier}</td>
                        <td className="px-5 py-3 text-slate-600 text-xs">{row.depot}</td>
                        <td className="px-5 py-3 text-right font-mono text-xs">
                          {formatGHS(row.creditLimit)}
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-xs">
                          {formatGHS(row.balance)}
                        </td>
                        <td className="px-5 py-3 text-right text-xs font-medium">
                          {util.toFixed(1)}%
                        </td>
                        <td className="px-5 py-3 text-right text-xs text-slate-700">
                          {row.daysPastDue} days
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded text-xs font-medium border ${
                              row.status === 'Overdue'
                                ? 'bg-red-50 text-red-700 border-red-200'
                                : row.status === 'Watch'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'governance' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                1. Automated Daily Extraction
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Replace manual email consolidation with scheduled Power Automate Desktop and Power Query pipelines pulling depot dip logs, truck loading dockets, and OMC invoices into a unified star schema.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                2. Tolerance Exception Rules
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automatically flag physical versus book stock variances beyond ±0.50% and OMC balances exceeding 90% credit utilization or 30 days past due for immediate operations review.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                3. Single Source of Truth
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Standardize product codes, depot IDs, and calendar tables across SQL, Excel Power Pivot, and Power BI so commercial, finance, and logistics teams reconcile off identical numbers.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}