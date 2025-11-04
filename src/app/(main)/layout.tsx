import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import { Providers } from './providers'
import SideBar from '@/app/components/SideBar'
import Header from '@/app/components/Header'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Translation Platform',
  description: 'Translation Platform',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body
        className={`${inter.variable} font-inter antialiased`}
      >
        <Providers>
          <SideBar />
          <Header />
          <main className='pt-25 md:pt-2.5 pl-0 md:pl-[80px]'>
            <div className='p-3 md:p-5'>{children}</div>
          </main>
        </Providers>
      </body>
    </html>
  )
}
