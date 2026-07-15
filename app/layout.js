import './globals.css'

export const metadata = {
  title: 'Screen Recorder',
  description: 'Professional screen and microphone recording tool',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
