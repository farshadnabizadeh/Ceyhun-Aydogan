import './before-after.css'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Pagination } from 'swiper/modules'

import Image from 'next/image'
import WpLink from '@/ReusableComponents/link'

export default function BeforeAfter(props) {
     const { lang, phone, beforeAfter, message } = props
     return (
          <section
               id="beforeAfter"
               className={'beforeAfter'}
          >
               <h2>{beforeAfter.title}</h2>

               <div className={'baCardsContainer'}>
                    <Swiper
                         slidesPerView={4}
                         spaceBetween={30}
                         pagination={{
                              clickable: true,
                         }}
                         modules={[Autoplay, Pagination]}
                         autoplay={{
                              delay: 2500,
                              disableOnInteraction: false,
                         }}
                         breakpoints={{
                              300: {
                                   slidesPerView: 1,
                              },
                              600: {
                                   slidesPerView: 2,
                              },
                              991: {
                                   slidesPerView: 3,
                              },
                              1280: {
                                   slidesPerView: 4,
                              },
                         }}
                         className={`mySwiper1 swiperContainer`}
                    >
                         <SwiperSlide className="imageContainer">
                              <Image
                                   src={'/images/ba1.webp'}
                                   alt="before after dr.Ceyhun Aydoğan"
                                   width={332}
                                   height={332}
                              />
                         </SwiperSlide>
                         <SwiperSlide className={'imageContainer'}>
                              <Image
                                   src={'/images/ba3.webp'}
                                   alt="before after dr.Ceyhun Aydoğan"
                                   width={332}
                                   height={332}
                              />
                         </SwiperSlide>
                         <SwiperSlide className={'imageContainer'}>
                              <Image
                                   src={'/images/ba7.webp'}
                                   alt="before after dr.Ceyhun Aydoğan"
                                   width={332}
                                   height={332}
                              />
                         </SwiperSlide>
                         <SwiperSlide className={'imageContainer'}>
                              <Image
                                   src={'/images/ba8.webp'}
                                   alt="before after dr.Ceyhun Aydoğan"
                                   width={332}
                                   height={332}
                              />
                         </SwiperSlide>
                         <SwiperSlide className={'imageContainer'}>
                              <Image
                                   src={'/images/ba9.webp'}
                                   alt="before after dr.Ceyhun Aydoğan"
                                   width={332}
                                   height={332}
                              />
                         </SwiperSlide>
                         <SwiperSlide className={'imageContainer'}>
                              <Image
                                   src={'/images/ba10.webp'}
                                   alt="before after dr.Ceyhun Aydoğan"
                                   width={332}
                                   height={332}
                              />
                         </SwiperSlide>
                         <SwiperSlide className={'imageContainer'}>
                              <Image
                                   src={'/images/ba1.webp'}
                                   alt="before after dr.Ceyhun Aydoğan"
                                   width={332}
                                   height={332}
                              />
                         </SwiperSlide>
                    </Swiper>
               </div>
               <WpLink
                    title={beforeAfter.button}
                    phone={phone}
                    message={message}
               />
          </section>
     )
}
