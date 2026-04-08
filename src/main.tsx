import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WagmiProvider } from 'wagmi'
import App from './App.tsx'
import { AuthProvider } from '@/lib/auth'
import { config } from '@/lib/wallet'
import './index.css'

// Sync ML's .dark class → RT's [data-theme="dark"] attribute
// Required because @ds-foundation/tokens dark CSS uses [data-theme="dark"]
function syncThemeAttribute() {
  const isDark = document.documentElement.classList.contains('dark')
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
}
syncThemeAttribute()
new MutationObserver(syncThemeAttribute).observe(
  document.documentElement,
  { attributes: true, attributeFilter: ['class'] }
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WagmiProvider config={config}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </WagmiProvider>
  </StrictMode>,
)
