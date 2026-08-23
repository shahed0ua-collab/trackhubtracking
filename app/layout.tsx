import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TrackHub | Simple Purolator parcel tracking',
  description: 'Track Purolator packages, parcels, shipments, and delivery status with TrackHub. Enter a Purolator tracking number or scan your barcode on Android.',
  keywords: [
    'Purolator tracking',
    'Purolator package tracking',
    'Purolator parcel tracking',
    'Purolator shipment tracking',
    'track Purolator package',
    'track my Purolator package',
    'Purolator tracking number',
    'Purolator delivery status',
    'Purolator shipment status',
    'Purolator parcel tracker',
    'Purolator tracking app',
    'Purolator barcode scanner',
    'Purolator Canada tracking',
    'TrackHub',
  ],
  generator: 'TrackHub',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ed',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
