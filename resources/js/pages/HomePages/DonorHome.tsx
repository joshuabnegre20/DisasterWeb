import { usePage } from '@inertiajs/react'
import DonorTab from '../Tabs/DonorTab'

export default function DonorHome(){
    const { name,id, email, news, donation, address, contact_no,totalFunds,fundsDonation} = usePage().props as unknown as {
        name: string;
        email: string;
        news : {
    id:number;address:string;landmark:string;image:string;created_at:string;description:string;posted_by:string;department:string
}[];
        fundsDonation: {id:number;to:string;for:string;payment_method:string;amount:number;from:string;created_at:string;description:string}[]
        totalFunds: number;
        id:number;
        address: string;
        contact_no:string;
        donation: {id:number; type:string; description:string; quantity:number; to_department:string; landmark:string; status:string; created_at:string; contact_info:string; }[]
    }

return(
    <div>
        <DonorTab fundsDonation={fundsDonation}  totalFunds={totalFunds} id={id} address= {address} contact_no={contact_no} name = {name} email = {email} news = {news} donation = {donation} />
    </div>
)
}
