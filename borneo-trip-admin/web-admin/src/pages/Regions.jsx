import React from 'react';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

const empty = { nama: '', provinsi: 'Kalimantan Tengah', status: 'active' };

export default function Regions() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.regions().then(res => setItems(res.data || [])).catch(err => alert(err.message));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (editId) {
      await api.updateRegion(editId, form);
    } else {
      await api.createRegion(form);
    }

    setForm(empty);
    setEditId(null);
    load();
  };

  const edit = (item) => {
    setEditId(item.id || item.nama);
    setForm({
      nama: item.nama || item.name || '',
      provinsi: item.provinsi || 'Kalimantan Tengah',
      status: item.status || 'active'
    });
  };

  const remove = async (id) => {
    if (confirm('Hapus wilayah dari Knowledge Graph?')) {
      await api.deleteRegion(id);
      load();
    }
  };

  return (
    <section className="content">
      <PageHeader
        title="Kelola Wilayah KG"
        desc="CRUD node Wilayah di Neo4j. Relasi dengan destinasi memakai BERLOKASI_DI."
      />

      <div className="split">
        <form className="panel form-panel" onSubmit={submit}>
          <h2>{editId ? 'Edit Wilayah' : 'Tambah Wilayah'}</h2>

          <label>
            Nama Wilayah
            <input
              value={form.nama}
              onChange={e => setForm({ ...form, nama: e.target.value })}
              required
            />
          </label>

          <label>
            Provinsi
            <input
              value={form.provinsi}
              onChange={e => setForm({ ...form, provinsi: e.target.value })}
              required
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

          <button className="primary-btn">{editId ? 'Update Wilayah' : 'Simpan Wilayah'}</button>
          {editId && <button type="button" className="ghost-btn" onClick={() => { setEditId(null); setForm(empty); }}>Batal Edit</button>}
        </form>

        <div className="panel">
          <table>
            <thead>
              <tr>
                <th>Nama Wilayah</th>
                <th>Provinsi</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id || item.nama}>
                  <td>{item.nama || item.name}</td>
                  <td>{item.provinsi}</td>
                  <td>{item.status || 'active'}</td>
                  <td className="actions">
                    <button onClick={() => edit(item)}>Edit</button>
                    <button onClick={() => remove(item.id || item.nama)}>Hapus</button>
                  </td>
                </tr>
              ))}

              {!items.length && (
                <tr>
                  <td colSpan="4">Belum ada wilayah pada Knowledge Graph.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
