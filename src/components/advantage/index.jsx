import Image from 'next/image'
import './advantage.css'
import Link from 'next/link'

export default function Advantage(props) {
   const { advantage } = props
   return (
      <section
         id="advantage"
         className="advantage"
      >
         <div className="advantage-inner">
            <h2 dangerouslySetInnerHTML={{ __html: advantage.title }} />

            <div className="content-container">
               <ul>
                  {advantage.allDetails.map((item, index) => {
                     return (
                        <li
                           key={index}
                           dangerouslySetInnerHTML={{ __html: item }}
                        />
                     )
                  })}
                  {/* <Link
                     target="_blank"
                     className={`wp-link`}
                     href={`${link}`}
                  >
                     {advantage.wpButton}
                  </Link> */}
               </ul>
               <div className="right-content">
                  <div className="left">
                     <h3>
                        <Image
                           src={'/images/v2-logo.webp'}
                           width={183}
                           height={80}
                           alt="ceyhun aydogan"
                        />
                     </h3>
                     <p
                        dangerouslySetInnerHTML={{
                           __html: advantage.leftRow.text,
                        }}
                     />
                  </div>
                  <div className={'right'}>
                     <h3>{advantage.rightRow.title}</h3>
                     <p
                        dangerouslySetInnerHTML={{
                           __html: advantage.rightRow.text,
                        }}
                     />
                  </div>
                  <div className={'bar'}>
                     <div>
                        <Image
                           src={'/images/v2-tick-2.svg'}
                           width={27}
                           height={20}
                           alt="ceyhun tick"
                        />
                     </div>
                     <div>x</div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}
