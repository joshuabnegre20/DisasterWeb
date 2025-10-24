import { usePage } from '@inertiajs/react'
import DonorTab from '../Tabs/DonorTab'

export default function DonorHome(){
    const {name, email} = usePage().props as unknown as {
        name: string;
        email: string
    }
return(
    <div>
        <DonorTab name = {name} email = {email} />
    </div>
)
}