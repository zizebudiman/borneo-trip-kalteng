import React from 'react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { api, fileURL } from '../services/api';

const empty = {
  id: '',
  nama: '',
  kategori: '',
  wilayah: '',
  provinsi: 'Kalimantan Tengah',
  alamat: '',
  rating: '0',
  jumlah_ulasan: '0',
  latitude: '',
  longitude: '',
  telepon: '',
  website: '',
  url: '',
  teks_nlp: '',
  facilities: '',
  opening_hours: '',
  ticket_price: '',
  status: 'published'
};

export default function DestinationForm() {
  const { id } = useParams();
  const edit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);
  const [regions, setRegions] = useState([]);
  const [mainImage, setMainImage] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [oldImages, setOldImages] = useState([]);
  const [preview, setPreview] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.categories().then(res => setCategories(res.data || [])).catch(() => setCategories([]));
    api.regions().then(res => setRegions(res.data || [])).catch(() => setRegions([]));
  }, []);

  useEffect(() => {
    if (!edit) return;

    api.destinationDetail(id).then(res => {
      const d = res.data || {};
      setForm({
        id: d.id || '',
        nama: d.nama || d.title || '',
        kategori: d.kategori || d.category_name || '',
        wilayah: d.wilayah || d.location || '',
        provinsi: d.provinsi || 'Kalimantan Tengah',
        alamat: d.alamat || d.short_description || '',
        rating: d.rating ?? '0',
        jumlah_ulasan: d.jumlah_ulasan ?? '0',
        latitude: d.latitude ?? '',
        longitude: d.longitude ?? '',
        telepon: d.telepon || '',
        website: d.website || '',
        url: d.url || '',
        teks_nlp: d.teks_nlp || d.description || '',
        facilities: (d.facilities || []).map(f => f.facility_name).join(', '),
        opening_hours: d.opening_hours || '',
        ticket_price: d.ticket_price || '',
        status: d.status || 'published'
      });
      setPreview(d.main_image_url || fileURL(d.main_image));
      setOldImages(d.images || []);
    }).catch(err => alert(err.message));
  }, [id, edit]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => fd.append(key, value ?? ''));

      if (mainImage) fd.append('main_image', mainImage);
      Array.from(gallery).forEach(file => fd.append('gallery_images', file));

      edit ? await api.updateDestination(id, fd) : await api.createDestination(fd);
      navigate('/destinations');
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const removeImage = async (imageId) => {
    if (confirm('Hapus foto ini dari galeri destinasi?')) {
      await api.deleteDestinationImage(imageId);
      setOldImages(oldImages.filter(item => item.id !== imageId));
    }
  };

  return (
    <section className="content">
      <PageHeader
        title={edit ? 'Edit Destinasi KG' : 'Tambah Destinasi KG'}
        desc="Form ini mengelola node Destinasi, relasi BERKATEGORI, relasi BERLOKASI_DI, dan foto pada Neo4j."
        action={<Link className="ghost-btn" to="/destinations">Kembali</Link>}
      />

      <form onSubmit={submit} className="panel form-panel">
        <div className="form-grid">
          <label>
            ID Destinasi
            <input
              name="id"
              value={form.id}
              onChange={change}
              disabled={edit}
              placeholder="otomatis jika dikosongkan"
            />
          </label>

          <label>
            Nama Destinasi
            <input name="nama" value={form.nama} onChange={change} required />
          </label>

          <label>
            Kategori
            <select name="kategori" value={form.kategori} onChange={change} required>
              <option value="">Pilih kategori</option>
              {categories.map(item => (
                <option key={item.id || item.name} value={item.name || item.nama}>
                  {item.name || item.nama}
                </option>
              ))}
            </select>
          </label>

          <label>
            Wilayah
            <select name="wilayah" value={form.wilayah} onChange={change} required>
              <option value="">Pilih wilayah</option>
              {regions.map(item => (
                <option key={item.id || item.nama} value={item.nama || item.name}>
                  {item.nama || item.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Provinsi
            <input name="provinsi" value={form.provinsi} onChange={change} />
          </label>

          <label>
            Rating
            <input type="number" step="0.1" name="rating" value={form.rating} onChange={change} />
          </label>

          <label>
            Jumlah Ulasan
            <input type="number" name="jumlah_ulasan" value={form.jumlah_ulasan} onChange={change} />
          </label>

          <label>
            Status
            <select name="status" value={form.status} onChange={change}>
              <option value="published">published</option>
              <option value="draft">draft</option>
              <option value="hidden">hidden</option>
            </select>
          </label>

          <label>
            Latitude
            <input type="number" step="any" name="latitude" value={form.latitude} onChange={change} />
          </label>

          <label>
            Longitude
            <input type="number" step="any" name="longitude" value={form.longitude} onChange={change} />
          </label>

          <label>
            Telepon
            <input name="telepon" value={form.telepon} onChange={change} />
          </label>

          <label>
            Website
            <input name="website" value={form.website} onChange={change} />
          </label>
        </div>

        <label>
          Alamat
          <textarea name="alamat" value={form.alamat} onChange={change} required />
        </label>

        <label>
          Link Google Maps / URL
          <input name="url" value={form.url} onChange={change} />
        </label>

        <label>
          Teks NLP
          <small>Digunakan untuk pencarian AI/QA. Isi dengan ringkasan destinasi, kategori, wilayah, dan kata kunci penting.</small>
          <textarea name="teks_nlp" value={form.teks_nlp} onChange={change} />
        </label>

        <div className="form-grid">
          <label>
            Jam Buka
            <input name="opening_hours" value={form.opening_hours} onChange={change} placeholder="08.00 - 17.00 WIB" />
          </label>

          <label>
            Harga Tiket
            <input name="ticket_price" value={form.ticket_price} onChange={change} placeholder="Rp25.000" />
          </label>
        </div>

        <label>
          Fasilitas
          <small>Pisahkan dengan koma, contoh: Toilet, Guide, Spot Foto</small>
          <input name="facilities" value={form.facilities} onChange={change} />
        </label>

        <div className="upload-grid">
          <label>
            Foto Utama
            <input
              type="file"
              accept="image/*"
              onChange={e => {
                const file = e.target.files?.[0];
                setMainImage(file);
                if (file) setPreview(URL.createObjectURL(file));
              }}
            />
          </label>
          <div>{preview && <img className="preview" src={preview} alt="Preview foto utama" />}</div>
        </div>

        <label>
          Galeri Foto
          <small>Bisa pilih banyak foto sekaligus</small>
          <input type="file" accept="image/*" multiple onChange={e => setGallery(e.target.files)} />
        </label>

        {oldImages.length > 0 && (
          <div className="gallery-admin">
            {oldImages.map(img => (
              <div key={img.id}>
                <img src={img.image_full_url || fileURL(img.image_url)} alt="" />
                <button type="button" onClick={() => removeImage(img.id)}>Hapus</button>
              </div>
            ))}
          </div>
        )}

        <button disabled={saving} className="primary-btn">
          {saving ? 'Menyimpan...' : 'Simpan ke Knowledge Graph'}
        </button>
      </form>
    </section>
  );
}
