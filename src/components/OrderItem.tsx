import { formatCurrency } from "../helpers";
import type { OrderActions } from "../reducers/order-reducer";
import type { OrderItem } from "../types";

type OrderItemCardProps = {
  item: OrderItem;
  dispatch: React.Dispatch<OrderActions>;
};
export const OrderItemCard = ({ item, dispatch }: OrderItemCardProps) => {
  return (
    <div className="flex justify-between items-center border-t border-gray-200 py-5 last-of-type:border-b">
      <div>
        <p className="text-lg">
          {item.name} - {formatCurrency(item.price)}
        </p>
        <p className="font-black">
          Cantidad: {item.quantity} -{" "}
          {formatCurrency(item.price * item.quantity)}
        </p>
      </div>

      <button
        className="bg-red-600 h-8 w-8 rounded-full text-white font-black cursor-pointer hover:bg-red-600/80"
        onClick={() =>
          dispatch({ type: "remove-item", payload: { id: item.id } })
        }
      >
        X
      </button>
    </div>
  );
};
