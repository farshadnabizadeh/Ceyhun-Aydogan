'use client'

import './footer.css'
import Link from 'next/link'
import Image from 'next/image'
import useFetch from '@/hooks/useFetch'

export default function Footer(props) {
   const location = window.location.href
   const website = location.split('?')[0]
   const queries = location.split('?')[1]
   const { footer, lang } = props
   useFetch({ lang, queries, website })

   return (
      <footer
         className={`keep-ltr footer`}
         id="contact"
      >
         <div className="footer-inner">
            <div className="footer-top">
               <div className="logo-group">
                  <Link href="#">
                     <Image
                        src={'/images/logo-white.png'}
                        alt="some"
                        width={213.6}
                        height={65.2}
                     />
                  </Link>
                  <p>{footer.motto}</p>
               </div>
               <div className={'socialmedia-container'}>
                  <Link
                     target="_blank"
                     href="https://www.facebook.com/opdrceyhunaydogan"
                  >
                     <Image
                        src={'/images/facebook.svg'}
                        alt="facebook dr. ceyhun aydoğan"
                        width={47.19}
                        height={47.19}
                     />
                  </Link>
                  <Link
                     target="_blank"
                     href="https://www.instagram.com/opdrceyhunaydogan/"
                  >
                     <Image
                        src={'/images/instagram.svg'}
                        alt="instagram dr. ceyhun aydoğan"
                        width={47.19}
                        height={47.19}
                     />
                  </Link>
                  <Link
                     target="_blank"
                     href="https://www.youtube.com/@op.dr.ceyhunaydogan1009"
                  >
                     <Image
                        src={'/images/youtube.svg'}
                        alt="youtube dr. ceyhun aydoğan"
                        width={47.19}
                        height={47.19}
                     />
                  </Link>
                  <Link
                     target="_blank"
                     href="https://www.tiktok.com/@drceyhunaydogan"
                  >
                     <Image
                        src={'/images/tiktok.svg'}
                        alt="tiktok dr. ceyhun aydoğan"
                        width={47.19}
                        height={47.19}
                     />
                  </Link>
               </div>
               <div className={'address'}>
                  <Link
                     href={'https://maps.app.goo.gl/o6Su6yP4wbsavczf6'}
                     target="_blank"
                     rel="noopener noreferrer"
                  >
                     <Image
                        src={'/images/address.svg'}
                        alt="address"
                        width={18}
                        height={24}
                     />
                     <span>
                        Tugay Yolu Caddesi, No: 20/B No: 19 Ofisim İstanbul,
                        Maltepe İstanbul
                     </span>
                  </Link>
                  <Link href="mailto:info@ceyhunaydogan.com">
                     <Image
                        src={'/images/email.svg'}
                        alt="email"
                        width={24.8}
                        height={18.6}
                     />
                     <span>info@ceyhunaydogan.com</span>
                  </Link>
                  <Link href="#">
                     <Image
                        src={'/images/phone.svg'}
                        alt="phone"
                        width={24.02}
                        height={24.02}
                     />
                     <span>{footer.phone}</span>
                  </Link>
               </div>
            </div>
            <div className="footer-bottom">
               <p>Copyright © 2023 Ceyhun Aydoğan</p>
            </div>
         </div>
      </footer>
   )
}
