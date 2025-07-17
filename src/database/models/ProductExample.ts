// interfaces/Product.ts

export interface Product {
  productId: string; // Chave de Partição
  category: string;  // Chave de Classificação (se aplicável)
  name: string;
  description?: string; // Opcional
  price: number;
  stock: number;
  createdAt: string; // Usaremos ISO 8601 string para datas
  updatedAt: string;
}

// Se você precisar de um tipo para a criação (sem as datas de controle, por exemplo)
export type NewProduct = Omit<Product, 'createdAt' | 'updatedAt'>;
