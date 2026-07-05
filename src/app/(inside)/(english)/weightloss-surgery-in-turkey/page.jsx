import HomeClientv1 from '@/ClientProvider/HomeClientv1'
import data from '@/data/english/en-weightloss.json'
import phone from '@/data/phone.json'
import lead from '@/data/lead/en-lead.json'

export const metadata = {
     title: 'Weightloss Surgery by Op. Dr. Ceyhun Aydoğan',
     description:
          'Experience life-changing weightloss surgery by Ceyhun Aydoğan. Specializing in this advanced weight loss procedure, our skilled surgeon offers personalized care for a healthier, happier you. Take control of your life today',
     keywords: 'Weightloss Surgery in Turkey',
     icons: [{ rel: 'icon', url: '/favicon.ico' }],
}

export default function Page() {
     return (
          <HomeClientv1
               lang="en"
               header={data.header}
               phone={phone.en}
               wp={data.wp}
               hero={data.hero}
               about={data.about}
               form={data.form}
               lead={lead}
               packages={data.packages}
               price={data.price}
               beforeAfter={data.beforeAfter}
               reviews={data.reviews}
               why={data.why}
               videos={data.videos}
               advantage={data.advantage}
               hospital={data.hospital}
               faq={data.faq}
               lastForm={data.lastForm.form}
               facebook={data.facebook}
               footer={data.footer}
          />
     )
}
