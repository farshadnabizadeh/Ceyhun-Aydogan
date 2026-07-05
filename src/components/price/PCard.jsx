import WpLink from '@/ReusableComponents/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function PCard(props) {
     const [activeInfo, setActiveInfo] = useState(false)

     function moreInfoHandler(e) {
          e.preventDefault()
          setActiveInfo(!activeInfo)
     }

     return (
          <div
               onMouseEnter={() => props.changeActiveCard(props.index)}
               className={`card ${props.activeCard == props.index ? 'active' : ''}`}
          >
               <div className="title_group">
                    <h3 dangerouslySetInnerHTML={{ __html: props.title }} />
                    <p dangerouslySetInnerHTML={{ __html: props.subtitle }} />
               </div>
               <ul className="list">
                    {props.list.map((item, index) => {
                         return (
                              <li
                                   key={index}
                                   dangerouslySetInnerHTML={{ __html: item }}
                              />
                         )
                    })}
               </ul>
               <div className="price-container">
                    {props.prices.map((item, index) => {
                         return (
                              <p
                                   key={index}
                                   dangerouslySetInnerHTML={{ __html: item }}
                              />
                         )
                    })}
               </div>
               <WpLink
                    fb={props.fb}
                    phone={props.phone}
                    message={props.wp}
                    title={props.button}
               />
               <div className="more-info">
                    <button onClick={(e) => moreInfoHandler(e)}>
                         More Info
                         <Image
                              className={activeInfo ? 'active' : ''}
                              src={'/images/arrow-price.svg'}
                              width={14}
                              height={12}
                              alt="more info arrow"
                              style={{ height: 'auto' }}
                         />
                    </button>
                    <div className={`moreInfoContainer ${activeInfo ? 'active' : ''}`}>
                         {props.moreInfo.map((item, index) => {
                              return (
                                   <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{
                                             opacity: activeInfo ? 1 : 0,
                                        }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        key={index}
                                        dangerouslySetInnerHTML={{ __html: item }}
                                   ></motion.p>
                              )
                         })}
                    </div>
               </div>
          </div>
     )
}
