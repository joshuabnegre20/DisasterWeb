import { usePage } from '@inertiajs/react';
import Tab from '../Tabs/StaffTab'
import { StringDecoder } from 'string_decoder';

export default function StaffHome(){
 const {role, news, deliveries,totalInventory, totalOfMedicalSupplies,totalOfTools, totalOfShelter, totalOfClothing, totalOfFood, totalOfOther} = usePage().props as unknown as {
       role: string;
       news: {id:number;address:string;landmark:string;image:string;created_at:string;description:string;posted_by:string;department:string}[]
       deliveries: {address_to_pick:string;id:number;type:string; description:string; quantity:number; from:string; contact_info:string; to_department:string; for:string; landmark:string; status:'ready_for_pickup' | 'in_transit' | 'delivered'; created_at:string}[]
       totalInventory: number;
        totalOfMedicalSupplies: number;
        totalOfTools: number;
        totalOfShelter: number;
        totalOfClothing: number;
        totalOfFood: number;
        totalOfOther: number;

    }
    console.log(usePage().props);
 
    return(
        <div>
            <Tab totalOfMedicalSupplies ={totalOfMedicalSupplies}
            totalOfClothing={totalOfClothing} totalOfFood= {totalOfFood} totalOfOther={totalOfOther}
             totalOfTools={totalOfTools} totalOfShelter={totalOfShelter}
            role={role} news = {news} deliveries ={deliveries} totalInventory ={totalInventory}/>
        </div>
    )
} 