import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { title: '', category: '', source: '', amount: '', date: new Date().toISOString().slice(0,10), paymentMethod: 'Cash', description: '' };

export default function TransactionForm({ open, onClose, onSubmit, mode = 'expense', initial, categories = [] }) {
  const [form, setForm] = useState(empty);
  useEffect(() => { if (open) setForm(initial ? { ...initial, date: initial.date?.slice(0,10) } : empty); }, [open, initial]);
  if (!open) return null;
  const field = mode === 'expense' ? 'category' : 'source';
  const options = mode === 'expense' ? categories.filter((item) => item.type === 'expense') : categories.filter((item) => item.type === 'income');

  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  return <div className="modal-backdrop"><section className="modal"><div className="modal-header"><div><p>{initial ? 'Edit record' : 'Add new record'}</p><h2>{mode === 'expense' ? 'Expense' : 'Income'}</h2></div><button onClick={onClose} aria-label="Close"><X size={20} /></button></div><form onSubmit={(event) => { event.preventDefault(); onSubmit(form); }}><div className="form-grid"><label>{mode === 'expense' ? 'Expense title' : 'Income title'}<input name="title" value={form.title} onChange={update} required /></label><label>{mode === 'expense' ? 'Category' : 'Source'}<select name={field} value={form[field]} onChange={update} required><option value="">Select</option>{options.map((item) => <option key={item.id || item._id} value={item.name}>{item.name}</option>)}</select></label><label>Amount<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={update} required /></label><label>Date<input name="date" type="date" value={form.date} onChange={update} required /></label>{mode === 'expense' && <label>Payment method<select name="paymentMethod" value={form.paymentMethod} onChange={update}><option>Cash</option><option>Bank Transfer</option><option>Credit Card</option><option>Debit Card</option><option>UPI</option></select></label>}<label className="full-field">Description<textarea name="description" value={form.description} onChange={update} rows="3" /></label></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button">{initial ? 'Save Changes' : `Add ${mode}`}</button></div></form></section></div>;
}
