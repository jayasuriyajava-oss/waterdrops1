
export interface Product {
  id: string;
  name: string;
  size: string;
  price: number;
  bottlesPerCase: number;
  image: string;
  description: string;
}

export interface OrderFormData {
  customerName: string;
  phoneNumber: string;
  address: string;
  productId: string;
  quantity: number;
}
