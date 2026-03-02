import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Cart {
    items: Array<CartItem>;
}
export type ProductId = bigint;
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export interface UserProfile {
    name: string;
}
export interface Product {
    id: ProductId;
    amazonUrl: string;
    title: string;
    featured: boolean;
    description: string;
    imageUrl: string;
    category: string;
    price: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(title: string, description: string, price: number, category: string, amazonUrl: string, imageUrl: string, featured: boolean): Promise<Product>;
    addToCart(productId: ProductId, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearCart(): Promise<void>;
    deleteProduct(productId: ProductId): Promise<void>;
    getAdminList(): Promise<Array<Principal>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Cart>;
    getCategoryByIndex(index: bigint): Promise<string>;
    getCategoryIndex(category: string): Promise<bigint>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProductById(productId: ProductId): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isAdmin(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    listCategories(): Promise<Array<string>>;
    listCategoriesWithUrls(): Promise<Array<[string, string]>>;
    removeFromCart(productId: ProductId): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    systemInit(): Promise<void>;
    updateCartQuantity(productId: ProductId, quantity: bigint): Promise<void>;
    updateProduct(productId: ProductId, title: string, description: string, price: number, category: string, amazonUrl: string, imageUrl: string, featured: boolean): Promise<Product>;
}
