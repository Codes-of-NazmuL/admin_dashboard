import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, ChevronDown, User, Mail, Phone, MapPin } from 'lucide-react';
import directoryData from '../../data/directoryData.json';

export default function FacultyDirectory() {
  const location = useLocation();
  const isOfficers = location.pathname.includes('officers');
  const type = isOfficers ? 'officers' : 'faculty';
  const data = directoryData[type] || [];

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Extract unique departments for the dropdown
  const departments = useMemo(() => {
    const depts = new Set();
    data.forEach(item => {
      if (item.department && item.department !== 'Unknown') {
        depts.add(item.department);
      }
    });
    return ['All', ...Array.from(depts)].sort();
  }, [data]);

  // Filter data based on search and department
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.designation?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = selectedDept === 'All' || item.department === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [data, searchTerm, selectedDept]);

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedDept]);

  const pageTitle = isOfficers ? 'Administration & Officers' : 'Faculty & Staff';

  return (
    <div className="scraped-page-root" style={{ background: 'var(--p-base, #F9FAFB)', minHeight: '80vh', paddingBottom: '4rem' }}>
      
      {/* Full width Banner / Header */}
      <div style={{
        background: 'var(--p-primary, #0A1628)', padding: '10rem 2rem 6rem',
        textAlign: 'center', color: '#fff', borderBottom: '4px solid var(--p-accent, #C9A84C)'
      }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', fontWeight: 700, margin: 0 }}>
          {pageTitle}
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--p-accent, #C9A84C)', marginTop: '1rem', fontSize: '1.125rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
          Tangail Polytechnic Institute
        </p>
      </div>

      <div style={{
        maxWidth: '1200px', margin: '-3rem auto 0', background: '#fff',
        borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
        position: 'relative', zIndex: 10,
        overflow: 'hidden',
        padding: '2rem'
      }}>
        
        {/* Filters Toolbar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1.5rem', borderBottom: '1px solid var(--p-border, #E5E7EB)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 300px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--p-muted, #6B7280)' }} />
              <input 
                type="text" 
                placeholder="Search by name or designation..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%', padding: '12px 12px 12px 40px',
                  border: '1px solid var(--p-border, #E5E7EB)', borderRadius: '8px',
                  fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem'
                }}
              />
            </div>
            
            {departments.length > 1 && (
              <div style={{ position: 'relative' }}>
                <select 
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  style={{
                    appearance: 'none', padding: '12px 40px 12px 16px',
                    border: '1px solid var(--p-border, #E5E7EB)', borderRadius: '8px',
                    background: '#fff', fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem',
                    cursor: 'pointer', minWidth: '180px'
                  }}
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept === 'All' ? 'All Departments' : dept}</option>
                  ))}
                </select>
                <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--p-muted, #6B7280)', pointerEvents: 'none' }} />
              </div>
            )}
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--p-muted, #6B7280)', fontWeight: 500 }}>
            Showing {filteredData.length} entries
          </div>
        </div>

        {/* Directory Grid */}
        {paginatedData.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {paginatedData.map((person) => (
              <div key={person.id} style={{
                background: '#fff', border: '1px solid var(--p-border, #E5E7EB)',
                borderRadius: '12px', padding: '1.5rem',
                transition: 'transform 0.2s, box-shadow 0.2s',
                display: 'flex', flexDirection: 'column', gap: '1rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.02)'; }}
              >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', borderBottom: '1px solid var(--p-border, #E5E7EB)', paddingBottom: '1rem' }}>
                  <div style={{
                    width: '70px', height: '70px', borderRadius: '50%',
                    overflow: 'hidden', flexShrink: 0,
                    background: 'var(--p-surface, #F9FAFB)', border: '2px solid var(--p-border, #E5E7EB)'
                  }}>
                    {person.image ? (
                      <img src={person.image} alt={person.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--p-muted, #6B7280)' }}>
                        <User size={32} strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.25rem 0', fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: 'var(--p-primary, #0A1628)' }}>{person.name}</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--p-accent, #C9A84C)', fontWeight: 600 }}>{person.designation}</p>
                    <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.8rem', color: 'var(--p-muted, #6B7280)' }}>{person.department !== 'Unknown' ? person.department : ''}</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--p-text-2, #374151)' }}>
                  {person.email && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Mail size={14} style={{ color: 'var(--p-muted, #6B7280)' }} />
                      <a href={`mailto:${person.email}`} style={{ color: 'var(--p-text-2)', textDecoration: 'none' }}>{person.email.replace('<wbr>', '')}</a>
                    </div>
                  )}
                  {person.mobile && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Phone size={14} style={{ color: 'var(--p-muted, #6B7280)' }} />
                      <a href={`tel:${person.mobile}`} style={{ color: 'var(--p-text-2)', textDecoration: 'none' }}>{person.mobile}</a>
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={14} style={{ color: 'var(--p-muted, #6B7280)' }} />
                    <span>Tangail Polytechnic Institute</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--p-muted, #6B7280)' }}>
            No profiles found matching your search.
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', gap: '0.5rem' }}>
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{
                padding: '8px 16px', border: '1px solid var(--p-border, #E5E7EB)',
                background: '#fff', borderRadius: '8px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                opacity: currentPage === 1 ? 0.5 : 1, fontFamily: "'DM Sans', sans-serif"
              }}
            >
              Previous
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: '0.9rem', fontWeight: 600 }}>
              Page {currentPage} of {totalPages}
            </div>
            
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{
                padding: '8px 16px', border: '1px solid var(--p-border, #E5E7EB)',
                background: '#fff', borderRadius: '8px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                opacity: currentPage === totalPages ? 0.5 : 1, fontFamily: "'DM Sans', sans-serif"
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
