import Navbar from "../../components/Navbar/Navbar"
import HomeActions from "../../components/HomeActions/HomeActions"
import HomeSearch from "../../components/HomeSearch/HomeSearch"
import HomeTitle from "../../components/HomeTitle/HomeTitle"
import Categories from "../../components/Category/Categories"
import Equipment from "../../components/Equipment/Equipments"
import Footer from "../../components/Footer/Footer"
import "./Home.css"

export default function Home() {
    return (
        <>
            <Navbar />

            <main className="home">
                <section className="home-hero">

                    <div className="home-hero-content">

                        <HomeTitle />

                        <HomeActions />

                        <HomeSearch />

                        <Categories />

                        <Equipment />


                    </div>

                </section>
            </main>
            <Footer />
        </>
    )
}
