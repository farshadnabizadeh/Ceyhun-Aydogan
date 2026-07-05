'use client'
import './form.css'
import { useRef, useState } from 'react'
import _debounce from 'lodash/debounce'
import useIntlTelInput from '@/hooks/useIntlTelInput'
import ReCAPTCHA from 'react-google-recaptcha'
import WpLink from '../link'

export default function Form(props) {
     const [name, setName] = useState('')
     const [email, setEmail] = useState('')
     const [phone, setPhone] = useState('')
     const recaptchaRef = useRef()
     const iti = useIntlTelInput(props.phone, props.country)

     // submit
     async function ContactFormCheckMandatory(event) {
          const token = await recaptchaRef.current.execute()
          if (!token) {
               return event.preventDefault()
          }

          let input = document.getElementById(props.phone)
          if (!iti.isValidNumber()) {
               input.setCustomValidity(props.texts.form_phone_validation)
               input.reportValidity()
               return event.preventDefault()
          }

          const validNumber = iti.getNumber()

          await fetch(`https://hotelistan-services.freeddns.org/api/service/abandon/del?phone=${validNumber}`, {
               credentials: 'include',
          })

          return false
     }

     // phone change handler
     const phoneChangeHandler = async (e) => {
          e.target.setCustomValidity('')
          const cleanedValue = e.target.value.replace(/\D/g, '')
          setPhone(cleanedValue)

          if (iti.isValidNumber()) {
               const location = window.location.href
               const website = location.split('?')[0]
               const validNumber = iti.getNumber()
               await fetch(
                    `https://hotelistan-services.freeddns.org/api/service/abandon?phone=${validNumber}&website=${website}&name=${name}&email=${email}&lead_source=${props.lead.LEAD_SOURCE}&lead_lang=${props.lead.LEAD_LANGUAGE}&lead_procedure=gastric_sleeve&lead_interest=bariatric`,
                    { credentials: 'include' }
               )
          }
     }

     // E-posta değişiklik işleyicisi
     const debouncedEmailChangeHandler = _debounce(async (e) => {
          setEmail(e.target.value)

          const validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/

          const location = window.location.href
          const website = location.split('?')[0]

          if (e.target.value.match(validRegex) && iti.isValidNumber()) {
               const validNumber = iti.getNumber()
               await fetch(
                    `https://hotelistan-services.freeddns.org/api/service/abandon?phone=${validNumber}&website=${website}&name=${name}&email=${e.target.value}&lead_source=${props.lead.LEAD_SOURCE}&lead_lang=${props.lead.LEAD_LANGUAGE}&lead_procedure=gastric_sleeve&lead_interest=bariatric`
               )
          }
     }, 200)

     return (
          <div
               id="free-consultation"
               className="form-container"
          >
               <h2
                    className="keep-rtl"
                    id="get-a-price"
                    dangerouslySetInnerHTML={{ __html: props.form.title }}
               ></h2>
               <p
                    className="keep-rtl"
                    dangerouslySetInnerHTML={{ __html: props.form.description }}
               />

               <form
                    id="contactForm"
                    action="https://crm.zoho.com/crm/WebToLeadForm"
                    name="WebToLeads4841144000141107563"
                    method="POST"
                    acceptCharset="UTF-8"
                    onSubmit={(event) => ContactFormCheckMandatory(event)}
                    className={props.class}
               >
                    <ReCAPTCHA
                         size="invisible"
                         ref={recaptchaRef}
                         sitekey="6LdQeYEpAAAAAJ5zvM-w0084W-bwVDY2-FDs2a2d"
                    />
                    <label
                         style={{ display: 'none' }}
                         htmlFor="Last_Name"
                    ></label>
                    <input
                         type="text"
                         id="Last_Name"
                         name="Last Name"
                         maxLength="80"
                         placeholder={props.form.placeholder_name}
                         className="keep-rtl"
                         required
                         onChange={(e) => setName(e.target.value)}
                    />

                    <label
                         htmlFor="Phone"
                         style={{ display: 'none' }}
                    ></label>

                    <input
                         className=""
                         type="tel"
                         id={props.phone}
                         name="Phone"
                         autoComplete="tel"
                         maxLength="15"
                         placeholder={props.form.placeholder_phone}
                         value={phone}
                         required
                         onChange={(e) => phoneChangeHandler(e)}
                    />

                    <label
                         htmlFor="Email"
                         style={{ display: 'none' }}
                    ></label>
                    <input
                         className="keep-rtl"
                         type="email"
                         id="Email"
                         name="Email"
                         maxLength="100"
                         placeholder={props.form.placeholder_mail}
                         required={false}
                         onChange={(e) => debouncedEmailChangeHandler(e)}
                    />

                    <input
                         style={{ display: 'none' }}
                         type="hidden"
                         id={props.country}
                         name="Country"
                         maxLength="100"
                         value="DefaultCountry"
                         readOnly
                    />
                    <input
                         className="hidden"
                         style={{ display: 'none' }}
                         type="text"
                         id="LEADCF1"
                         name="LEADCF1"
                         maxlength="255"
                         value={props.fb ? 'Ceyhun/Web' : ''}
                    />
                    <input
                         type="text"
                         className="hidden"
                         id="LEADCF2"
                         name="LEADCF2"
                         value={props.lead.LEAD_LANGUAGE}
                         readOnly
                    />

                    <input
                         type="text"
                         className="hidden lead-source"
                         id="Lead_Source"
                         value={props.fb ? props.lead.LEAD_SOURCE_FB : props.lead.LEAD_SOURCE}
                         name="Lead Source"
                         readOnly
                    />

                    <input
                         className="hidden"
                         id="LEADCF48"
                         name="LEADCF48"
                         //    multiple
                         type="text"
                         value="Bariatric"
                         readOnly
                    />

                    <input
                         className="hidden"
                         id="LEADCF15"
                         name="LEADCF15"
                         //    multiple
                         value={'Gastric Sleeve'}
                         readOnly
                    />

                    <input
                         className="hidden"
                         type="text"
                         name="xnQsjsdp"
                         value="4d1b74822f084abb04e9de6f5ad9e86a154ff6aad841ae18b535068950765e71"
                         readOnly
                    />
                    <input
                         className="hidden"
                         type="text"
                         name="xmIwtLD"
                         defaultValue="2a243119d4a68c62c9133a174f74efd792c31cfc34f72abf109d48a2ac41314fa2a3b450947507df33d33bf1c9edb9d8"
                         readOnly
                    />
                    <input
                         className="hidden"
                         type="text"
                         name="actionType"
                         value="TGVhZHM="
                         readOnly
                    />
                    <input
                         className="hidden"
                         type="text"
                         name="returnURL"
                         value="http://ceyhunaydogan.com/thank-you"
                         readOnly
                    />

                    <input
                         type="hidden"
                         className="hidden"
                         id="zc_gad"
                         name="zc_gad"
                         defaultValue=""
                         data-auto-fetch-param="zc_gad"
                    />
                    <input
                         type="hidden"
                         className="hidden"
                         id="LEADCF35"
                         name="LEADCF35"
                         defaultValue=""
                         data-auto-fetch-param="utm_source"
                    />
                    <input
                         type="hidden"
                         className="hidden"
                         id="LEADCF36"
                         name="LEADCF36"
                         defaultValue=""
                         data-auto-fetch-param="utm_medium"
                    />
                    <input
                         type="hidden"
                         className="hidden"
                         id="LEADCF37"
                         name="LEADCF37"
                         defaultValue=""
                         data-auto-fetch-param="utm_matchtype"
                    />
                    <input
                         type="hidden"
                         className="hidden"
                         id="LEADCF38"
                         name="LEADCF38"
                         defaultValue=""
                         data-auto-fetch-param="utm_keyword"
                    />
                    <input
                         type="hidden"
                         className="hidden"
                         id="LEADCF39"
                         name="LEADCF39"
                         defaultValue=""
                         data-auto-fetch-param="utm_network"
                    />
                    <input
                         type="hidden"
                         className="hidden"
                         id="LEADCF40"
                         name="LEADCF40"
                         defaultValue=""
                         data-auto-fetch-param="gclid"
                    />

                    <button
                         type="submit"
                         value="Submit"
                         id="formsubmit"
                         title="Submit"
                    >
                         {props.form.button}
                    </button>
                    <WpLink
                         title={props.form.wp_title}
                         message={props.message}
                         phone={props.phoneNumber}
                    />
               </form>
          </div>
     )
}
