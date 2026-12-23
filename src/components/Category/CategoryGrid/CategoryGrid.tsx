import CategoryCard from '../CategoryCard/CategoryCard'
import { categories } from '../../../data/categories/categories'
import './CategoryGrid.css'

export default function CategoryGrid() {
    return (
        <div className="category-grid">
            {categories.map((category) => (
                <CategoryCard
                    key={category.id}
                    {...category}
                />
            ))}
        </div>
    )
}