export interface Variant {
    id: number;
    name: string;
    price: number;
    oldPrice: number | null;
    stock: number;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    images: string[];
    variants: Variant[];
    category?: Category;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
}

export interface HomeCategory extends Category {
    products: Product[];
}

export interface Banner {
    id: number;
    image: string;
    link: string | null;
    position: "main" | "side";
}
export interface Setting {
    deliveryInsideDhaka: number;
    deliveryOutsideDhaka: number;
    phone: string | null;
}