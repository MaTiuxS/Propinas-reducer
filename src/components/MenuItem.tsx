import type { OrderActions } from "../reducers/order-reducer";
import type { MenuItems } from "../types";

type MenuItemProps = {
  item: MenuItems;
  dispatch: React.Dispatch<OrderActions>;
};

export const MenuItem = ({ item, dispatch }: MenuItemProps) => {
  return (
    <button
      className="border-2 border-gray-200 hover:bg-emerald-500 hover:text-white w-full p-3 flex justify-between cursor-pointer"
      onClick={() => dispatch({ type: "add-item", payload: { item } })}
    >
      <p>{item.name}</p>
      <p className="font-black">${item.price}</p>
    </button>
  );
};
