import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import Card2 from "@/components/cardForm";

export default function Card3(){

    return(
        <>
            <Navbar />
            <section className="w-full h-screen flex justify-center items-center bg-background">
                <Card2 />
            </section>
            <Footer />
        </>
    );
}