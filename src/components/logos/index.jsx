import Image from 'next/image'
import './logos.css'
import Marquee from 'react-fast-marquee'
export default function Logos() {
     return (
          <section className="logos">
               <div className="logos-inner">
                    <Marquee>
                         <div className="img">
                              <Image
                                   className="img-1"
                                   src={'/images/logo-1.png'}
                                   width={340}
                                   height={61}
                                   alt="ministry of healt"
                              />
                         </div>
                         <div className="img">
                              <Image
                                   className="img-2"
                                   src={'/images/logo-2.png'}
                                   width={170}
                                   height={144}
                                   alt="covidien"
                              />
                         </div>
                         <div className="img">
                              <Image
                                   className="img-3"
                                   src={'/images/logo-3.png'}
                                   width={262}
                                   height={96}
                                   alt="ifs"
                              />
                         </div>
                         <div className="img">
                              <Image
                                   className="img-4"
                                   src={'/images/logo-4.png'}
                                   width={262}
                                   height={96}
                                   alt="ifs"
                              />
                         </div>
                         <div className="img">
                              <Image
                                   className="img-5"
                                   src={'/images/logo-5.png'}
                                   width={262}
                                   height={96}
                                   alt="ifs"
                              />
                         </div>
                    </Marquee>
               </div>
          </section>
     )
}
