import './testimonials.css'

// swiper
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import Link from 'next/link'
import Image from 'next/image'
import TestimonialCard from './CTestimonials'

export default function Reviews(props) {
     const { reviews } = props
     return (
          <section
               id="testimonials"
               className="testimonials"
          >
               <div className="testimonials-inner">
                    <div className="testimonials-top">
                         <h2>{reviews.title}</h2>
                         <Swiper
                              slidesPerView={3}
                              spaceBetween={30}
                              pagination={{
                                   clickable: true,
                              }}
                              modules={[Autoplay, Pagination]}
                              autoplay={{
                                   delay: 2500,
                                   disableOnInteraction: false,
                              }}
                              navigation={true}
                              className={` testmonialsSwiper`}
                              breakpoints={{
                                   300: {
                                        slidesPerView: 1,
                                   },
                                   660: {
                                        slidesPerView: 2,
                                   },
                                   991: {
                                        slidesPerView: 3,
                                   },
                              }}
                         >
                              {reviews.allReviews.map((review, index) => {
                                   return (
                                        <SwiperSlide
                                             key={index}
                                             className="reviewCard"
                                        >
                                             <TestimonialCard
                                                  title={review.title}
                                                  review={review.review}
                                                  country={review.country}
                                                  name={review.name}
                                             />
                                        </SwiperSlide>
                                   )
                              })}
                         </Swiper>
                    </div>
                    <div className="testimonials-bottom">
                         <Link
                              href="https://www.trustpilot.com/review/ceyhunaydogan.com"
                              className="trustpilot-link"
                              target="_blank"
                              dangerouslySetInnerHTML={{ __html: reviews.button }}
                         />
                         <div className="testimonials-logos">
                              <Link
                                   target="_blank"
                                   href="https://www.trustpilot.com/review/ceyhunaydogan.com"
                              >
                                   <Image
                                        src={'/images/testimonial-1.svg'}
                                        alt="ceyhun aydogan reviews"
                                        width={167}
                                        height={78.44}
                                        style={{ objectFit: 'contain' }}
                                   />
                              </Link>
                              <Image
                                   src={'/images/testimonial-2.svg'}
                                   alt="ceyhun aydogan reviews"
                                   style={{ objectFit: 'contain' }}
                                   width={217}
                                   height={35}
                              />
                              <Image
                                   src={'/images/testimonial-3.svg'}
                                   alt="ceyhun aydogan reviews"
                                   style={{ objectFit: 'contain' }}
                                   width={158}
                                   height={66}
                              />
                         </div>
                    </div>
               </div>
          </section>
     )
}
