import React from 'react';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { api.dashboard().then(res => setData(res.data)).catch(console.error); }, []);
  const counts = data?.counts || {};
  return <section className="content"><PageHeader title="Dashboard" desc="Ringkasan data website BorneoTrip." />
    <div className="stat-grid">
      <div className="stat-card"><span>Total Destinasi</span><b>{counts.destinations || 0}</b></div>
      <div className="stat-card"><span>Published</span><b>{counts.publishedDestinations || 0}</b></div>
      <div className="stat-card"><span>Booking</span><b>{counts.bookings || 0}</b></div>
      <div className="stat-card"><span>Ulasan Pending</span><b>{counts.pendingReviews || 0}</b></div>
      <div className="stat-card"><span>Pesan Baru</span><b>{counts.unreadMessages || 0}</b></div>
    </div>
    <div className="panel"><h2>Booking Terbaru</h2><table><thead><tr><th>Nama</th><th>Destinasi</th><th>Tanggal</th><th>Status</th></tr></thead><tbody>{(data?.latestBookings || []).map(b => <tr key={b.id}><td>{b.full_name}</td><td>{b.destination_title}</td><td>{String(b.visit_date).slice(0,10)}</td><td>{b.status}</td></tr>)}</tbody></table></div>
  </section>;
}
