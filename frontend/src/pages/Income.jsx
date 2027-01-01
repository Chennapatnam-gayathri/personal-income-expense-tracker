import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import TransactionForm from '../components/TransactionForm';
import Loading from '../components/Loading';
import Notification from '../components/Notification';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function Income(){const [records,setRecords]=useState([]);const [categories,setCategories]=useState([]);const [open,setOpen]=useState(false);const [edit,setEdit]=useState(null);const [search,setSearch]=useState('');const [loading,setLoading]=useState(true);const [notice,setNotice]=useState(null);
async function load(){setLoading(true);try{const [income,cats]=await Promise.all([api.get('/income',{params:{search}}),api.get('/categories')]);setRecords(income.data.data);setCategories(cats.data.data);}catch(e){setNotice({type:'error',message:e.message});}finally{setLoading(false)}}useEffect(()=>{load()},[search]);
async function save(form){try{if(edit)await api.put(`/income/${edit._id}`,form);else await api.post('/income',form);setOpen(false);setEdit(null);setNotice({type:'success',message:edit?'Income updated':'Income added'});load();}catch(e){setNotice({type:'error',message:e.message})}}
async function remove(record){if(!window.confirm('Delete this income?'))return;try{await api.delete(`/income/${record._id}`);setNotice({type:'success',message:'Income deleted'});load();}catch(e){setNotice({type:'error',message:e.message})}}
const columns=[{key:'title',label:'Income',render:(r)=><strong>{r.title}</strong>},{key:'source',label:'Source'},{key:'date',label:'Date',render:(r)=>formatDate(r.date)},{key:'amount',label:'Amount',render:(r)=><strong className="income">+ {formatCurrency(r.amount)}</strong>},{key:'actions',label:'Actions',render:(r)=><div className="row-actions"><button onClick={()=>{setEdit(r);setOpen(true)}}><Pencil size={16}/></button><button className="danger" onClick={()=>remove(r)}><Trash2 size={16}/></button></div>}];
return <><div className="page-heading"><div><p className="eyebrow">Grow your balance</p><h2>Income</h2></div><button className="primary-button" onClick={()=>{setEdit(null);setOpen(true)}}><Plus size={18}/> Add Income</button></div><Notification {...(notice||{})} onClose={()=>setNotice(null)}/><div className="filter-bar"><div className="search-field"><Search size={17}/><input placeholder="Search income" value={search} onChange={(e)=>setSearch(e.target.value)}/></div></div><section className="section-card">{loading?<Loading/>:<DataTable columns={columns} rows={records} empty="No income recorded"/>}</section><TransactionForm open={open} onClose={()=>{setOpen(false);setEdit(null)}} onSubmit={save} mode="income" initial={edit} categories={categories}/></>}
