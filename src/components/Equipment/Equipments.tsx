import { useState } from "react"
import EquipmentGrid from "./EquipmentGrid/EquipmentGrid"
import type { EquipmentType } from "./equipmentType"
import './Equipments.css'

export default function Equipments() {
    const [equipments] = useState<EquipmentType[]>([ //Dados vão vim do backend
        {
            id: "1",
            title: "Cadeira de Rodas",
            category: "Mobilidade",
            condition: "Like New",
            city: "Palmeiras",
            state: "São Paulo",
            donor: "Instituto Vida",
            image: "/images/wheelchair.jpg",
            status: "available"
        },
        {
            id: "2",
            title: "Muletas de Alumínio",
            category: "Mobilidade",
            condition: "Good",
            city: "Botafogo",
            state: "Rio de Janeiro",
            donor: "Lucas Ferreira",
            image: "/images/crutches.jpg",
            status: "available"
        },
        {
            id: "2",
            title: "Muletas de Alumínio",
            category: "Mobilidade",
            condition: "Good",
            city: "Botafogo",
            state: "Rio de Janeiro",
            donor: "Lucas Ferreira",
            image: "/images/crutches.jpg",
            status: "available"
        },
        {
            id: "2",
            title: "Muletas de Alumínio",
            category: "Mobilidade",
            condition: "Good",
            city: "Botafogo",
            state: "Rio de Janeiro",
            donor: "Lucas Ferreira",
            image: "/images/crutches.jpg",
            status: "available"
        },
        {
            id: "2",
            title: "Muletas de Alumínio",
            category: "Mobilidade",
            condition: "Good",
            city: "Botafogo",
            state: "Rio de Janeiro",
            donor: "Lucas Ferreira",
            image: "/images/crutches.jpg",
            status: "available"
        },
        {
            id: "2",
            title: "Muletas de Alumínio",
            category: "Mobilidade",
            condition: "Good",
            city: "Botafogo",
            state: "Rio de Janeiro",
            donor: "Lucas Ferreira",
            image: "/images/crutches.jpg",
            status: "available"
        },
        {
            id: "2",
            title: "Muletas de Alumínio",
            category: "Mobilidade",
            condition: "Good",
            city: "Botafogo",
            state: "Rio de Janeiro",
            donor: "Lucas Ferreira",
            image: "/images/crutches.jpg",
            status: "available"
        },
    ])

    return (
        <section className="equipments-section">
            <h1 className="equipments-title">Encontre o que precisa</h1>
            <EquipmentGrid 
                equipments={equipments}
            />
        </section>
    )
}