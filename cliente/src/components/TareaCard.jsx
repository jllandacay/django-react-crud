import {useNavigate} from 'react-router-dom';

export function TareaCard({tarea}) {
   
   const navigate = useNavigate(); 
   

   return (
       <div 
        className="bg-zinc-800 p-3 rounded-md hover:bg-gray-700 
        hover: cursor-pointer"
         onClick={() => {
            navigate(`/tareas/${tarea.id}`)
                }} 
       >
           <h1 className="font-bold uppercase">{tarea.nombre}</h1>
           <p className="text-slate-400">{tarea.detalle}</p>
           <hr/>
       </div>
   );
}