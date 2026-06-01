import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Cpu, Zap, Settings, ArrowRight, Building } from 'lucide-react';

const DEPARTMENTS = [
  {
    id: 'computer',
    name: 'Computer Science & Technology',
    bengaliName: 'কম্পিউটার সাইন্স এন্ড টেকনোলজি',
    icon: Monitor,
    color: '#3B82F6', // Blue
    bg: '#EFF6FF',
    path: '/academics/departments/computer',
    description: 'Focuses on software development, computer architecture, network administration, and modern web technologies.'
  },
  {
    id: 'electrical',
    name: 'Electrical Technology',
    bengaliName: 'ইলেকট্রিক্যাল টেকনোলজি',
    icon: Zap,
    color: '#F59E0B', // Amber
    bg: '#FEF3C7',
    path: '/academics/departments/electrical',
    description: 'Covers electrical circuits, power systems, electrical machines, and modern electrical installations.'
  },
  {
    id: 'civil',
    name: 'Civil Technology',
    bengaliName: 'সিভিল টেকনোলজি',
    icon: Building,
    color: '#10B981', // Emerald
    bg: '#D1FAE5',
    path: '/academics/departments/civil',
    description: 'Deals with the design, construction, and maintenance of the physical and naturally built environment.'
  },
  {
    id: 'mechanical',
    name: 'Mechanical Technology',
    bengaliName: 'মেকানিক্যাল টেকনোলজি',
    icon: Settings,
    color: '#EF4444', // Red
    bg: '#FEE2E2',
    path: '/academics/departments/mechanical',
    description: 'Applies engineering physics and mathematics principles to design, analyze, and maintain mechanical systems.'
  },
  {
    id: 'electronics',
    name: 'Electronics Technology',
    bengaliName: 'ইলেকট্রনিক্স টেকনোলজি',
    icon: Cpu,
    color: '#8B5CF6', // Purple
    bg: '#EDE9FE',
    path: '/academics/departments/electronics',
    description: 'Studies electronic circuits, devices, embedded systems, and communication electronics.'
  }
];

export default function DepartmentsIndex() {
  return (
    <div style={{ background: 'var(--p-base, #F9FAFB)', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* Premium Hero Banner */}
      <div style={{
        background: 'var(--p-primary, #0A1628)', padding: '10rem 2rem 7rem',
        textAlign: 'center', color: '#fff', borderBottom: '4px solid var(--p-accent, #C9A84C)',
        position: 'relative', overflow: 'hidden'
      }}>
        {/* Subtle Background Pattern */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.05,
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, margin: '0 0 1rem 0' }}>
            Academic Departments
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.8)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            Explore our diverse technical programs designed to equip you with practical skills and theoretical knowledge for a successful engineering career.
          </p>
        </div>
      </div>

      {/* Grid Content */}
      <div style={{
        maxWidth: '1200px', margin: '-4rem auto 0', padding: '0 1.5rem',
        position: 'relative', zIndex: 10
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          
          {DEPARTMENTS.map((dept) => {
            const Icon = dept.icon;
            return (
              <Link to={dept.path} key={dept.id} style={{ textDecoration: 'none' }}>
                <div 
                  className="dept-card"
                  style={{
                    background: '#fff', borderRadius: '20px', padding: '2.5rem 2rem',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid var(--p-border, #E5E7EB)',
                    height: '100%', display: 'flex', flexDirection: 'column',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.08)';
                    e.currentTarget.style.borderColor = dept.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                    e.currentTarget.style.borderColor = 'var(--p-border, #E5E7EB)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
                    <div style={{
                      width: '64px', height: '64px', borderRadius: '16px',
                      background: dept.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: dept.color, flexShrink: 0
                    }}>
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 style={{ margin: '0 0 0.25rem 0', fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: 'var(--p-primary, #0A1628)', lineHeight: 1.3 }}>
                        {dept.name}
                      </h3>
                      <p style={{ margin: 0, fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', color: 'var(--p-muted, #6B7280)' }}>
                        {dept.bengaliName}
                      </p>
                    </div>
                  </div>
                  
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', color: 'var(--p-text-2, #374151)', lineHeight: 1.7, margin: '0 0 2rem 0', flex: 1 }}>
                    {dept.description}
                  </p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: dept.color, fontWeight: 600, fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif" }}>
                    View Department Details <ArrowRight size={18} />
                  </div>
                </div>
              </Link>
            );
          })}
          
        </div>
      </div>
    </div>
  );
}
