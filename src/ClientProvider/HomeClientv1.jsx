'use client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import dynamic from 'next/dynamic'

import Header from '@/components/header'
import Hero from '@/components/hero'

const WpSticky = dynamic(() => import('@/components/wp-sticky'), { ssr: false })
const Facebook = dynamic(() => import('@/components/facebook'), { ssr: false })
const Logos = dynamic(() => import('@/components/logos'), { ssr: false })
const Videos = dynamic(() => import('@/components/videos'), { ssr: false })
const About = dynamic(() => import('@/components/about'), { ssr: false })
const BeforeAfter = dynamic(() => import('@/components/before-after'), { ssr: false })
const Reviews = dynamic(() => import('@/components/testimonials'), { ssr: false })
const Why = dynamic(() => import('@/components/why'), { ssr: false })
const Hospital = dynamic(() => import('@/components/hospital'), { ssr: false })
const Faq = dynamic(() => import('@/components/faq'), { ssr: false })
const Footer = dynamic(() => import('@/components/footer'), { ssr: false })

export default function HomeClientv1(props) {
     const router = useRouter()

     useEffect(() => {
          if (props.lang === 'ar') {
               document.documentElement.setAttribute('dir', 'rtl')
          }
          document.documentElement.lang = props.lang
          const { hash, pathname } = window.location
          if (hash) {
               setTimeout(() => {
                    router.push(pathname + hash)
               }, 1000)
          }
     }, [])

     return (
          <>
               <Header
                    header={props.header}
                    fb={props.fb}
               />
               <main>
                    <Hero
                         hero={props.hero}
                         message={props.wp.text}
                         phone={props.phone}
                         fb={props.fb}
                         form={props.form}
                         lead={props.lead}
                    />
                    <Logos />
                    <Why
                         why={props.why}
                         lead={props.lead}
                         form={props.form}
                         fb={props.fb}
                         message={props.wp.text}
                         phone={props.phone}
                    />
                    <BeforeAfter
                         phone={props.phone}
                         message={props.wp.text}
                         beforeAfter={props.beforeAfter}
                         fb={props.fb}
                    />
                    <About
                         about={props.about}
                         lead={props.lead}
                         form={props.form}
                         fb={props.fb}
                         phone={props.phone}
                         message={props.wp.text}
                    />

                    {/* <Price
                         price={props.price}
                         phone={props.phone}
                         message={props.wp.text}
                         lang={props.lang}
                         fb={props.fb}
                    /> */}
                    <Reviews
                         reviews={props.reviews}
                         phone={props.phone}
                         message={props.wp.text}
                         lang={props.lang}
                         fb={props.fb}
                    />
                    <Videos
                         videos={props.videos}
                         phone={props.phone}
                         fb={props.fb}
                    />
                    <Facebook
                         facebook={props.facebook}
                         fb={props.fb}
                    />
                    <Hospital
                         hospital={props.hospital}
                         fb={props.fb}
                    />
                    <Faq
                         faq={props.faq}
                         fb={props.fb}
                    />
               </main>
               <WpSticky
                    phone={props.phone}
                    message={props.wp.text}
                    title={props.wp.title}
                    fb={props.fb}
               />
               {/* <LastForm
                    form={props.lastForm}
                    lead={props.lead}
                    fb={props.fb}
               /> */}
               <Footer
                    footer={props.footer}
                    lang={props.lang}
                    fb={props.fb}
               />
          </>
     )
}
