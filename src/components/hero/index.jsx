import Form from '@/ReusableComponents/form'
import './hero.css'
import WpLink from '@/ReusableComponents/link'

export default function Hero(props) {
     const { hero, message, phone, fb, form, lead } = props

     return (
          <>
               <section className="hero">
                    <div className="hero-inner">
                         <article className="hero-content">
                              <h1>{hero.title}</h1>
                              <p
                                   className="hero-subtitle"
                                   dangerouslySetInnerHTML={{ __html: hero.subtitle }}
                              />
                              <WpLink
                                   fb={fb}
                                   phone={phone}
                                   message={message}
                                   title={hero.button}
                              />
                         </article>
                         <div className="hero-form">
                              <Form
                                   class="hero-form-inner"
                                   form={form}
                                   lead={lead}
                                   phone="phone4"
                                   country="country4"
                                   fb={fb}
                                   message={message}
                                   phoneNumber={phone}
                              />
                         </div>
                    </div>
               </section>
          </>
     )
}
