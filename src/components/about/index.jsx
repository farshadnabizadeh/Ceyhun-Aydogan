'use client'

import Form from '@/ReusableComponents/form'
import useWindow from '@/hooks/useWindow'
import Image from 'next/image'
import './about.css'

export default function About(props) {
     const { about, form, lead, fb, phone, message } = props
     const windowWidth = useWindow()
     return (
          <section
               className="about"
               id="about"
          >
               <Image
                    src={'/images/desktop-ceyhun.png'}
                    width={542}
                    height={770}
                    className="ceyhun-desktop"
                    alt="About dr. Ceyhun aydogan (bariatric surgery, weightloss surgery, obesity surgery)"
               />
               <div className="about-inner">
                    {windowWidth >= 992 ? (
                         <DesktopView
                              fb={fb}
                              about={about}
                              form={form}
                              lead={lead}
                              phoneNumber={phone}
                              message={message}
                         />
                    ) : (
                         <MobileView
                              fb={fb}
                              about={about}
                              form={form}
                              lead={lead}
                              phoneNumber={phone}
                              message={message}
                         />
                    )}
               </div>
          </section>
     )
}

function DesktopView({ form, lead, about, fb, phoneNumber, message }) {
     return (
          <>
               <div className="about-desktop-left">
                    <div className="icons-group">
                         {about.icons.map((item, index) => {
                              return (
                                   <IconItem
                                        key={index}
                                        index={index}
                                        title={item}
                                   />
                              )
                         })}
                    </div>
               </div>
               <div className="about-desktop-right">
                    <article>
                         <h2>{about.title}</h2>
                         <p dangerouslySetInnerHTML={{ __html: about.description }} />
                    </article>
                    <div className="form-wrapper">
                         <Form
                              class="about-form"
                              form={form}
                              lead={lead}
                              phone="phone0"
                              country="country0"
                              fb={fb}
                              phoneNumber={phoneNumber}
                              message={message}
                         />
                    </div>
               </div>
          </>
     )
}

function MobileView({ form, lead, about, fb, phoneNumber, message }) {
     return (
          <>
               <article className="about-mobile-article">
                    <h2>{about.title}</h2>
                    <p dangerouslySetInnerHTML={{ __html: about.description }} />
               </article>
               <div className="about-mobile-form">
                    <Image
                         src={'/images/mobile-ceyhun.png'}
                         width={336}
                         height={478}
                         style={{ height: 'auto' }}
                         alt="bariatric, weightloss dr.ceyhun aydogan"
                    />
                    <div className="about-mobile-form-wrapper">
                         <Form
                              class="about-form"
                              form={form}
                              lead={lead}
                              phone="phone0"
                              country="country0"
                              fb={fb}
                              phoneNumber={phoneNumber}
                              message={message}
                         />
                    </div>
               </div>
               <div className="icons-group">
                    {about.icons.map((item, index) => {
                         return (
                              <IconItem
                                   key={index}
                                   index={index}
                                   title={item}
                              />
                         )
                    })}
               </div>
          </>
     )
}

function IconItem({ title, index }) {
     return (
          <div className="icon-item">
               <Image
                    src={`/images/icon-${index + 1}.svg`}
                    width={50}
                    height={50}
                    alt={title}
               />
               <p dangerouslySetInnerHTML={{ __html: title }} />
          </div>
     )
}
