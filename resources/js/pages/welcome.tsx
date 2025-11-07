import { usePage } from '@inertiajs/react'
import Tab from './Tabs/WelcomeTab'
export default function welcome(){
    const {news} = usePage().props as unknown as{
        news: {id:number;address:string;landmark:string;image:string;created_at:string;description:string;posted_by:string;department:string}[]
    }
    return(
        <div>
            <Tab news = {news} />
        </div>
    )
}