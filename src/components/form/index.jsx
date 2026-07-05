import './last-form.css'
import Form from '@/ReusableComponents/form'

export default function LastForm(props) {
     const { lead, form, fb } = props

     return (
          <section
               className="last-form"
               id="last-form"
          >
               <div className="last-form-inner">
                    <Form
                         class="last-form"
                         form={form}
                         lead={lead}
                         phone="phone3"
                         country="country3"
                         fb={fb}
                    />
               </div>
          </section>
     )
}
