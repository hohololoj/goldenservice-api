declare class DescriptionItem {
    type: string;
    content: string;
}
interface PropertiesItem {
    [key: string]: string;
}
interface ColorItem {
    [key: string]: string;
}
interface Size {
    height: number;
    width: number;
    thickness: number;
}
type Features = string[];
type MountOn = string[];
type Equipment = string[];
export default class AddProductDto {
    name: string;
    description: DescriptionItem[];
    discount: number;
    category: string;
    properties: PropertiesItem[];
    price: number;
    colors: ColorItem[];
    material: string[];
    size: Size;
    features: Features;
    mountOn?: MountOn;
    equipment: Equipment;
    quantity: number;
    guaranty: number;
}
export {};
