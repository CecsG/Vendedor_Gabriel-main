import Sidebar from "./Sidebar"

interface IArea{
    titulo: string,
    children?: React.ReactNode
}
export default function Areautil({titulo, children}: IArea){
    return( <div className="w-screen h-screen bg-personalizado flex">
            <Sidebar/>
            <div className="w-full h-full bg-whte px-[4vw] py-[8vh] flex flex-col gap-4">
              <h1 className="text-2xt font-semibold">Titulo da Página</h1>
            </div>
        </div>
        )
}