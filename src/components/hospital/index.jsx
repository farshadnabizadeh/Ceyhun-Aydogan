import Image from "next/image";
import "./hospital.css";
export default function Hospital({hospital}) {
  return (
    <section className="hospital">
        <div className="hospital-inner">
            <h2 className="hospital-title">{hospital.title}</h2>
            <div className="hospital-images">
            <div className="hospital-image">
                <Image src={"/images/1@2x.jpg"} alt="ceyhun aydogan bariatric surgery" width={630} height={504}/>
            </div>
            <div className="hospital-image">
                <Image src={"/images/2@2x.jpg"} alt="ceyhun aydogan bariatric surgery" width={630} height={504}/>
            </div>
            <div className="hospital-image">
                <Image src={"/images/3@2x.jpg"} alt="ceyhun aydogan bariatric surgery" width={630} height={504}/>
            </div>
            <div className="hospital-image">
                <Image src={"/images/4@2x.jpg"} alt="ceyhun aydogan bariatric surgery" width={630} height={504}/>
            </div>
            </div>
        </div>
    </section>
  )
}
