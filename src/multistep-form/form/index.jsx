'use client'
import { useState } from 'react'
import useIntlTelInput from '@/hooks/useIntlTelInput'

export default function MultiStepForm(props) {
     const [phone, setPhone] = useState('')
     const iti = useIntlTelInput('phone4', 'country4')
     const [count, setCount] = useState(0)
     const [answers, setAnswers] = useState([])
     const [error, setError] = useState('')

     const answerHandler = async ({ data }) => {
          const cpyAnswers = [...answers]

          let find = cpyAnswers.find((item) => item.step === data.step)
          if (find) {
               find.answer = data.answer
          } else {
               cpyAnswers.push(data)
               setAnswers(cpyAnswers)
          }
          setCount(cpyAnswers.length)
     }

     // submit
     async function ContactFormCheckMandatory(event) {
          if (!iti.isValidNumber()) {
               setError('Please enter a valid phone number')
               return event.preventDefault()
          }
          return false
     }

     return (
          <div
               id="free-consultation"
               className="form-container"
          >
               <form
                    id="contactForm"
                    action="https://crm.zoho.com/crm/WebToLeadForm"
                    name="WebToLeads4841144000141107563"
                    method="POST"
                    acceptCharset="UTF-8"
               >
                    <label
                         style={{ display: 'none' }}
                         htmlFor="Last_Name"
                    ></label>

                    <label
                         htmlFor="Phone"
                         style={{ display: 'none' }}
                    ></label>

                    <FirstStep
                         answerHandler={answerHandler}
                         count={count}
                         multistep_form={props.data.multistep_form}
                    />
                    <SecondStep
                         answerHandler={answerHandler}
                         count={count}
                         multistep_form={props.data.multistep_form}
                    />
                    <ThirdStep
                         answerHandler={answerHandler}
                         count={count}
                         multistep_form={props.data.multistep_form}
                    />

                    <FourthStep
                         ContactFormCheckMandatory={ContactFormCheckMandatory}
                         answerHandler={answerHandler}
                         count={count}
                         phone={phone}
                         setPhone={setPhone}
                         error={error}
                         multistep_form={props.data.multistep_form}
                    />

                    <label
                         htmlFor="Email"
                         style={{ display: 'none' }}
                    ></label>
                    <input
                         style={{ display: 'none' }}
                         type="hidden"
                         id={'country4'}
                         name="Country"
                         maxLength="100"
                         value="DefaultCountry"
                         readOnly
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
                         value={props.lead.LEAD_SOURCE}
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
               </form>
          </div>
     )
}
import { IoMdMale, IoMdFemale } from 'react-icons/io'
const FirstStep = ({ multistep_form, count, answerHandler }) => {
     const [gender, setGender] = useState('')
     return (
          <div className={`step first-step ${count === 0 ? 'active' : ''}`}>
               <h1>ready to change your body?</h1>
               <h2>{multistep_form[0].question} 👇</h2>

               <div className="gender-box">
                    <button
                         type="button"
                         onClick={() => setGender('male')}
                         className={`gender-inner ${gender == 'male' ? 'active' : ''}`}
                    >
                         <IoMdMale />
                         <div>Male</div>
                    </button>
                    <button
                         type="button"
                         onClick={() => setGender('female')}
                         className={`gender-inner ${gender == 'female' ? 'active' : ''}`}
                    >
                         <IoMdFemale />
                         <div>Female</div>
                    </button>
               </div>
               <NextButton
                    disabled={gender == '' ? true : false}
                    answerHandler={answerHandler}
                    data={{
                         answer: gender,
                         step: 1,
                    }}
               />
          </div>
     )
}
const SecondStep = ({ multistep_form, count, answerHandler }) => {
     const [solution, setSolution] = useState('')
     return (
          <div className={`step second-step ${count === 1 ? 'active' : ''}`}>
               <h2>{multistep_form[1].question}</h2>

               <select onChange={(e) => setSolution(e.target.value)}>
                    <option
                         value=""
                         selected
                    >
                         Select a solution
                    </option>
                    {multistep_form[1].answers.map((item, i) => (
                         <option
                              key={i}
                              value={item}
                         >
                              {item}
                         </option>
                    ))}
               </select>
               <NextButton
                    disabled={solution == '' ? true : false}
                    answerHandler={answerHandler}
                    data={{
                         answer: solution,
                         step: 2,
                    }}
               />
          </div>
     )
}

const ThirdStep = ({ multistep_form, count, answerHandler }) => {
     const [name, setName] = useState('')
     return (
          <div className={`step third-step ${count === 2 ? 'active' : ''}`}>
               <h2>{multistep_form[2].question}</h2>
               <input
                    type="text"
                    id="Last_Name"
                    name="Last Name"
                    maxLength="80"
                    placeholder={multistep_form[2].question}
                    className="keep-rtl"
                    onChange={(e) => setName(e.target.value)}
               />
               <NextButton
                    disabled={name == '' ? true : false}
                    answerHandler={answerHandler}
                    data={{
                         answer: name,
                         step: 3,
                    }}
               />
          </div>
     )
}

const FourthStep = ({ multistep_form, phone, setPhone, count, error, ContactFormCheckMandatory }) => {
     return (
          <div className={`step fourth-step ${count === 3 ? 'active' : ''}`}>
               <h2>{multistep_form[3].question}</h2>
               <input
                    className=""
                    type="tel"
                    id={'phone4'}
                    name="Phone"
                    autoComplete="tel"
                    maxLength="15"
                    placeholder={multistep_form[3].question}
                    value={phone}
                    onChange={(e) => {
                         e.target.setCustomValidity('')
                         const cleanedValue = e.target.value.replace(/\D/g, '')
                         setPhone(cleanedValue)
                    }}
               />
               {error.length >= 0 && <p className="error">{error}</p>}
               <Button
                    ContactFormCheckMandatory={ContactFormCheckMandatory}
                    multistep_form={multistep_form}
               />
          </div>
     )
}

const Button = ({ multistep_form, ContactFormCheckMandatory }) => {
     return (
          <button
               onClick={(event) => ContactFormCheckMandatory(event)}
               className={`form-button`}
               type="submit"
               value="Submit"
               id="formsubmit"
               title="Submit"
          >
               {multistep_form[4].button}
          </button>
     )
}

const NextButton = ({ answerHandler, data, disabled }) => {
     return (
          <button
               type="button"
               disabled={disabled}
               onClick={() => answerHandler({ data })}
          >
               NEXT
          </button>
     )
}
