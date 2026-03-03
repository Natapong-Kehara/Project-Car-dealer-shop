export type ResehistoryStatus = 'pending' | 'confirmed' | 'returned' | 'cancelled';
export declare class Resehistory {
    id: number;
    userId: number;
    carId: number;
    status: ResehistoryStatus;
    pickupAt: Date | null;
    returnAt: Date | null;
    createdAt: Date;
    totalPrice: string | null;
}
