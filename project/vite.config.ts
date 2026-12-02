import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Header keamanan (sama dengan public/_headers & vercel.json).
// Dipakai untuk `vite preview`; mode dev tidak diberi CSP agar HMR tetap jalan.
const securityHeaders: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'accelerometer=(), autoplay=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

const csp =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; frame-src https://maps.google.com https://www.google.com; connect-src 'self'; media-src 'self'; manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"

// Menyisipkan CSP via <meta> hanya saat build produksi (cadangan bila host tidak mendukung file header).
function cspMeta(): Plugin {
  return {
    name: 'orocha-csp-meta',
    apply: 'build',
    transformIndexHtml() {
      return [
        { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: csp }, injectTo: 'head-prepend' },
        { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head' },
      ]
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), cspMeta()],
  preview: {
    headers: { ...securityHeaders, 'Content-Security-Policy': `${csp}; frame-ancestors 'none'` },
  },
})
