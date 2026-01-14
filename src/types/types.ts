export interface Order {
    userId: string;
    items: Array<{
        productId: string;
        product: string,
        quantity: number;
    }>;
    total: number;
}