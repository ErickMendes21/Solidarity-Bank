
import { FaHandHoldingHeart, FaSearch } from 'react-icons/fa'
import './HomeActions.css'

export default function HomeActions() {
    return (
        <div className="home-actions">

            <button className="btn-donate">
                <FaHandHoldingHeart />
                Quero doar
            </button>

            <button className="btn-equipment">
                <FaSearch />
                Preciso de equipamento
            </button>

        </div>
    )
}
