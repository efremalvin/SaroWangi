import { PRODUCTS } from "@/data/products";
import { SariWangiStore } from "@/components/SariWangiStore";

export default function HomePage() {
  return <SariWangiStore products={PRODUCTS} />;
}
