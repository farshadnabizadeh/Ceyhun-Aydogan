import Image from 'next/image'
import './package.css'
import WpLink from '@/ReusableComponents/link'

export default function Package(props) {
   const { packages, message, phone } = props
   return (
      <section className="package">
         <div className="package-inner">
            <div className="package-left">
               <h2>{packages.title}</h2>
               <ul>
                  {packages.allPackages.map((item, index) => {
                     return (
                        <PackageItem
                           key={index}
                           item={item}
                           index={index}
                        />
                     )
                  })}
               </ul>
            </div>
            <div className="package-right">
               <Image
                  src={'/images/package-mobile.png'}
                  width={375}
                  quality={100}
                  height={320}
                  alt="Dr.CEYHUN AYDOGAN (BARIATRIC SURGERY, WEIGHTLOSS SURGERY, OBESITY SURGERY)"
               />
               <Image
                  src={'/images/package-desktop.png'}
                  width={375}
                  quality={100}
                  height={320}
                  className="package-desktop-image"
                  alt="Dr.CEYHUN AYDOGAN (BARIATRIC SURGERY, WEIGHTLOSS SURGERY, OBESITY SURGERY)"
               />
               <div className="package-wp">
                  <article>
                     <h3
                        dangerouslySetInnerHTML={{
                           __html: packages.packageWp.title,
                        }}
                     />
                     <p>{packages.packageWp.subtitle}</p>
                  </article>
                  <WpLink
                     phone={phone}
                     message={message}
                     title={packages.packageWp.button}
                  />
               </div>
            </div>
         </div>
      </section>
   )
}

function PackageItem(props) {
   const { item, index } = props
   return (
      <li>
         <Image
            src={`/images/package-${index + 1}.svg`}
            width={40}
            height={50}
            alt={item.title}
            a
         />
         <article>
            <h3>{item.title}</h3>
            <p dangerouslySetInnerHTML={{ __html: item.description }} />
         </article>
      </li>
   )
}
