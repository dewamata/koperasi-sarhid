import React from 'react';
import { initials } from '../utils.js';

export function LogoMark({ size = 46 }) {
  return (
    <div className="logo-mark" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="15" stroke="#fff" strokeWidth="6" />
        <circle cx="24" cy="24" r="5" fill="#fff" />
        <path d="M13 13 L20 20 M35 13 L28 20 M13 35 L20 28 M35 35 L28 28" stroke="#0B2239" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function Avatar({ name, size }) {
  return <div className={'avatar' + (size === 'sm' ? ' sm' : '')}>{initials(name)}</div>;
}

export const badgeFor = (s) =>
  ({
    Aktif: 'b-green', Selesai: 'b-green', Disetujui: 'b-green',
    Pending: 'b-amber', 'Menunggu Pembayaran': 'b-amber', 'Diverifikasi Pengurus': 'b-blue',
    Diproses: 'b-blue', Dikirim: 'b-teal', Ditolak: 'b-red', 'Perlu Revisi': 'b-red',
  }[s] || 'b-gray');

export function Badge({ children, cls }) {
  return <span className={'badge ' + (cls || badgeFor(children))}>{children}</span>;
}

export function ProgressBar({ value, target, orange }) {
  const pct = Math.min(100, Math.round(((value || 0) / (target || 1)) * 100));
  return (
    <div>
      <div className={'progress' + (orange ? ' orange' : '')}><div style={{ width: pct + '%' }} /></div>
    </div>
  );
}

export function Modal({ onClose, children, title, sub }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="row between mb16">
          <div>
            {title && <h3 style={{ fontSize: 20, fontWeight: 900, color: 'var(--navy)' }}>{title}</h3>}
            {sub && <p className="muted small mt8">{sub}</p>}
          </div>
          <button className="iconbtn" onClick={onClose} aria-label="Tutup">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({ ikon, judul, teks, children }) {
  return (
    <div className="card center" style={{ padding: 40 }}>
      <div style={{ fontSize: 48 }}>{ikon}</div>
      <h3 className="mt8">{judul}</h3>
      <p className="muted small mt8" style={{ maxWidth: 400, margin: '6px auto 16px' }}>{teks}</p>
      {children}
    </div>
  );
}

export function StatCard({ ikon, bg, judul, nilai, sub }) {
  return (
    <div className="statcard">
      <div className="sic" style={{ background: bg }}>{ikon}</div>
      <b>{nilai}</b>
      <div style={{ fontWeight: 800, color: 'var(--navy)', fontSize: 14 }}>{judul}</div>
      {sub && <div className="muted tiny mt8">{sub}</div>}
    </div>
  );
}

export function SectionHead({ kicker, judul, desk, action }) {
  return (
    <div className="sec-head">
      <div>
        {kicker && <div className="kicker">{kicker}</div>}
        <h2>{judul}</h2>
        {desk && <p>{desk}</p>}
      </div>
      {action}
    </div>
  );
}
