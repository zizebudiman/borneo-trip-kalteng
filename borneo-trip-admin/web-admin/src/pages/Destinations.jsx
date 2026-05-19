import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { api, fileURL } from '../services/api';

export default function Destinations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.destinations()
      .then(res => setItems(res.data || []))
      .catch(err => alert(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (confirm('Hapus destinasi ini dari Knowledge Graph?')) {
      await api.deleteDestination(id);
      load();
    }
  };

  return (
    <section className="content">
      <PageHeader
        title="CRUD Destinasi Knowledge Graph"
        desc="Tambah, edit, hapus, dan upload foto destinasi pada node Destinasi di Neo4j. Perubahan langsung terbaca oleh web utama dan AI."
        action={<Link className="primary-btn" to="/destinations/new">+ Tambah Destinasi</Link>}
      />

      <div className="panel">
        {loading ? (
          <p>Memuat data destinasi KG...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama</th>
                <th>Kategori</th>
                <th>Wilayah</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td>
                    {item.main_image_url || item.main_image ? (
                      <img className="thumb" src={item.main_image_url || fileURL(item.main_image)} />
                    ) : (
                      <span className="muted">Tidak ada foto</span>
                    )}
                  </td>
                  <td>
                    <b>{item.nama || item.title}</b>
                    <small>{item.id}</small>
                  </td>
                  <td>{item.kategori || item.category_name}</td>
                  <td>{item.wilayah || item.location}</td>
                  <td>{item.rating ?? '-'}</td>
                  <td><StatusBadge value={item.status || 'published'} /></td>
                  <td className="actions">
                    <Link to={`/destinations/${encodeURIComponent(item.id)}/edit`}>Edit</Link>
                    <button onClick={() => remove(item.id)}>Hapus</button>
                  </td>
                </tr>
              ))}

              {!items.length && (
                <tr>
                  <td colSpan="7">Belum ada data destinasi pada Knowledge Graph.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
