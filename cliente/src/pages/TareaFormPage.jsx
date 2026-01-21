import {useEffect} from 'react';
import { useForm } from 'react-hook-form';
import { createTarea, deleteTarea,actulizaTarea,getTarea } from '../api/tareas.api';
import { useNavigate, useParams } from 'react-router-dom';
import {toast} from 'react-hot-toast';

export function TareaFormPage() {
   const { register, handleSubmit, formState: { errors },setValue } = useForm()
   const navigate = useNavigate();
   const params = useParams();
   //console.log(params);

   const onSubmit = handleSubmit(async data => {
      if (params.id) {
         actulizaTarea(params.id,data);
         toast.success('Tarea actualizada' ,{
            position:'bottom-right',
            style: {
               background:'#101010',
               color:'#fff'
            }
         })             
      } else {
         await createTarea(data);   
         toast.success('Tarea creada',{
            position:'bottom-right',
            style: {
               background:'#101010',
               color:'#fff'
            }
         })                  
      }
      navigate('/tareas');
   });

   useEffect(() => {
      async function loadTarea() {  
         if (params.id) {
            const {
               data:{nombre, detalle}
            }=await getTarea(params.id);
            setValue("nombre",nombre);
            setValue("detalle",detalle);
         }
      }
      loadTarea();
      }, []);

   return (
      <div className="max-w-xl mx-auto">
         <form onSubmit={onSubmit}>
            <input type="text" placeholder="Nombre de la tarea"
               {...register("nombre", { required: true })}
               className="bg-zinc-700 p-3 rounded-lg block w-full mb-3"
            />
            {errors.nombre && <span>nombre es obligatorio</span>}
            <textarea rows="3" placeholder="Detalle"
               {...register("detalle", { required: true })}
               className="bg-zinc-700 p-3 rounded-lg block w-full mb-3"
            ></textarea>
            {errors.detalle && <span> detalle es obligatorio</span>}
            <button
               className="bg-indigo-500 p-3 rounded-lg block w-full mt-3"
            >Guardar</button>
         </form>
         {params.id && (
            <div className="flex justify-end">
            <button
            className="bg-red-500 p-3 rounded-lg w-48 mt-3"
            onClick={async () => {
               const acept = window.confirm('¿Estás seguro de eliminar la tarea?');
               if (acept) {
                  await deleteTarea(params.id);
                  toast.success('Tarea Eliminada', {
                     position: 'bottom-right',
                     style: {
                        background: '#101010',
                        color: '#fff'
                     }
                  })   
                  navigate('/tareas');
               }
            }}
         >Delete</button>
         </div>
         )}
      </div>
   );
}
