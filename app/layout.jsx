import './globals.css'

export const metadata = {
  title: 'Popular Movies - Apple Style',
  description: 'A beautiful movie showcase application with Apple design style featuring popular movies',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
} 