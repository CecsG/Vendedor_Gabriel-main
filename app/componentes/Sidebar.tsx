"use client"

import { useRouter } from 'next/navigation'

import {
    Gauge,
    UserPen,
    ClipboardPlus,
    LogOut
} from 'lucide-react' //Icones

import Image from  'next/image' // é quem sobe as imagens

const estilosdoincone = {
    size: 24,
    color: "#fdf3f3",
    strokeWidth: 2.5
}

const linkImagem = "https://upload.wikimedia.org/wikipedia/commons/7/78/Toyota_Logo.svg" //um para cada um

export default function Sidebar(){
     const router = useRouter ()

     return(
          <div className="w-[15vw] h-screen bg-secundary flex flex-col items-center justify-around">
               <div className="flex flex-col gap-2">
                    <Image
                    src={linkImagem}
                    alt="logo"
                    width={100}
                    height={100}
                    />
                    <p>ToyoTech</p>
               </div>
               <div className="flex flex-col gap-2">
                    <span 
                    onClick={()=>{router.push('/dashboard')}}

                    className="flex gap-2 px-2 hover:bg-gray-300 rounded-xl p-2 w-full cursor-pointer justify-start">
                         <Gauge 
                         size={estilosdoincone.size} 
                         color={estilosdoincone.color}
                         strokeWidth={estilosdoincone.strokeWidth}/>
                         <p>Dashboard</p>
                    </span>

                    <span 
                    onClick={()=>{router.push('/clientes')}}
                    className="flex gap-2 px-2 hover:bg-gray-300 rounded-xl p-2 w-full cursor-pointer justify-start">
                         <UserPen 
                         size={estilosdoincone.size} 
                         color={estilosdoincone.color}
                         strokeWidth={estilosdoincone.strokeWidth}/>
                         <p>Clientes</p>
                    </span>

                    <span 
                    onClick={()=>{router.push('/pedidos')}}
                    className="flex gap-2 px-2 hover:bg-gray-300 rounded-xl p-2 w-full cursor-pointer justify-start">
                         <ClipboardPlus 
                         size={estilosdoincone.size} 
                         color={estilosdoincone.color}
                         strokeWidth={estilosdoincone.strokeWidth}/>
                         <p>Pedidos</p>
                    </span>
                    
               </div>

               <div>
                    <span 
                    onClick={()=>{router.push('/login')}} //vai para outra tela
                    className="flex gap-2 px-2 hover:bg-gray-300 rounded-xl p-2 w-full cursor-pointer justify-start">
                         <LogOut 
                         size={estilosdoincone.size} 
                         color={estilosdoincone.color}
                         strokeWidth={estilosdoincone.strokeWidth}/>
                         <p>Logout</p>
                    </span>
               </div>
          </div>
     )
}