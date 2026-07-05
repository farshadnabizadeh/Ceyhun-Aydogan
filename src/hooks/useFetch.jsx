import { useEffect } from 'react'

const useFetch = ({ lang, queries, website }) => {
   useEffect(() => {
      const fetchData = async () => {
         try {
            const response = await fetch(
               `https://hotelistan-services.freeddns.org/api/tracker?drname=ceyhunaydogan&website=${website}&lang=${lang}&${queries}`,
               {
                  credentials: 'include',
               }
            )
            const data = await response.json()
         } catch (error) {
            console.error(error)
         }
      }

      fetchData()
   }, [])

   return
}
export default useFetch
