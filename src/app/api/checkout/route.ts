import { NextResponse } from "next/server";


interface CartItem {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    quantity: number;
}

export async function POST(request: Request) {
    const body = await request.json();
    const cart: CartItem[] = body.cart;

    console.log("Order Received: ", cart);
    return NextResponse.json({ message: "Order Placed Successfully" });
}
