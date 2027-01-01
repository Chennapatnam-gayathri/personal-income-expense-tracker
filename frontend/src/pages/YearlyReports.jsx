import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import api from '../services/api';
import ChartCard from '../components/ChartCard';
import SummaryCard from '../components/SummaryCard';
import Loading from '../components/Loading';
import Notification from '../components/Notification';
import { formatCurrency } from '../utils/formatCurrency';
import { Wallet, ArrowDownCircle, PiggyBank, Trophy } from 'lucide-react';
const colors=['#16a34a','#ef4444','#eab308','#0ea5e9','#8b5cf6','#f97316','#64748b'];
export default function YearlyReports(){const [year,setYear]=useState(new Date().getFullYear());const [data,setData]=useState(null);const [error,setError]=useState('');
useEffect(()=>{api.get('/reports/yearly',{params:{year}}).then(({data})=>setData(data.data)).catch((e)=>setError(e.message));},[year]);
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
return <><div className="page-heading"><div><p className="eyebrow">Annual performance</p><h2>Yearly Report</h2></div><div className="period-controls"><input type="number" min="2000" value={year} onChange={(e)=>setYear(+e.target.value)}/></div></div><Notification message={error}/>{!data?<Loading/>:<><div className="summary-grid"><SummaryCard title="Annual Income" value={formatCurrency(data.income)} icon={Wallet} tone="income"/><SummaryCard title="Annual Expenses" value={formatCurrency(data.expenses)} icon={ArrowDownCircle} tone="expense"/><SummaryCard title="Annual Savings" value={formatCurrency(data.savings)} icon={PiggyBank} tone="savings"/><SummaryCard title="Top Category" value={data.highestSpendingCategory?.name||'None'} icon={Trophy} tone="month" detail={data.highestSpendingCategory?formatCurrency(data.highestSpendingCategory.amount):''}/></div><div className="charts-grid"><ChartCard title="Month-by-month comparison"><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.months.map((item)=>({...item,name:monthNames[item.month-1]}))}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="income" fill="#16a34a"/><Bar dataKey="expenses" fill="#ef4444"/></BarChart></ResponsiveContainer></div></ChartCard><ChartCard title="Category Breakdown"><div className="chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.categoryBreakdown} dataKey="amount" nameKey="name" outerRadius="78%">{data.categoryBreakdown.map((_,i)=><Cell key={i} fill={colors[i%colors.length]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div></ChartCard></div></>}</>}
