import Mybutton from "./mybutton";
import Image from "next/image";

export default function Card() {
  return (
    <section aria-label="sección de card informativa" className="flex flex-col items-center justify-center bg-container w-9/10 h-130 sm:w-100 sm:h-120 rounded-3xl overflow-hidden scale-100 hover:scale-103 transition-all duration-300 ease-in shadow-lg shadow-pink">
        
        <article className="relative w-full h-1/3">
        <Image 
        src="/landscape.jpg"
        alt="Imagen de un puente y un atardecer"
        fill 
        className="object-cover"
        />
        </article>
        <article className="h-2/3 w-full flex flex-col items-start p-4 gap-2">
            <h1 aria-label="Titulo" className="text-h1 text-primary font-semibold">Card title</h1>
            <h4 aria-label="Subtitulo" className="text-h4 text-secondary font-semibold">card subtitle</h4>
            <p aria-label="Contenido de la card" className="w-full h-1/3">Esta es la descripción de mi card para ACM, esta card es estatica, 
              se utilizó una paleta de colores de color hunt.
            </p>
            <Mybutton />
        </article>
    </section>
  );
}