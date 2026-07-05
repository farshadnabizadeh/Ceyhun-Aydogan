'use client'
import './why.css'

import Form from '@/ReusableComponents/form'
import WpLink from '@/ReusableComponents/link'
import { TiTickOutline } from 'react-icons/ti'

export default function Why(props) {
     const { why, form, lead, fb, phone, message } = props
     return (
          <section
               className="why"
               id="why"
          >
               <div className="why-inner">
                    <div className="why-form-wrapper">
                         <Form
                              class="why-form"
                              form={form}
                              lead={lead}
                              phone="phone2"
                              fb={fb}
                              country="country2"
                              phoneNumber={phone}
                              message={message}
                         />
                    </div>
                    <div className="why-content">
                         <article className="why-titles">
                              <h2>{why.title}</h2>
                              <p dangerouslySetInnerHTML={{ __html: why.description }} />
                         </article>
                         <ul>
                              {why.allReason.map((item, index) => {
                                   return (
                                        <li key={index}>
                                             <div className="why-icon">
                                                  <TiTickOutline
                                                       fontSize={45}
                                                       color="#1d96bf"
                                                  />
                                             </div>
                                             <div className="why-text">
                                                  <h3>{item.title}</h3>
                                                  <p
                                                       dangerouslySetInnerHTML={{
                                                            __html: item.description,
                                                       }}
                                                  />
                                             </div>
                                        </li>
                                   )
                              })}
                         </ul>
                    </div>
                    <WpLink
                         phone={phone}
                         message={message}
                         title={why.wp_title}
                    />
               </div>
          </section>
     )
}
