import Sidebar from "@/app/componentes/Sidebar"

export default function DaschBoard(){
  return(
    <div className="w-screen h-screen bg-personalizado flex">
        <Sidebar/>
        <div className="w-full h-full bg-whte px-[4vw] py-[8vh] flex flex-col gap-4">
          <h1 className="text-2xt font-semibold">Titulo da Página</h1>
        </div>
    </div>
  )
}