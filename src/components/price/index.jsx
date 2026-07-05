'use client'

import useWindow from '@/hooks/useWindow'
import Image from 'next/image'
import { useState } from 'react'
import './price.css'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper/modules'
import { motion } from 'framer-motion'
import WpLink from '@/ReusableComponents/link'
import PCard from './PCard'

export default function Price(props) {
     const { price, phone, message, lang, fb } = props
     const windowWidth = useWindow()
     const [activeCard, setActiveCard] = useState(1)

     function changeActiveCard(index) {
          setActiveCard(index)
     }
     return (
          <section className="price">
               <h2>{price.title}</h2>
               <div className="price-inner">
                    {price.allPrice.map((item, index) => {
                         return (
                              <PCard
                                   fb={fb}
                                   key={index}
                                   windowWidth={windowWidth}
                                   changeActiveCard={changeActiveCard}
                                   activeCard={activeCard}
                                   index={index}
                                   phone={phone}
                                   lang={lang}
                                   {...item}
                              />
                         )
                    })}
               </div>
          </section>
     )
}
