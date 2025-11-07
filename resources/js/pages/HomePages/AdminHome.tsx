import { usePage } from '@inertiajs/react'
import AdminDashboard from '../Tabs/AdminTab'

export default function AdminHome(){
    const {name, donors, staffs, totalStaffs,totalUsers,totalFunds,totalBoxes,goodsDonators, fundsDonators, activeDonators} = usePage().props as unknown as {
        name: string;
        donors : {id:number; name:string; email:string; status: string; role:string; created_at:string;funds_donated:number;totalBoxesDonated:number}[];
        staffs : {  id: number;
  name: string;
  email: string;
  status: string;
  role: string;
  
  created_at: string; department:string}[];
  activeDonators: number;
  fundsDonators : {id:number;donarorsID:number;to:string;for:string;payment_method:string;amount:number;from:string;description:string;created_at:string;}[]
  
   goodsDonators: {address_to_pick:string;id:number;type:string; description:string; quantity:number; from:string; contact_info:string; to_department:string; for:string; landmark:string; status:'ready_for_pickup' | 'in_transit' | 'delivered'; created_at:string}[]
  totalStaffs:number;
  totalUsers:number;
  totalFunds:number;
  totalBoxes:number;
    }   
    return(
        <div>
            <AdminDashboard activeDonators ={activeDonators} fundsDonators = {fundsDonators} goodsDonators= {goodsDonators} totalFunds={totalFunds} totalBoxes={totalBoxes} totalStaffs={totalStaffs} totalUsers={totalUsers} name={name} donors = {donors} staffs = {staffs} />
        </div>
    )
}