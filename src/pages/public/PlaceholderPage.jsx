import React from 'react';
import { useLocation } from 'react-router-dom';
import { Construction } from 'lucide-react';

export default function PlaceholderPage() {
  const location = useLocation();

  return (
    <div style={{
      minHeight: '60vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'var(--p-base, #F9FAFB)', padding: '2rem', textAlign: 'center'
    }}>
      <div style={{ marginBottom: '1.5rem', color: 'var(--p-accent-2, #0D5E6B)' }}>
        <Construction size={64} strokeWidth={1.5} />
      </div>
      <h1 style={{
        fontFamily: "'Playfair Display', serif", fontSize: '2.5rem',
        fontWeight: 700, color: 'var(--p-text, #111827)', marginBottom: '1rem'
      }}>
        Page Under Construction
      </h1>
      <p style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem',
        color: 'var(--p-muted, #6B7280)', maxWidth: '400px', lineHeight: 1.6
      }}>
        The content for <strong>{location.pathname}</strong> is currently being updated. Please check back later!
      </p>
    </div>
  );
}
