 import { Link } from "react-router-dom"
 export const Navbar = () => {

    return (

        <nav className="bg-orange-100 shadow-lg flex justify-evenly items-center mx-10 py-5 px-5 mt-2 rounded-3xl">
            <div>
            <h1 className="text-3xl text-white shadow font-bold">BOUTIQUE<span className="text-orange-300">Shop</span></h1>
            </div>

            <div className="flex gap-5">
                <Link to="/" className="text-gray-600 font-semibold transition duration-300 hover:text-teal-400 hover:underline underline-offset-8 ">Accueil</Link>
                <Link to="/Apropos" className="text-gray-600 font-semibold transition duration-300 hover:text-teal-400 hover:underline underline-offset-8 "> A propos</Link>
                <Link to="/Contact" className="text-gray-600 font-semibold transition duration-300 hover:text-teal-400 hover:underline underline-offset-8 ">Contact</Link>
            </div>
            <div className=" py-2 px-2 rounded-xl bg-teal-400 transition duration-300 hover:bg-teal-500">
                <button className="text-white font-extrabold">Se connecter</button>
            </div>
        </nav>
    )
 }