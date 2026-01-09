import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = process.env.REPO_NAME || 'mini-app'
const isUserPages = repoName.endsWith('.github.io')
const base = process.env.GITHUB_PAGES === 'true' && !isUserPages ? `/${repoName}/` : '/'

export default defineConfig({
  plugins: [react()],
  base: base,
  server: {
    port: 3000,
    host: true
  }
})
