import React from 'react';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { api, fileURL } from '../services/api';

const empty = { title:'', slug:'', event_date:'', location:'', description:'', status:'active' };
export default function Events() {
  const [items, setItems] = useState([]); const [form, setForm] = useState(empty); const [file, setFile] = useState(null); const [editId, setEditId] = useState(null);
  const load = () => api.events().then(res => setItems(res.data)); useEffect(()=>{ load(); }, []);
  const submit = async e => { e.preventDefault(); const fd = new FormData(); Object.entries(form).forEach(([k,v])=>fd.append(k,v)); if(file) fd.append('image', file); editId ? await api.updateEvent(editId, fd) : await api.createEvent(fd); setForm(empty); setFile(null); setEditId(null); load(); };
  const edit = item => { setEditId(item.id); setForm({ title:item.title, slug:item.slug, event_date:String(item.event_date).slice(0,10), location:item.location || '', description:item.description || '', status:item.status || 'active' }); };
  const remove = async id => { if(confirm('Hapus event?')) { await api.deleteEvent(id); load(); } };
  return <section className="content"><PageHeader title="Kelola Event" desc="Tambah event beserta foto untuk ditampilkan di halaman web." />
  <div className="split"><form className="panel form-panel" onSubmit={submit}><h2>{editId ? 'Edit Event' : 'Tambah Event'}</h2><label>Judul<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label>Slug<input value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})}/></label><label>Tanggal<input type="date" value={form.event_date} onChange={e=>setForm({...form,event_date:e.target.value})}/></label><label>Lokasi<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></label><label>Deskripsi<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="active">active</option><option value="inactive">inactive</option></select></label><label>Foto Event<input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])}/></label><button className="primary-btn">Simpan Event</button></form>
  <div className="panel"><table><thead><tr><th>Foto</th><th>Event</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{items.map(item => <tr key={item.id}><td><img className="thumb" src={item.image_url || fileURL(item.image)}/></td><td>{item.title}</td><td>{String(item.event_date).slice(0,10)}</td><td>{item.status}</td><td className="actions"><button onClick={()=>edit(item)}>Edit</button><button onClick={()=>remove(item.id)}>Hapus</button></td></tr>)}</tbody></table></div></div>
  </section>;
}
