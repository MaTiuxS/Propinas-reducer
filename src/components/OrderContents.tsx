import type { OrderActions } from "../reducers/order-reducer";
import type { OrderItem } from "../types";
import { OrderItemCard } from "./OrderItem";

type OrderContentsProps = {
  order: OrderItem[];
  dispatch: React.Dispatch<OrderActions>;
};
export const OrderContents = ({ order, dispatch }: OrderContentsProps) => {
  return (
    <div>
      <h2 className="font-black text-4xl">Consumo</h2>
      <div className="space-y-3 mt-10"></div>
      {order.map((item) => (
        <OrderItemCard key={item.id} item={item} dispatch={dispatch} />
      ))}
    </div>
  );
};
