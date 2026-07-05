import React from 'react'
import Image from 'next/image'

export default function TestimonialCard({ review, country, name, title }) {
   return (
      <div className={'card-content'}>
         <div className={'reviews-title'}>
            <Image
               src={`/images/${country}.png`}
               alt={country}
               width={48}
               height={48}
            />
            <span>
               {name}
               <Image
                  src={'/images/trust-pilot.svg'}
                  width={126}
                  height={24}
                  style={{ height: 'auto', objectFit: 'contain' }}
                  alt="star"
               />
            </span>
            <Image
               src={'/images/trust-pilot.svg'}
               width={126}
               height={24}
               className="trust-pilot"
               style={{ height: 'auto', objectFit: 'contain' }}
               alt="star"
            />
         </div>
         <article className={'reviews-text'}>
            <p>{review}</p>
         </article>
      </div>
   )
}
