import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import Loading from '../components/Loading';
import Notification from '../components/Notification';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function Transactions(){const [rows,setRows]=useState([]);const [type,setType]=useState('all');const [search,setSearch]=useState('');const [loading,setLoading]=useState(true);const [error,setError]=useState('');
async function load(){setLoading(true);try{const {data}=await api.get('/transactions',{params:{type:type==='all'?undefined:type,search}});setRows(data.data);}catch(e){setError(e.message)}finally{setLoading(false)}}useEffect(()=>{load()},[type,search]);
const columns=[{key:'title',label:'Transaction',render:(r)=><strong>{r.title}</strong>},{key:'type',label:'Type',render:(r)=><span className={`badge ${r.type}`}>{r.type}</span>},{key:'category',label:'Category / Source'},{key:'date',label:'Date',render:(r)=>formatDate(r.date)},{key:'amount',label:'Amount',render:(r)=><strong className={r.type}>{r.type==='income'?'+':'-'} {formatCurrency(r.amount)}</strong>}];
return <><div className="page-heading"><div><p className="eyebrow">Complete history</p><h2>Transactions</h2></div></div><Notification message={error}/><div className="filter-bar"><div className="search-field"><Search size={17}/><input placeholder="Search transactions" value={search} onChange={(e)=>setSearch(e.target.value)}/></div><select value={type} onChange={(e)=>setType(e.target.value)}><option value="all">All transactions</option><option value="income">Income only</option><option value="expense">Expenses only</option></select></div><section className="section-card">{loading?<Loading/>:<DataTable columns={columns} rows={rows} empty="No transactions found"/>}</section></>}
