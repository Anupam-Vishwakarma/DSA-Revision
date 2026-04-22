import { useState, useEffect } from 'react'
import { chapters } from './data/chapters'

const BLOCK_STYLES = {
  concept: { border: '#334155', bg: '#0d1117', label: 'CONCEPT', labelColor: '#94a3b8' },
  code:    { border: '#1e3a5f', bg: '#0a1628', label: 'CODE',    labelColor: '#38bdf8' },
  tip:     { border: '#1a3320', bg: '#0a1a10', label: '⚡ TIP',  labelColor: '#4ade80' },
  warning: { border: '#3a1a10', bg: '#1a0a08', label: '🚨 CAUTION', labelColor: '#fb923c' },
}

function Block({ block }) {
  const st = BLOCK_STYLES[block.type] || BLOCK_STYLES.concept
  return (
    <div style={{
      border: `1px solid ${st.border}`,
      borderRadius: 10,
      overflow: 'hidden',
      marginBottom: 20,
    }}>
      <div style={{
        background: st.bg,
        padding: '10px 20px',
        borderBottom: `1px solid ${st.border}`,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <span style={{
          fontSize: 10, fontWeight: 700, letterSpacing: 2,
          color: st.labelColor, fontFamily: 'var(--font-mono)',
        }}>{st.label}</span>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0' }}>
          {block.title}
        </span>
      </div>
      <pre style={{
        margin: 0,
        padding: '20px 24px',
        fontSize: 13,
        lineHeight: 2,
        color: block.type === 'code' ? '#93c5fd' : '#cbd5e1',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        fontFamily: 'var(--font-mono)',
        background: block.type === 'code' ? '#060d1a' : 'transparent',
        overflowX: 'auto',
      }}>{block.content}</pre>
    </div>
  )
}

function ProgressBar({ current, total, color }) {
  return (
    <div style={{ background: '#1e1e30', borderRadius: 4, height: 4, width: '100%' }}>
      <div style={{
        background: color,
        width: `${(current / total) * 100}%`,
        height: '100%',
        borderRadius: 4,
        transition: 'width 0.4s ease',
      }} />
    </div>
  )
}

export default function App() {
  const [activeChapter, setActiveChapter] = useState(0)
  const [activeSection, setActiveSection] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [progress, setProgress] = useState({})
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)

  const ch  = chapters[activeChapter]
  const sec = ch.sections[activeSection]

  // Mark section as done
  const markDone = () => {
    const key = `${activeChapter}-${activeSection}`
    setProgress(p => ({ ...p, [key]: !p[key] }))
  }

  const isDone = (ci, si) => progress[`${ci}-${si}`]

  const totalSections = chapters.reduce((acc, c) => acc + c.sections.length, 0)
  const doneSections  = Object.keys(progress).filter(k => progress[k]).length

  const goNext = () => {
    if (activeSection < ch.sections.length - 1) {
      setActiveSection(s => s + 1)
    } else if (activeChapter < chapters.length - 1) {
      setActiveChapter(c => c + 1)
      setActiveSection(0)
    }
  }

  const goPrev = () => {
    if (activeSection > 0) {
      setActiveSection(s => s - 1)
    } else if (activeChapter > 0) {
      const prevCh = chapters[activeChapter - 1]
      setActiveChapter(c => c - 1)
      setActiveSection(prevCh.sections.length - 1)
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT') return
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft')  goPrev()
      if (e.key === 'd') markDone()
      if (e.key === '/') { e.preventDefault(); setShowSearch(s => !s) }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [activeChapter, activeSection])

  const filteredChapters = searchQuery
    ? chapters.filter(c =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.sections.some(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : chapters

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>

      {/* ── TOP BAR ── */}
      <header style={{
        background: '#0a0a14',
        borderBottom: '1px solid #1e1e30',
        padding: '0 20px',
        height: 52,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexShrink: 0,
        zIndex: 10,
      }}>
        <button onClick={() => setSidebarOpen(o => !o)} style={{
          background: '#13131f', border: '1px solid #1e1e30',
          color: '#64748b', padding: '6px 10px', borderRadius: 6,
          fontSize: 16, cursor: 'pointer',
          transition: 'all 0.2s',
        }}>☰</button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 16, fontWeight: 800, color: '#e2e8f0',
            letterSpacing: 1,
          }}>DSA</span>
          <span style={{
            background: '#1e3a5f', color: '#38bdf8',
            fontSize: 10, fontWeight: 700, padding: '2px 8px',
            borderRadius: 3, letterSpacing: 2,
          }}>MASTER NOTES</span>
        </div>

        <span style={{ color: '#334155', fontSize: 12 }}>Infosys 2026 · Python</span>

        <div style={{ flex: 1 }} />

        {/* Search */}
        <button onClick={() => setShowSearch(s => !s)} style={{
          background: showSearch ? '#1e1e30' : 'transparent',
          border: '1px solid #1e1e30',
          color: '#64748b', padding: '5px 12px',
          borderRadius: 6, fontSize: 12, cursor: 'pointer',
        }}>🔍 Search  <span style={{ color: '#334155' }}>/</span></button>

        {/* Overall progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 160 }}>
          <span style={{ fontSize: 11, color: '#475569' }}>
            {doneSections}/{totalSections}
          </span>
          <div style={{ flex: 1 }}>
            <ProgressBar current={doneSections} total={totalSections} color="#22d3ee" />
          </div>
          <span style={{ fontSize: 11, color: '#22d3ee' }}>
            {Math.round(doneSections/totalSections*100)}%
          </span>
        </div>
      </header>

      {/* Search bar */}
      {showSearch && (
        <div style={{
          background: '#0d0d1a', borderBottom: '1px solid #1e1e30',
          padding: '10px 20px',
        }}>
          <input
            autoFocus
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Chapter ya section search karo..."
            style={{
              background: '#13131f', border: '1px solid #252538',
              color: '#e2e8f0', padding: '8px 16px', borderRadius: 6,
              fontFamily: 'var(--font-mono)', fontSize: 13,
              width: '100%', outline: 'none',
            }}
          />
        </div>
      )}

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* ── SIDEBAR ── */}
        {sidebarOpen && (
          <aside style={{
            width: 260,
            background: '#09090f',
            borderRight: '1px solid #1e1e30',
            overflowY: 'auto',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ padding: '14px 16px 8px', color: '#334155', fontSize: 10, letterSpacing: 2, fontWeight: 700 }}>
              CHAPTERS ({chapters.length})
            </div>

            {filteredChapters.map((c) => {
              const ci = chapters.indexOf(c)
              const chDone = c.sections.filter((_, si) => isDone(ci, si)).length
              return (
                <div key={c.id}>
                  {/* Chapter header */}
                  <button
                    onClick={() => { setActiveChapter(ci); setActiveSection(0) }}
                    style={{
                      width: '100%',
                      background: activeChapter === ci ? '#111120' : 'transparent',
                      border: 'none',
                      borderLeft: activeChapter === ci ? `3px solid ${c.color}` : '3px solid transparent',
                      padding: '10px 14px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 16 }}>{c.emoji}</span>
                      <span style={{
                        fontSize: 12, fontWeight: 600, lineHeight: 1.3,
                        color: activeChapter === ci ? c.color : '#94a3b8',
                        flex: 1,
                      }}>{c.title}</span>
                      {chDone > 0 && (
                        <span style={{ fontSize: 10, color: c.color, opacity: 0.7 }}>
                          {chDone}/{c.sections.length}
                        </span>
                      )}
                    </div>
                    <div style={{ paddingLeft: 24 }}>
                      <ProgressBar current={chDone} total={c.sections.length} color={c.color} />
                    </div>
                    <div style={{ fontSize: 10, color: '#334155', paddingLeft: 24, marginTop: 4 }}>
                      {c.difficulty} · {c.estimatedTime}
                    </div>
                  </button>

                  {/* Sections (only show for active chapter) */}
                  {activeChapter === ci && c.sections.map((s, si) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveSection(si)}
                      style={{
                        width: '100%',
                        background: activeSection === si ? '#14142a' : 'transparent',
                        border: 'none',
                        borderLeft: activeSection === si
                          ? `3px solid ${c.color}88`
                          : '3px solid transparent',
                        padding: '7px 14px 7px 32px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        color: activeSection === si ? '#cbd5e1' : '#475569',
                        fontSize: 11,
                        transition: 'all 0.15s',
                      }}
                    >
                      <span style={{ fontSize: 13 }}>{s.icon}</span>
                      <span style={{ flex: 1 }}>{s.title}</span>
                      {isDone(ci, si) && (
                        <span style={{ color: c.color, fontSize: 12 }}>✓</span>
                      )}
                    </button>
                  ))}
                </div>
              )
            })}

            {/* Keyboard shortcuts */}
            <div style={{
              marginTop: 'auto',
              padding: '16px',
              borderTop: '1px solid #1e1e30',
              fontSize: 10,
              color: '#334155',
              lineHeight: 1.8,
            }}>
              <div style={{ marginBottom: 6, color: '#475569', fontWeight: 600 }}>SHORTCUTS</div>
              <div>← → &nbsp; Navigate</div>
              <div>D &nbsp;&nbsp;&nbsp;&nbsp; Mark done</div>
              <div>/ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Search</div>
            </div>
          </aside>
        )}

        {/* ── MAIN CONTENT ── */}
        <main style={{
          flex: 1,
          overflowY: 'auto',
          padding: '32px 40px 60px',
          background: 'var(--bg)',
        }}>
          <div className="fade-in" key={`${activeChapter}-${activeSection}`}>

            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, fontSize: 12, color: '#475569' }}>
              <span style={{ color: ch.color }}>{ch.emoji}</span>
              <span>{ch.title}</span>
              <span>›</span>
              <span style={{ color: '#94a3b8' }}>{sec.icon} {sec.title}</span>
              <div style={{ flex: 1 }} />
              <span style={{ color: '#334155' }}>
                {activeChapter + 1}.{activeSection + 1} / {chapters.length}.{ch.sections.length}
              </span>
            </div>

            {/* Section header */}
            <div style={{
              display: 'flex', alignItems: 'flex-start',
              justifyContent: 'space-between', marginBottom: 28, gap: 16,
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ fontSize: 32 }}>{sec.icon}</span>
                  <div>
                    <div style={{ fontSize: 11, color: ch.color, letterSpacing: 2, fontWeight: 700, marginBottom: 4 }}>
                      CHAPTER {ch.id} · {ch.difficulty} · {ch.estimatedTime}
                    </div>
                    <h1 style={{
                      fontSize: 24, fontWeight: 800,
                      fontFamily: 'var(--font-display)',
                      color: '#f1f5f9', margin: 0,
                    }}>{sec.title}</h1>
                  </div>
                </div>
              </div>

              <button onClick={markDone} style={{
                background: isDone(activeChapter, activeSection) ? ch.dark : '#13131f',
                border: `1px solid ${isDone(activeChapter, activeSection) ? ch.color : '#252538'}`,
                color: isDone(activeChapter, activeSection) ? ch.color : '#475569',
                padding: '8px 16px', borderRadius: 8,
                fontSize: 12, fontWeight: 600, cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}>
                {isDone(activeChapter, activeSection) ? '✓ Done' : 'Mark Done  [D]'}
              </button>
            </div>

            {/* Section pills */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
              {ch.sections.map((s, si) => (
                <button key={s.id} onClick={() => setActiveSection(si)} style={{
                  background: activeSection === si ? ch.dark : 'transparent',
                  border: `1px solid ${activeSection === si ? ch.color + '66' : '#1e1e30'}`,
                  color: activeSection === si ? ch.color : '#475569',
                  padding: '5px 14px', borderRadius: 20,
                  fontSize: 11, cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  transition: 'all 0.15s',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <span>{s.icon}</span>
                  <span>{s.title}</span>
                  {isDone(activeChapter, si) && (
                    <span style={{ color: ch.color }}>✓</span>
                  )}
                </button>
              ))}
            </div>

            {/* Content blocks */}
            {sec.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            {/* Navigation */}
            <div style={{
              display: 'flex', gap: 12, marginTop: 32,
              justifyContent: 'space-between', alignItems: 'center',
            }}>
              <button onClick={goPrev} style={{
                background: '#0e0e1a',
                border: '1px solid #1e1e30',
                color: '#94a3b8',
                padding: '12px 24px', borderRadius: 8,
                fontSize: 13, cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
              }}>← Prev  [←]</button>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: '#334155', marginBottom: 6 }}>
                  {doneSections} of {totalSections} sections done
                </div>
                <div style={{ width: 200 }}>
                  <ProgressBar current={doneSections} total={totalSections} color={ch.color} />
                </div>
              </div>

              <button onClick={goNext} style={{
                background: ch.dark,
                border: `1px solid ${ch.color}55`,
                color: ch.color,
                padding: '12px 24px', borderRadius: 8,
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
              }}>Next  [→] →</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
