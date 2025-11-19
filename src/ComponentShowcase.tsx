import { useState } from 'react'

function ComponentShowcase() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [progress, setProgress] = useState(45)

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f8fafc, #f1f5f9)' }}>
      {/* Header */}
      <header style={{ borderBottom: '1px solid #e2e8f0', background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ 
                height: '40px', 
                width: '40px', 
                borderRadius: '8px', 
                background: 'linear-gradient(to bottom right, #3b82f6, #2563eb)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '20px'
              }}>
                UI
              </div>
              <div>
                <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Component Showcase</h1>
                <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Vite + React + TypeScript</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>React Components</h2>
          
          <div style={{ 
            background: 'white', 
            border: '1px solid #e2e8f0', 
            borderRadius: '12px', 
            padding: '24px',
            marginBottom: '16px'
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Interactive Counter</h3>
            <p style={{ color: '#64748b', marginBottom: '16px' }}>A simple counter to demonstrate state management</p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button 
                onClick={() => setProgress(Math.max(0, progress - 10))}
                style={{
                  padding: '8px 16px',
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Decrease
              </button>
              
              <div style={{ 
                padding: '8px 16px', 
                background: '#f8fafc', 
                borderRadius: '6px',
                fontWeight: '600'
              }}>
                Progress: {progress}%
              </div>
              
              <button 
                onClick={() => setProgress(Math.min(100, progress + 10))}
                style={{
                  padding: '8px 16px',
                  background: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Increase
              </button>
            </div>
            
            <div style={{ marginTop: '16px' }}>
              <div style={{
                width: '100%',
                height: '8px',
                background: '#f1f5f9',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: '#3b82f6',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ComponentShowcase