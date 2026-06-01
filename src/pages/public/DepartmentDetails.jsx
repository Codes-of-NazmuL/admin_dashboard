import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ChevronLeft, GraduationCap, Briefcase, Beaker, Target } from 'lucide-react';
import { departmentDetails } from '../../data/departmentData';

export default function DepartmentDetails() {
  const { deptId } = useParams();
  
  // Clean up deptId if it has trailing slashes or anything
  const cleanId = deptId?.replace(/\/$/, '');
  const data = departmentDetails[cleanId];

  if (!data) {
    // If the department isn't found in our custom data, fallback to the dynamic scraped page
    // Actually, it's better to just show a "Not Found" message or navigate back to the index
    return <Navigate to="/academics/departments" replace />;
  }

  return (
    <div style={{ background: 'var(--p-base, #F9FAFB)', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* Department Hero Banner */}
      <div style={{
        background: 'var(--p-primary, #0A1628)', padding: '10rem 2rem 5rem',
        color: '#fff', borderBottom: `4px solid ${data.color}`,
        position: 'relative'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Link to="/academics/departments" style={{ 
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
            color: 'var(--p-muted, #9CA3AF)', textDecoration: 'none', 
            fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', marginBottom: '2rem',
            transition: 'color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--p-muted, #9CA3AF)'}
          >
            <ChevronLeft size={16} /> Back to Departments
          </Link>
          
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 700, margin: '0 0 0.5rem 0' }}>
            {data.name}
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: data.color, fontSize: '1.2rem', fontWeight: 500, margin: '0 0 2rem 0' }}>
            {data.bengaliName}
          </p>
          
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px',
            borderLeft: `4px solid ${data.color}`
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontFamily: "'DM Sans', sans-serif" }}>
              <Target size={18} color={data.color} /> Vision & Mission
            </h3>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif", fontSize: '1rem' }}>
              {data.vision}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ maxWidth: '1000px', margin: '3rem auto 0', padding: '0 1.5rem' }}>
        
        {/* Overview Section */}
        <div style={{ 
          background: '#fff', borderRadius: '20px', padding: '3rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid var(--p-border, #E5E7EB)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--p-primary, #0A1628)', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <GraduationCap size={28} color={data.color} /> Program Overview
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.1rem', color: 'var(--p-text-2, #374151)', lineHeight: 1.8, margin: 0 }}>
            {data.overview}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          
          {/* Labs & Facilities Section */}
          <div style={{ 
            background: '#fff', borderRadius: '20px', padding: '2.5rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid var(--p-border, #E5E7EB)'
          }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--p-primary, #0A1628)', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Beaker size={24} color={data.color} /> Facilities & Labs
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {data.labs.map((lab, i) => (
                <li key={i} style={{ 
                  fontFamily: "'DM Sans', sans-serif", fontSize: '1.05rem', color: 'var(--p-text-2, #374151)',
                  padding: '1rem 0', borderBottom: i !== data.labs.length - 1 ? '1px dashed var(--p-border, #E5E7EB)' : 'none',
                  display: 'flex', alignItems: 'center', gap: '1rem'
                }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: data.color }} />
                  {lab}
                </li>
              ))}
            </ul>
          </div>

          {/* Career Opportunities Section */}
          <div style={{ 
            background: '#fff', borderRadius: '20px', padding: '2.5rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid var(--p-border, #E5E7EB)'
          }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--p-primary, #0A1628)', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Briefcase size={24} color={data.color} /> Career Opportunities
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {data.career.map((job, i) => (
                <li key={i} style={{ 
                  fontFamily: "'DM Sans', sans-serif", fontSize: '1.05rem', color: 'var(--p-text-2, #374151)',
                  padding: '1rem 0', borderBottom: i !== data.career.length - 1 ? '1px dashed var(--p-border, #E5E7EB)' : 'none',
                  display: 'flex', alignItems: 'center', gap: '1rem'
                }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: data.color }} />
                  {job}
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
