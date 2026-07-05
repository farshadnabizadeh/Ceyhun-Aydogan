'use client'
import Link from 'next/link'
import './link.css'

export default function WpLink(props) {
     const { phone, message, title } = props

     return (
          <>
               <Link
                    href={`https://api.whatsapp.com/send?phone=${phone}&text=${message}`}
                    target="_blank"
                    className="wp-link custom-link"
               >
                    {title}
               </Link>
          </>
     )
}
