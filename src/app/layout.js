import Script from 'next/script'
import { Poppins } from 'next/font/google'
import './globals.css'
import PwaRegister from '@/components/PwaRegister'
import OfflineIndicator from '@/components/OfflineIndicator'

export const metadata = {
     title: 'Gastric Sleeve Bariatric Surgery by Op. Dr. Ceyhun Aydoğan',
     description:
          'Experience life-changing gastric sleeve bariatric surgery by Ceyhun Aydoğan. Specializing in this advanced weight loss procedure, our skilled surgeon offers personalized care for a healthier, happier you. Take control of your life today',
     keywords: 'Gastric Sleeve Turkey',
     icons: [{ rel: 'icon', url: '/favicon.svg' }],
     manifest: '/manifest.json',
     other: {
          'theme-color': '#0f5c4b',
     },
     robots: {
          index: false,
          follow: true,
     },
}

const poppins = Poppins({
     weight: ['400', '500', '600'],
     style: ['normal', 'italic'],
     subsets: ['latin'],
     display: 'swap',
})

export default async function RootLayout({ children }) {
     return (
          <html
               lang="en"
               className={poppins.className}
          >
               <head>
                    <Script
                         src="/js/hotjar.js"
                         strategy="beforeInteractive"
                    />
               </head>
                <body>
                     <OfflineIndicator />
                     <PwaRegister />
                     {children}
                     <Script
                         id="wf_anal"
                         src="https://crm.zohopublic.com/crm/WebFormAnalyticsServeServlet?rid=25e89f1a34e0be29f3a7f994287202122cae1c1da060eb88f9af2a43d93378dec2f424eb712cd2b747630ce807f23830gid57c96693087cd0a0cfaf48a8def1747787aa2f5ecc4050f95b3d9756484dacd5gidf4463d4c66c2a19eb60663dff7561902b9a0b1b287674d4059788621641ff8afgid635c5ebb3fb7798d03a81283d3da3d489643eb7fb3fc4c017766330b47a1589c&tw=cf0e8ce9a7983373413f881b33684feec20c5b597982b7d207c177b1ec3daf26"
                         strategy="afterInteractive"
                    />
                    <Script
                         src="/js/gtm.js"
                         strategy="afterInteractive"
                    />
                    <Script
                         src="/js/wp.js"
                         strategy="afterInteractive"
                    />
               </body>
          </html>
     )
}
