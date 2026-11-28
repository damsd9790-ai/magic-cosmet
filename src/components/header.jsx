import { Link } from "react-router-dom";
import{ Sun, Moon } from "lucide-react";
export default function Salutation ({nom, theme, onToggleTheme}){
    return(
     <>   
    <header className="header">
        <h1 className="logo">{nom}</h1>
        <nav className="menu">

                <button onClick={onToggleTheme} className="btn-theme">
                    {theme === "light" ? <Moon /> : <Sun />}
                </button>

                <Link to="/Accueil" >Accueil</Link>

                <Link to="/Produits">Nos produits</Link>

                <Link to="/Apropos">À propos de nous</Link>

                <Link to="/contact">Contact</Link>
            
        </nav>


    </header>

     </>   


    );
}


