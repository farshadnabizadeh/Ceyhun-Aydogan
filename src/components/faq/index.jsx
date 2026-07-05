'use client'

import { useState } from 'react'
import './faq.css'
import Image from 'next/image'
export default function Faq(props) {
   const [activeCard, setActiveCard] = useState(0)
   const { faq } = props
   return (
      <section
         className="faq"
         id="faq"
      >
         <div className="faq-inner">
            <div className="faq-question">
               <h2>{faq.title}</h2>

               <ul className="faq-list">
                  {faq.allQuestions.map((item, index) => {
                     return (
                        <CFaq
                           setActiveCard={setActiveCard}
                           activeCard={activeCard}
                           item={item}
                           index={index}
                           key={index}
                        />
                     )
                  })}
               </ul>
            </div>
            <div className="faq-image">
               <Image
                  src={'/images/faq-image-responsive.png'}
                  width={355}
                  height={361}
                  alt="faq"
               />
               <Image
                  src={'/images/faq-image.png'}
                  width={601}
                  height={838}
                  alt="faq"
               />
            </div>
         </div>
      </section>
   )
}

function CFaq({ item, index, activeCard, setActiveCard }) {
   return (
      <li
         onClick={() => setActiveCard(index)}
         className={`item-wrapper ${activeCard == index ? 'active' : ''}`}
      >
         <button>
            <span>{item.question}</span>
            <Image
               src={'/images/faq-arrow.svg'}
               width={16}
               height={8}
               alt="faq ceyhun aydogan bariatric"
            />
         </button>
         <p>{item.answer}</p>
      </li>
   )
}
