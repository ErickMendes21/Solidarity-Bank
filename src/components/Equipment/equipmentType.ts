export interface EquipmentType {
    id: string
    title: string
    category: string
    condition: string
    city: string
    state: string
    donor: string
    image: string
    status: "available" | "reserved" | "donated"
}