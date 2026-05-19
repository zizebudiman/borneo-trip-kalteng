import React from 'react';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

const empty = { name: '', description: '', icon: 'map', status: 'active' };

export default function Categories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.categories().then(res => setItems(res.data || [])).catch(err => alert(err.message));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (editId) {
      await api.updateCategory(editId, form);
    } else {
      await api.createCategory(form);
    }

    setForm(empty);
    setEditId(null);
    load();
  };

  const edit = (item) => {
    setEditId(item.id || item.name);
    setForm({
      name: item.name || item.nama || '',
      description: item.description || '',
      icon: item.icon || 'map',
      status: item.status || 'active'
    });
  };

  const remove = async (id) => {
    if (confirm('Hapus kategori dari Knowledge Graph?')) {
      await api.deleteCategory(id);
      load();
    }
  };

  return (
    <section className="content">
      <PageHeader
        title="Kelola Kategori KG"
        desc="CRUD node Kategori di Neo4j. Relasi dengan destinasi memakai BERKATEGORI."
      />

      <div className="split">
        <form className="panel form-panel" onSubmit={submit}>
          <h2>{editId ? 'Edit Kategori' : 'Tambah Kategori'}</h2>

          <label>
            Nama Kategori
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>

          <label>
            Icon
            <input
              value={form.icon || ''}
              onChange={e => setForm({ ...form, icon: e.target.value })}
            />
          </label>

          <label>
            Deskripsi
            <textarea
              value={form.description || ''}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
          </label>

          <label>
            Status
            <select
              value={form.status || 'active'}
              onChange={e => setForm({ ...form, status: e.target.value })}
            >
              <option value="active">active</option>
              <option value="inactive">inactive</option>
            </select>
          </label>

          <button className="primary-btn">{editId ? 'Update Kategori' : 'Simpan Kategori'}</button>
          {editId && <button type="button" className="ghost-btn" onClick={() => { setEditId(null); setForm(empty); }}>Batal Edit</button>}
        </form>

        <div className="panel">
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Icon</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id || item.name}>
                  <td>{item.name || item.nama}</td>
                  <td>{item.icon || '-'}</td>
                  <td>{item.status || 'active'}</td>
                  <td className="actions">
                    <button onClick={() => edit(item)}>Edit</button>
                    <button onClick={() => remove(item.id || item.name)}>Hapus</button>
                  </td>
                </tr>
              ))}

              {!items.length && (
                <tr>
                  <td colSpan="4">Belum ada kategori pada Knowledge Graph.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
