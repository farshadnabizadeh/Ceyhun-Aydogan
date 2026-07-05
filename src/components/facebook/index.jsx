import Image from 'next/image'
import './facebook.css'
import Link from 'next/link'

export default function Facebook(props) {
     return (
          <section className="facebook">
               <div className="facebook-inner">
                    <h2>{props.facebook.title}</h2>
                    <p>{props.facebook.description}</p>
                    <figure>
                         <Image
                              src={'/images/facebook-1.png'}
                              width={512}
                              height={550}
                              alt="facebook invitation for ceyhun aydogan group"
                              unoptimized
                         />
                         <Image
                              src={'/images/facebook-2.png'}
                              width={601}
                              height={550}
                              unoptimized
                              alt="facebook invitation for ceyhun aydogan group"
                         />
                         <Image
                              src={'/images/facebook-3.png'}
                              width={412}
                              height={486}
                              unoptimized
                              alt="facebook invitation for ceyhun aydogan group"
                         />
                    </figure>
                    <Link
                         target="_blank"
                         href={'https://www.facebook.com/groups/opdr.ceyhunaydogan.bariatricsupportgroup.en'}
                    >
                         {props.facebook.button}
                    </Link>
               </div>
          </section>
     )
}
