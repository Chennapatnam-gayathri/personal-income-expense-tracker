import { useEffect, useState } from 'react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import Loading from '../components/Loading';
import Notification from '../components/Notification';

export default function Categories(){const [rows,setRows]=useState([]);const [form,setForm]=useState({name:'',type:'expense'});const [loading,setLoading]=useState(true);const [notice,setNotice]=useState(null);
async function load(){setLoading(true);try{const {data}=await api.get('/categories');setRows(data.data)}catch(e){setNotice({type:'error',message:e.message})}finally{setLoading(false)}}useEffect(()=>{load()},[]);
async function add(e){e.preventDefault();try{await api.post('/categories',form);setForm({name:'',type:'expense'});setNotice({type:'success',message:'Category added'});load()}catch(e){setNotice({type:'error',message:e.message})}}
async function remove(row){if(row.default)return;if(!window.confirm('Delete this category?'))return;try{await api.delete(`/categories/${row._id}`);setNotice({type:'success',message:'Category deleted'});load()}catch(e){setNotice({type:'error',message:e.message})}}
const columns=[{key:'name',label:'Name',render:(r)=><strong>{r.name}</strong>},{key:'type',label:'Type',render:(r)=><span className={`badge ${r.type==='income'?'income':'expense'}`}>{r.type}</span>},{key:'source',label:'Source',render:(r)=>r.default?'Default':'Custom'},{key:'actions',label:'Actions',render:(r)=>r.default?<span className="muted">Built-in</span>:<button className="text-danger" onClick={()=>remove(r)}>Delete</button>}];
return <><div className="page-heading"><div><p className="eyebrow">Organize records</p><h2>Categories</h2></div></div><Notification {...(notice||{})} onClose={()=>setNotice(null)}/><section className="section-card"><form className="inline-form category-form" onSubmit={add}><label>Category name<input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required/></label><label>Type<select value={form.type} onChange={(e)=>setForm({...form,type:e.target.value})}><option value="expense">Expense</option><option value="income">Income</option></select></label><button className="primary-button" type="submit">Add Category</button></form></section><section className="section-card">{loading?<Loading/>:<DataTable columns={columns} rows={rows}/>}</section></>}
