import HomeClientv1 from '@/ClientProvider/HomeClientv1'
import data from '@/data/german/de-weightloss.json'
import phone from '@/data/phone.json'
import lead from '@/data/lead/de-lead.json'

export default function Page() {
     return (
          <HomeClientv1
               lang="de"
               header={data.header}
               phone={phone.de}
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
