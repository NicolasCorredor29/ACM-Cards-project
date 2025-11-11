import Card from "@/components/card";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
    <Navbar />
    <section className="w-full h-screen flex justify-center items-center bg-background">
      <Card />
    </section>
    <Footer></Footer>
    </>
  );
}
