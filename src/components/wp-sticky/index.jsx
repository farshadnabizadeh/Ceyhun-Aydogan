'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import img from '../../../public/images/wp-white.webp'
import useScrollVisibility from '@/hooks/useScrollVisibility'
import useWindowDimensions from '@/hooks/useWindowDimensions'

export default function WpSticky(props) {
     const { title, phone, message } = props
     const { isVisible, isEnd } = useScrollVisibility(200)
     const { height, width } = useWindowDimensions();
     console.log('const { height, width } = useWindowDimensions();', width)
     return (
          <>
               <Link
                    href={`https://api.whatsapp.com/send?phone=${phone}&text=${message}`}
                    id={(width <= 400) ? (isVisible ? "whatsapp-fab-mobile" : "whatsapp-fab") : "whatsapp-fab"}
                    target="_blank"
                    className="wp-link"
               >
                    <Image
                         src={img}
                         alt="wp link"
                         width={width <= 400 ? 42 : 32}
                         height={width <= 400 ? 42 : 32}
                         className={`${width <= 400 ?'imageTransform':''}`}
                    />
                    <span className={`${!isVisible || isEnd ? 'notVisible' : 'visible'} ${(width <= 400) ? 'mx-5' : ''}`}>{title}</span>
               </Link>
          </>
     )
}
