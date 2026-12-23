import CategoryGrid from "./CategoryGrid/CategoryGrid"
import './Categories.css'

export default function Categories() {
    return (
        <main className="categories-page">
            <header className="categories-header">
                <div>
                    <h1>Buscar pela categoria</h1>
                    <p>
                        Selecione uma categoria para explorar
                        equipamentos disponíveis para você.
                    </p>
                </div>
            </header>
            
            <CategoryGrid />

        </main>
    )
}