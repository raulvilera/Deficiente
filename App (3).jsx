import React, { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import Login from './Login'
import Plataforma from './Plataforma'
import Nav from './Nav'
import Hero from './Hero'
import Problema from './Problema'
import { Lei, Solucao, AssistenteIA, Pioneiros, Pricing, CTAFinal, Footer } from './Sections'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [route, setRoute] = useState('landing')

  useEffect(() => {
    const path = window.location.pathname
    if (path.startsWith('/login')) setRoute('login')
    else if (path.startsWith('/plataforma')) setRoute('plataforma')
    else setRoute('landing')

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user)
        if (path.startsWith('/plataforma') || path.startsWith('/login')) {
          setRoute('plataforma')
        }
      }
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  function goLogin() {
    window.history.pushState({}, '', '/login')
    setRoute('login')
  }

  function onLogin(loggedUser) {
    setUser(loggedUser)
    window.history.pushState({}, '', '/plataforma')
    setRoute('plataforma')
  }

  function onLogout() {
    setUser(null)
    window.history.pushState({}, '', '/')
    setRoute('landing')
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans',sans-serif", background: '#faf9f6' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 24, fontWeight: 700, color: '#1a1a1a', marginBottom: 12 }}>
            Inclui<span style={{ color: '#0d9488' }}>App</span>
          </div>
          <div style={{ fontSize: 13, color: '#9ca3af' }}>Carregando...</div>
        </div>
      </div>
    )
  }

  if (route === 'plataforma') {
    if (!user) { goLogin(); return null }
    return <Plataforma user={user} onLogout={onLogout} />
  }

  if (route === 'login') {
    if (user) { onLogin(user); return null }
    return <Login onLogin={onLogin} />
  }

  return (
    <>
      <Nav onClickAcessar={goLogin} />
      <Hero />
      <Problema />
      <Lei />
      <Solucao />
      <AssistenteIA />
      <Pioneiros />
      <Pricing />
      <CTAFinal />
      <Footer />
    </>
  )
}
