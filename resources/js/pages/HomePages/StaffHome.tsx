import { usePage } from '@inertiajs/react';
import Tab from '../Tabs/StaffTab'

export default function StaffHome(){
 const {role} = usePage().props as unknown as {
       role: string
    }
    

    return(
        <div>
            <Tab role={role} />
        </div>
    )
}