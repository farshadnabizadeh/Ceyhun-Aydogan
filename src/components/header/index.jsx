import './header.css'
import Image from 'next/image'
import Link from 'next/link'
import Marquee from 'react-fast-marquee'


export default function Header(props) {
   const { header } = props
   return (
      <header className="header">
         <span className="motto"><Marquee>{header.title}</Marquee></span>
         <div className="header-inner">
            <Image
               src={'/images/logo.svg'}
               width={260}
               height={80}
               alt={'dr. ceyhun aydogan bariatric surgery'}
            />
            <nav className="navbar">
               <ul>
                  {Object.entries(header.links).map((el, index) => {
                     return (
                        <li key={index}>
                           <Link href={`#${el[0]}`}>{el[1]}</Link>
                        </li>
                     )
                  })}
               </ul>
            </nav>
         </div>
      </header>
   )
}
