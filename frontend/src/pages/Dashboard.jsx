import { useEffect, useState } from 'react';
import { Wallet, ArrowDownCircle, PiggyBank, TrendingUp, TrendingDown } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../services/api';
import SummaryCard from '../components/SummaryCard';
import ChartCard from '../components/ChartCard';
import DataTable from '../components/DataTable';
import Loading from '../components/Loading';
import Notification from '../components/Notification';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

const colors = ['#16a34a','#ef4444','#eab308','#0ea5e9','#8b5cf6','#f97316','#64748b'];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/dashboard').then(({data}) => setData(data.data)).catch((e)=>setError(e.message)); }, []);
  if (error) return <Notification message={error} />;
  if (!data) return <Loading label="Loading dashboard" />;
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const chartData = data.monthly.map((item) => ({...item, name: monthNames[item.month-1]}));
  const columns = [
    { key:'title', label:'Transaction' },
    { key:'type', label:'Type', render:(row)=><span className={`badge ${row.type}`}>{row.type}</span> },
    { key:'category', label:'Category' },
    { key:'date', label:'Date', render:(row)=>formatDate(row.date) },
    { key:'amount', label:'Amount', render:(row)=><strong className={row.type}>{row.type==='income'?'+':'-'} {formatCurrency(row.amount)}</strong> }
  ];
  return <><div className="summary-grid"><SummaryCard title="Total Income" value={formatCurrency(data.totalIncome)} icon={Wallet} tone="income" detail="All time"/><SummaryCard title="Total Expenses" value={formatCurrency(data.totalExpenses)} icon={ArrowDownCircle} tone="expense" detail="All time"/><SummaryCard title="Total Savings" value={formatCurrency(data.totalSavings)} icon={PiggyBank} tone="savings" detail="Income minus expenses"/><SummaryCard title="This Month" value={formatCurrency(data.currentMonthSavings)} icon={TrendingUp} tone="month" detail={`${formatCurrency(data.currentMonthIncome)} income`}/></div><div className="charts-grid"><ChartCard title="Income vs Expenses" subtitle="Monthly overview"><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke="#edf0ee"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Area type="monotone" dataKey="income" stroke="#16a34a" fill="#dcfce7"/><Area type="monotone" dataKey="expenses" stroke="#ef4444" fill="#fee2e2"/></AreaChart></ResponsiveContainer></div></ChartCard><ChartCard title="Expense Categories" subtitle="Current year breakdown"><div className="chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.categoryBreakdown} dataKey="amount" nameKey="name" innerRadius="55%" outerRadius="78%">{data.categoryBreakdown.map((_,index)=><Cell key={index} fill={colors[index%colors.length]} />)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div></ChartCard></div><div className="section-card"><div className="section-heading"><div><p className="eyebrow">Latest activity</p><h2>Recent transactions</h2></div></div><DataTable columns={columns} rows={data.recentTransactions} /></div></>;
}
