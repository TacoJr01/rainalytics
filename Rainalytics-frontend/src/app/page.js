import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";

export const metadata = {
  title: "Home - Rainalytics",
  description: "Welcome to Rainalytics, your go-to platform for accurate rainwater harvesting calculations and insights.",
};

export default function Home() {
  return (
    <div className="">
      <Navbar/>
      <Hero/>
      <Footer/>
    </div>
  );
}
