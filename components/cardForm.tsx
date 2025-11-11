"use client";
import Mybutton from "./mybutton";
import { useState } from "react";

export default function Card2(){
    const [nombre, setNombre] = useState("");
    const [password, setPassword] = useState("");
    const [errores,setErrores]=useState<{nombre?:string; password?:string}>({});

    const validarCampo=(campo: string, valor:string)=>{
        let mensaje ="";
        if(campo==="nombre"){
            if(!valor.trim()){
                mensaje="Ingrese su nombre porfavor";
            }
            else if(valor.trim().length<3){
                mensaje="El nombre debe tener al menos 3 caracteres";
            }
        }
        if(campo==="password"){
            if(!valor.trim()){
                mensaje="Ingrese su contraseña porfavor";
            }
            else if(!/[A-Z]/.test(valor)){
                mensaje="La contraseña debe tener al menos una letra mayúscula";
            }
        }
        setErrores((prev)=>({...prev,[campo]:mensaje}));
    };




return(
    <section aria-label="sección de card informativa" className="p-4 flex flex-col items-center justify-center bg-container w-9/10 h-130 sm:w-100 sm:h-120 rounded-3xl overflow-hidden scale-100 hover:scale-103 transition-all duration-300 ease-in shadow-lg shadow-pink">
        <article>
            <h2 className="text-h2">Formulario con estados visibles</h2>
            <p></p>
        </article>
        <form className="flex flex-col p-2 gap-3  w-full h-80 mb-3 mt-3" action="">
            <label htmlFor="Nombre" className="text-white font-semibold" >
                Nombre: 
            </label>
            <input 
            id="nombre"
            type="text" 
            value={nombre}
            onChange={(e)=>{
                setNombre(e.target.value);
                validarCampo("nombre",e.target.value);
            }}
            onBlur={(e)=>validarCampo("nombre",e.target.value)}
            placeholder="Ingresa tu nombre"
            className="border border-0.5 border-black rounded-md"
            />
            {errores.nombre && <p className="text-primary text-sm">{errores.nombre}</p>}
            <label htmlFor="password" className="text-white font-semibold">Contraseña</label>
            <input 
            id="password"
            type="password" 
            value={password}
            onChange={(e)=>{
                setPassword(e.target.value);
                validarCampo("password",e.target.value);
            }}
            onBlur={(e)=>validarCampo("password",e.target.value)}
            placeholder="Ingrese la contraseña"
            className="border border-0.5 border-black rounded-md p-0.5"
            />
            {errores.password && <p className="text-primary text-sm">{errores.password}</p>}
        </form>
        <Mybutton></Mybutton>
    </section>

);

}