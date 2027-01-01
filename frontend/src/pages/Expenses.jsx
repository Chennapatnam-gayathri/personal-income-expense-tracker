import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import TransactionForm from '../components/TransactionForm';
import Loading from '../components/Loading';
import Notification from '../components/Notification';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function Expenses() {
  const [records,setRecords]=useState([]); const [categories,setCategories]=useState([]); const [open,setOpen]=useState(false); const [edit,setEdit]=useState(null); const [search,setSearch]=useState(''); const [category,setCategory]=useState(''); const [loading,setLoading]=useState(true); const [notice,setNotice]=useState(null);
  async function load(){ setLoading(true); try { const [expenses,cats]=await Promise.all([api.get('/expenses',{params:{search,category}}),api.get('/categories')]); setRecords(expenses.data.data); setCategories(cats.data.data); } catch(e){setNotice({type:'error',message:e.message});} finally{setLoading(false);} }
  useEffect(()=>{load()},[search,category]);
  async function save(form){ try { if(edit) await api.put(`/expenses/${edit._id}`,form); else await api.post('/expenses',form); setOpen(false); setEdit(null); setNotice({type:'success',message:edit?'Expense updated':'Expense added'}); load(); } catch(e){setNotice({type:'error',message:e.message});} }
  async function remove(record){ if(!window.confirm('Delete this expense?')) return; try{await api.delete(`/expenses/${record._id}`); setNotice({type:'success',message:'Expense deleted'}); load(); }catch(e){setNotice({type:'error',message:e.message});} }
  const columns=[{key:'title',label:'Expense',render:(r)=><strong>{r.title}</strong>},{key:'category',label:'Category'},{key:'date',label:'Date',render:(r)=>formatDate(r.date)},{key:'paymentMethod',label:'Payment'},{key:'amount',label:'Amount',render:(r)=><strong className="expense">- {formatCurrency(r.amount)}</strong>},{key:'actions',label:'Actions',render:(r)=><div className="row-actions"><button onClick={()=>{setEdit(r);setOpen(true)}} aria-label="Edit"><Pencil size={16}/></button><button className="danger" onClick={()=>remove(r)} aria-label="Delete"><Trash2 size={16}/></button></div>}];
  return <><div className="page-heading"><div><p className="eyebrow">Track spending</p><h2>Expenses</h2></div><button className="primary-button" onClick={()=>{setEdit(null);setOpen(true)}}><Plus size={18}/> Add Expense</button></div><Notification {...(notice||{})} onClose={()=>setNotice(null)}/><div className="filter-bar"><div className="search-field"><Search size={17}/><input placeholder="Search expenses" value={search} onChange={(e)=>setSearch(e.target.value)}/></div><select value={category} onChange={(e)=>setCategory(e.target.value)}><option value="">All categories</option>{categories.filter((item)=>item.type==='expense').map((item)=><option key={item.id||item._id} value={item.name}>{item.name}</option>)}</select></div><section className="section-card">{loading?<Loading/>:<DataTable columns={columns} rows={records} empty="No expenses recorded"/>}</section><TransactionForm open={open} onClose={()=>{setOpen(false);setEdit(null)}} onSubmit={save} mode="expense" initial={edit} categories={categories}/></>;
}
