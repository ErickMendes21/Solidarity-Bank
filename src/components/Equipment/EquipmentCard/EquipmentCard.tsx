import type { EquipmentType } from "../equipmentType"
import "./EquipmentCard.css"

interface EquipmentCardProps {
    equipment: EquipmentType
}

export default function EquipmentCard({equipment}: EquipmentCardProps) {
    return (
        <article className="equipment-card">
            <div className="equipment-card_image">
                <img
                    src={equipment.image}
                    alt={equipment.title}
                />

                <span className={`equipment-card_status ${equipment.status}`}>
                    {equipment.status === "available"
                        ? "Disponível"
                        : equipment.status === "reserved"
                        ? "Reservado"
                        : "Doado"
                    }
                </span>
            </div>

            <div className="equipment-card_content">
                <span className="equipment-card_category">
                    {equipment.category} · {equipment.condition}
                </span>

                <h3 className="equipment-card_title">{equipment.title}</h3>

                <p className="equipment-card_location">
                    {equipment.city}, {equipment.state}
                </p>

                <div className="equipment-card_footer">
                    <span className="equipment-card_donor">{equipment.donor}</span>

                    <button className="equipment-card_button">
                        Ver detalhes →
                    </button>
                </div>
            </div>
        </article>
    )
}