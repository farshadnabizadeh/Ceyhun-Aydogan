import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import './videos.css'
import WpLink from '@/ReusableComponents/link'

const Videos = ({ videos, phone, fb }) => {
     return (
          <section className="videos">
               <div className="videos-inner">
                    <h2 className="videos-title">{videos.title}</h2>
                    <Swiper
                         id="videos-swiper"
                         spaceBetween={10}
                         slidesPerView={2}
                         initialSlide={1}
                         centeredSlides={true}
                         slideToClickedSlide={true}
                         pagination={{ el: '.swiper-pagination', type: 'bullets' }}
                         breakpoints={{
                              768: { loop: true, slidesPerView: 3, spaceBetween: 30 },
                         }}
                    >
                         <SwiperSlide className={`swiper-slide `}>
                              <div className="swiper-slide-overlay"></div>
                              <video
                                   controls
                                   poster="/images/poster2.jpg"
                              >
                                   <source
                                        src="/videos/video1.mp4"
                                        type="video/mp4"
                                   />
                              </video>
                         </SwiperSlide>
                         <SwiperSlide className={`swiper-slide `}>
                              <div className="swiper-slide-overlay"></div>
                              <video
                                   controls
                                   poster="/images/poster1.jpg"
                              >
                                   <source
                                        src="/videos/video2.mp4"
                                        type="video/mp4"
                                   />
                              </video>
                         </SwiperSlide>
                         <SwiperSlide className={`swiper-slide `}>
                              <div className="swiper-slide-overlay"></div>
                              <video
                                   controls
                                   poster="/images/poster3.jpg"
                              >
                                   <source
                                        src="/videos/video3.mp4"
                                        type="video/mp4"
                                   />
                              </video>
                         </SwiperSlide>
                         <SwiperSlide className={`swiper-slide `}>
                              <div className="swiper-slide-overlay"></div>
                              <video
                                   controls
                                   poster="/images/poster2.jpg"
                              >
                                   <source
                                        src="/videos/video1.mp4"
                                        type="video/mp4"
                                   />
                              </video>
                         </SwiperSlide>
                         <SwiperSlide className={`swiper-slide `}>
                              <div className="swiper-slide-overlay"></div>
                              <video
                                   controls
                                   poster="/images/poster1.jpg"
                              >
                                   <source
                                        src="/videos/video2.mp4"
                                        type="video/mp4"
                                   />
                              </video>
                         </SwiperSlide>
                         <SwiperSlide className={`swiper-slide `}>
                              <div className="swiper-slide-overlay"></div>
                              <video
                                   controls
                                   poster="/images/poster3.jpg"
                              >
                                   <source
                                        src="/videos/video3.mp4"
                                        type="video/mp4"
                                   />
                              </video>
                         </SwiperSlide>

                         <div className="swiper-pagination"></div>
                    </Swiper>
                    <WpLink
                         fb={fb}
                         phone={phone}
                         message={videos.text}
                         title={videos.button}
                    />
               </div>
          </section>
     )
}

export default Videos
