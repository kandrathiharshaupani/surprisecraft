import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CreateSurprisePage from './pages/CreateSurprisePage'
import ViewSurprisePage from './pages/ViewSurprisePage'
import MySurprisesPage from './pages/MySurprisesPage'
import SimpleMessageView from './components/SimpleMessageView'

export default function App() {
  const [route, setRoute] = useState('home')
  const [routeParam, setRouteParam] = useState(null)

  const parseCurrentRoute = () => {
    // 1. Check URL query parameters (e.g. ?surprise=surp_123 or ?id=surp_123)
    const urlParams = new URLSearchParams(window.location.search)
    const querySurprise = urlParams.get('surprise') || urlParams.get('id')
    if (querySurprise) {
      const cleanId = querySurprise.trim().split(/[?#&]/)[0].replace(/[^a-zA-Z0-9_-]/g, '')
      if (cleanId) {
        setRoute('surprise')
        setRouteParam(cleanId)
        return
      }
    }

    // 2. Check hash routing (e.g. #/surprise/surp_123 or #surprise/surp_123)
    const rawHash = window.location.hash || ''
    if (rawHash) {
      const cleanHash = rawHash.replace(/^#\/?/, '')
      const hashParts = cleanHash.split('/').filter(Boolean)
      const primaryHash = hashParts[0] ? hashParts[0].split(/[?#&]/)[0] : ''

      if (primaryHash === 'surprise') {
        const idPart = hashParts[1] ? hashParts[1].split(/[?#&]/)[0].replace(/[^a-zA-Z0-9_-]/g, '') : null
        setRoute('surprise')
        setRouteParam(idPart)
        return
      } else if (primaryHash === 'create') {
        setRoute('create')
        setRouteParam(null)
        return
      } else if (primaryHash === 'simple') {
        setRoute('simple')
        setRouteParam(null)
        return
      } else if (primaryHash === 'my-surprises') {
        setRoute('my-surprises')
        setRouteParam(null)
        return
      } else if (primaryHash === 'home' || primaryHash === '') {
        setRoute('home')
        setRouteParam(null)
        return
      }
    }

    // 3. Check pathname routing (e.g. /surprise/surp_123, /create, etc.)
    const pathname = window.location.pathname || ''
    const pathParts = pathname.split('/').filter(Boolean)
    const primaryPath = pathParts[0] || ''

    if (primaryPath === 'surprise') {
      const idPart = pathParts[1] ? pathParts[1].split(/[?#&]/)[0].replace(/[^a-zA-Z0-9_-]/g, '') : null
      setRoute('surprise')
      setRouteParam(idPart)
      return
    } else if (primaryPath === 'create') {
      setRoute('create')
      setRouteParam(null)
      return
    } else if (primaryPath === 'simple') {
      setRoute('simple')
      setRouteParam(null)
      return
    } else if (primaryPath === 'my-surprises') {
      setRoute('my-surprises')
      setRouteParam(null)
      return
    }

    // Default to home
    setRoute('home')
    setRouteParam(null)
  }

  useEffect(() => {
    parseCurrentRoute()
    window.addEventListener('hashchange', parseCurrentRoute)
    window.addEventListener('popstate', parseCurrentRoute)
    return () => {
      window.removeEventListener('hashchange', parseCurrentRoute)
      window.removeEventListener('popstate', parseCurrentRoute)
    }
  }, [])

  const handleNavigate = (newRoute, param = null) => {
    if (newRoute === 'home') {
      window.location.hash = '#/'
    } else if (newRoute === 'surprise' && param) {
      window.location.hash = `#/surprise/${param}`
    } else {
      window.location.hash = `#/${newRoute}`
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      <main style={{ flex: 1 }}>
        {route === 'home' && <HomePage onNavigate={handleNavigate} />}
        {route === 'create' && <CreateSurprisePage onNavigate={handleNavigate} />}
        {route === 'simple' && (
          <div className="bg-pastel-mesh" style={{ minHeight: 'calc(100vh - 70px)', padding: '30px 20px 60px 20px' }}>
            <div className="container">
              <SimpleMessageView />
            </div>
          </div>
        )}
        {route === 'surprise' && (
          <ViewSurprisePage surpriseId={routeParam} onNavigate={handleNavigate} />
        )}
        {route === 'my-surprises' && <MySurprisesPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}
