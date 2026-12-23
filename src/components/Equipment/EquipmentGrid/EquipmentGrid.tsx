import type { EquipmentType } from "../equipmentType"
import EquipmentCard from "../EquipmentCard/EquipmentCard"
import "./EquipmentGrid.css"

interface EquipmentGridProps {
    equipments: EquipmentType[]
}

export default function EquipmentGrid({equipments}: EquipmentGridProps) {
    if (equipments.length === 0) {
        return (
            <p>Nenhum equipamento encontrado</p>
        )
    }
    
    return (
        <div className="equipment-grid">
            {equipments.map((equipment) => (
                <EquipmentCard
                    key={equipment.id}
                    equipment={equipment}
                />
            ))}
        </div>
    )
}