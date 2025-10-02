"use client";
import CardComp from "@/components/CardComp";
import { Container } from "@/components/Container";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useCart } from "@/context/CartContext";

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

interface CartItems extends Product {
  qty: number;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const [cart, setCart] = useState<CartItems[]>([]);

  const handleAdd = (id: number) => {
    console.log(products.find((p) => p.id === id));
    const prod = products.find((p) => p.id === id);
    if (!prod) return;
    addToCart(prod);
    // setCartCount(cartCount + 1)
    alert("Item added to cart");
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <Container>
        <Carousel>
          <CarouselContent>
            {products.map((product, index) => {
              return (
                <CarouselItem key={product.id}>
                  <CardComp {...product} onAdd={handleAdd} />
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Container>
    </div>
  );
}
