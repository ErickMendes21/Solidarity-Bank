import { Link } from "react-router-dom"
import './CategoryCard.css'

interface CategoryCardProps {
    name: string
    slug: string
    itemsCount: number
    icon: React.ElementType
}

export default function CategoryCard({name, slug, itemsCount, icon: Icon}: CategoryCardProps) {
    return (
        <Link to={`/categorias/${slug}`}
            className="category-card"
        >
            <div className="category-card_icon">
                <Icon />
            </div>
            
            <h3>{name}</h3>

            <p>{itemsCount}</p>
        </Link>
    )
}