import Script from 'next/script'

export default async function InnerLayout({ children }) {
     return (
          <body>
               {children}

               <Script src="/js/pixel.js" />
               <img
                    height="1"
                    width="1"
                    src="https://www.facebook.com/tr?id=1325016741540357&ev=PageView&noscript=1"
               />
          </body>
     )
}
