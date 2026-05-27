export type OrderStatus = "created" | "reviewing" | "quoted";

export type PrintOrder = {
  id: string;
  jobId: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  material: string;
  color: string;
  quantity: number;
  status: OrderStatus;
  createdAt: string;
};
