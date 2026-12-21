
import { FaSearch } from 'react-icons/fa'
import './HomeSearch.css'

export default function HomeSearch() {
    return (
        <div className="home-search">

            <FaSearch className="search-icon" />

            <input
                type="text"
                placeholder="O que você está procurando? (ex.: cadeira de rodas, notebook)"
            />

            <button>
                Buscar
            </button>

        </div>
    )
}
