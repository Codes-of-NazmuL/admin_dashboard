import React from 'react';
import { useLocation } from 'react-router-dom';
import { FileText } from 'lucide-react';
import scrapedData from '../../data/scrapedPages.json';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return <div style={{ padding: '2rem', color: 'red' }}><h1>Error: {this.state.error.message}</h1><pre>{this.state.error.stack}</pre></div>;
    }
    return this.props.children;
  }
}

export default function DynamicScrapedPage() {
  return (
    <ErrorBoundary>
      <DynamicScrapedPageInner />
    </ErrorBoundary>
  );
}

function DynamicScrapedPageInner() {
  const location = useLocation();
  const pageData = scrapedData[location.pathname];

  if (!pageData) {
    return (
      <div style={{
        minHeight: '60vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'var(--p-base, #F9FAFB)', padding: '2rem', textAlign: 'center'
      }}>
        <div style={{ marginBottom: '1.5rem', color: 'var(--p-accent-2, #0D5E6B)' }}>
          <FileText size={64} strokeWidth={1.5} />
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: '2.5rem',
          fontWeight: 700, color: 'var(--p-text, #111827)', marginBottom: '1rem'
        }}>
          Page Not Found
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem',
          color: 'var(--p-muted, #6B7280)', maxWidth: '400px', lineHeight: 1.6
        }}>
          We couldn't find the requested page: <strong>{location.pathname}</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="scraped-page-root" style={{ background: 'var(--p-base, #F9FAFB)', minHeight: '80vh', paddingBottom: '4rem' }}>
      
      {/* Full width Banner / Header */}
      <div style={{
        background: 'var(--p-primary, #0A1628)', padding: '10rem 2rem 6rem',
        textAlign: 'center', color: '#fff', borderBottom: '4px solid var(--p-accent, #C9A84C)'
      }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', fontWeight: 700, margin: 0 }}>
          Tangail Polytechnic Institute
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--p-accent, #C9A84C)', marginTop: '1rem', fontSize: '1.125rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
          {location.pathname.replace(/\//g, ' > ').substring(3)}
        </p>
      </div>

      <div style={{
        maxWidth: '1000px', margin: '-3rem auto 0', background: '#fff',
        borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
        position: 'relative', zIndex: 10,
        overflow: 'hidden'
      }}>
        {/* Content Body */}
        <div 
          className="scraped-content-body"
          style={{ padding: '3rem 2rem', fontFamily: "'DM Sans', sans-serif", color: 'var(--p-text, #111827)' }}
          dangerouslySetInnerHTML={{ __html: pageData.html }}
        />
      </div>

      <style>{`
        /* Core Typography & Spacing */
        .scraped-content-body { 
          line-height: 1.8; 
          font-size: 1.05rem;
          color: var(--p-text-2, #374151);
        }
        .scraped-content-body h1, .scraped-content-body h2, .scraped-content-body h3, .scraped-content-body .content-title-content {
          font-family: 'Playfair Display', serif;
          color: var(--p-primary, #0A1628); 
          margin-top: 2.5rem; 
          margin-bottom: 1.5rem;
          font-weight: 700;
          line-height: 1.3;
        }
        .scraped-content-body .content-title-content {
          font-size: 2rem;
          border-bottom: 2px solid var(--p-accent, #C9A84C);
          padding-bottom: 0.5rem;
          display: inline-block;
        }
        
        /* Hide Useless Original Widgets */
        .scraped-content-body .print-widget, 
        .scraped-content-body .content-update-block,
        .scraped-content-body .content-tabs-head,
        .scraped-content-body .social-content-share-widget {
          display: none !important;
        }

        /* Beautiful Tables */
        .scraped-content-body table { 
          width: 100%; 
          border-collapse: separate; 
          border-spacing: 0;
          margin: 2.5rem 0; 
          font-size: 1rem; 
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.04);
          border: 1px solid var(--p-border, #E5E7EB);
        }
        .scraped-content-body th { 
          background: var(--p-primary, #0A1628); 
          color: #fff; 
          padding: 16px 20px; 
          text-align: left; 
          font-weight: 500;
          letter-spacing: 0.5px;
        }
        .scraped-content-body td { 
          padding: 16px 20px; 
          border-bottom: 1px solid var(--p-border, #E5E7EB); 
          background: #ffffff;
          vertical-align: middle;
        }
        .scraped-content-body tr:last-child td {
          border-bottom: none;
        }
        .scraped-content-body tr:hover td { 
          background: var(--p-surface, #F9FAFB); 
        }

        /* Lists and Links */
        .scraped-content-body a { 
          color: var(--p-accent-2, #0D5E6B); 
          text-decoration: none; 
          font-weight: 600; 
          transition: all 0.2s ease;
        }
        .scraped-content-body a:hover { 
          color: var(--p-accent, #C9A84C); 
        }
        .scraped-content-body ul, .scraped-content-body ol { 
          margin-bottom: 2rem; 
          padding-left: 1.5rem; 
        }
        .scraped-content-body li { 
          margin-bottom: 0.75rem; 
          position: relative;
        }
        
        /* Media */
        .scraped-content-body img { 
          max-width: 100%; 
          height: auto; 
          border-radius: 12px; 
          margin: 2rem 0; 
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
        }
        .scraped-content-body img:hover {
          transform: scale(1.02);
        }

        /* Data Rows (Common in BD govt sites) */
        .scraped-content-body tr[data-field-id="শিরোনাম"] { display: none; } /* Hide redundant title rows in tables */
        .scraped-content-body tr[data-field-id="কন্টেন্ট টাইপ"] { display: none; }
        
        /* Interactive Buttons */
        .scraped-content-body .btn, .scraped-content-body button {
           background: var(--p-accent, #C9A84C); 
           color: #fff; 
           padding: 10px 24px; 
           border-radius: 8px; 
           text-decoration: none; 
           display: inline-block; 
           border: none; 
           cursor: pointer;
           font-weight: 600;
           transition: all 0.2s;
           box-shadow: 0 4px 12px rgba(201, 168, 76, 0.3);
        }
        .scraped-content-body .btn:hover, .scraped-content-body button:hover {
           transform: translateY(-2px);
           box-shadow: 0 6px 16px rgba(201, 168, 76, 0.4);
        }
        
        /* Faculty & Staff List Card Restyling */
        .scraped-content-body .toggle-bar, 
        .scraped-content-body .title-bar, 
        .scraped-content-body .content-filter-container, 
        .scraped-content-body .searchbar, 
        .scraped-content-body .orderBy-dropdown, 
        .scraped-content-body .pagesize-dropdown,
        .scraped-content-body .widget-container-row,
        .scraped-content-body .pagination,
        .scraped-content-body .pagination-meta,
        .scraped-content-body .see-all-btn-block {
          display: none !important; /* Hide broken interactive widgets and pagination */
        }
        
        .scraped-content-body .browse-items h3 {
          font-family: 'Playfair Display', serif;
          color: var(--p-primary, #0A1628);
          font-size: 1.8rem;
          margin: 3.5rem 0 1.5rem;
          border-bottom: 2px solid var(--p-accent, #C9A84C);
          padding-bottom: 0.5rem;
          display: inline-block;
        }

        .scraped-content-body .employee-content-widget {
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.03);
          margin-bottom: 1.5rem;
          border: 1px solid var(--p-border, #E5E7EB);
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .scraped-content-body .employee-content-widget:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
        }
        
        .scraped-content-body .list-card-body {
          display: flex;
          align-items: flex-start;
          padding: 2rem;
          gap: 2rem;
        }
        
        /* Mobile responsive cards */
        @media (max-width: 768px) {
          .scraped-content-body .list-card-body {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
        }
        
        .scraped-content-body .list-card-body-sl {
          display: none !important; /* Hide ugly serial numbers */
        }
        
        .scraped-content-body .image-section {
          flex-shrink: 0;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid var(--p-surface, #F9FAFB);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }
        
        .scraped-content-body .image-section img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          margin: 0 !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          transform: none !important;
        }
        
        .scraped-content-body .right-section {
          flex: 1;
          width: 100%;
        }
        
        /* Restyle the ugly tables inside employee cards to look like standard properties */
        .scraped-content-body .employee-content-widget table {
          margin: 0 !important;
          box-shadow: none !important;
          border: none !important;
        }
        
        .scraped-content-body .employee-content-widget table td {
          padding: 10px 0;
          border-bottom: 1px dashed var(--p-border, #E5E7EB);
          background: transparent !important;
          font-size: 0.95rem;
        }
        
        .scraped-content-body .employee-content-widget table tr:hover td {
          background: transparent !important;
        }
        
        .scraped-content-body .employee-content-widget table tr:last-child td {
          border-bottom: none;
        }
        
        .scraped-content-body .employee-content-widget table td:first-child {
          font-weight: 600;
          color: var(--p-primary, #0A1628);
          width: 35%;
        }
        
        @media (max-width: 768px) {
           .scraped-content-body .employee-content-widget table td:first-child {
             width: 100%;
             display: block;
             padding-bottom: 2px;
             border-bottom: none;
           }
           .scraped-content-body .employee-content-widget table td:last-child {
             display: block;
             width: 100%;
             padding-top: 2px;
           }
        }
      `}</style>
    </div>
  );
}
