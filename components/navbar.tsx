"use client";
import Link from "next/link";
import React,{useState} from "react";
import Joyride from "react-joyride";

export default function Navbar(){

    const[run,setrun]=useState(true);
    const steps=[
        {
            target:".card1",
            content:"Esta es la card 1, aqui podras ver una card estatica",
        },
        {
            target:".card2",
            content:"Esta es la card 2, aqui podras ver una card con un forms",},
        {
            target:".card3",
            content:"Esta es la card 3, aqui podras ver una card ",
        },            

    ];

    return (

        <nav aria-label="Menu de opciones" className="w-full h-14 bg-primary">
            
            <Joyride 
            steps={steps} 
            run={run} 
            continuous={true} 
            showProgress={true}
            showSkipButton={true}
            />
            <ul className="flex justify-center items-center w-full h-full gap-10">
                <li> <Link aria-label="Opcion 1: Card estatica" className="card1 p-1.5 rounded-md text-white bg-none hover:bg-secondary transition-all duration-300" href="/">Card 1</Link></li>
                <li> <Link aria-label="Opcion 2: Card de formulario" className="card2 p-1.5 rounded-md text-white bg-none hover:bg-secondary transition-all duration-300" href="/card2">Card 2</Link></li>
                <li> <Link aria-label="Opcion 3: Card paleta de colores" className="card3 p-1.5 rounded-md text-white bg-none hover:bg-secondary transition-all duration-300" href="/card3">Card 3</Link></li>
            </ul> 
        </nav>
    );
}