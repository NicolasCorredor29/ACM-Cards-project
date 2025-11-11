"use client";

export default function Mybutton(){
    const handleClick = () => {
        alert("Se esta realizando una acción");
    };
return (
    <button aria-label="boton activar" onClick={handleClick} className="text-center w-full h-10 bg-secondary rounded-3xl cursor-pointer"> Action</button>
);
}