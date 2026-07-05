import lead from "@/data/lead/en-lead.json"
import data from "@/data/english/en-step.json"
import MultiStepFormWrapper from "@/multistep-form"

export default function Page() {
   return (
        <MultiStepFormWrapper data={data} lead={lead} />
   )
}
