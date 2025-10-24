import { usePage } from '@inertiajs/react'
import AdminDashboard from '../Tabs/AdminTab'

export default function AdminHome(){
    const {name, donors, staffs} = usePage().props as unknown as {
        name: string;
        donors : {id:number; name:string; email:string; status: string; role:string; created_at:string}[];
        staffs : {  id: number;
  name: string;
  email: string;
  status: string;
  role: string;
  created_at: string;}[];
    }   
    return(
        <div>
            <AdminDashboard name={name} donors = {donors} staffs = {staffs} />
        </div>
    )
}