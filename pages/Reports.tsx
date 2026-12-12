import { Link } from 'react-router-dom';

const primaryReports = [
  {
    path: '/reports/all-sales-ledger',
    title: 'فروش و سود',
    description: 'فروش، بهای تمام‌شده و سود هر فاکتور در بازهٔ انتخابی.',
    icon: 'fa-chart-line',
  },
  {
    path: '/reports/realized-profit',
    title: 'سود تحقق‌یافته',
    description: 'سودی که بر اساس دریافت‌های واقعی شناسایی شده است.',
    icon: 'fa-chart-pie',
  },
  {
    path: '/reports/cashflow',
    title: 'جریان نقدی',
    description: 'مبالغ ورودی، خروجی و خالص جریان پول.',
    icon: 'fa-money-bill-transfer',
  },
  {
    path: '/reports/debtors',
    title: 'مطالبات',
    description: 'ماندهٔ بدهی هر مشتری بر اساس دفتر حساب.',
    icon: 'fa-hand-holding-dollar',
  },
  {
    path: '/reports/inventory-turnover',
    title: 'گردش موجودی',
    description: 'سرعت فروش کالاها و مدت ماندگاری در انبار.',
    icon: 'fa-boxes-stacked',
  },
];

export default function Reports() {
  return (
    <nav
      className="grid gap-3 md:grid-cols-2 xl:grid-cols-3"
      aria-label="گزارش‌های اصلی"
    >
      {primaryReports.map((report) => (
        <Link
          key={report.path}
          to={report.path}
          className="group flex min-h-24 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-primary/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary/40"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <i className={`fa-solid ${report.icon}`} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-black text-slate-950 dark:text-white">{report.title}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{report.description}</p>
          </div>
          <i className="fa-solid fa-arrow-left shrink-0 text-xs text-slate-500 group-hover:text-primary" aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
