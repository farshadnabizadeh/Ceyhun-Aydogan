import Image from 'next/image'
import MultiStepForm from './form'
import './index.css'

export default function MultiStepFormWrapper({ data, lead }) {
   return (
      <main className="multistep-form-wrapper">
         <div className="multistep-form-inner">
            <Image
               className="step-form-logo"
               src={'/images/logo.svg'}
               width={200}
               height={100}
               alt="Ceyhun aydogan bariatric surgery in turkey"
               style={{ height: 'auto' }}
            />
            <div
               style={{ height: '540px', width: '694px', background: '#333' }}
            ></div>
            <MultiStepForm
               data={data}
               lead={lead}
            />
         </div>
      </main>
   )
}
