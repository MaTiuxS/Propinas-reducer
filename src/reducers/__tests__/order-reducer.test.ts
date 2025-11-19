import { describe, it, expect } from "vitest";
import {
  orderReducer,
  initialState,
  type OrderActions,
} from "../order-reducer";

describe("orderReducer", () => {
  it("should add an item to the order", () => {
    const item = { id: 1, name: "Pizza", price: 10 };
    const action: OrderActions = { type: "add-item", payload: { item } };
    const state = orderReducer(initialState, action);

    expect(state.order).toHaveLength(1);
    expect(state.order[0]).toEqual({ ...item, quantity: 1 });
  });

  it("should increase quantity if item already exists", () => {
    const item = { id: 1, name: "Pizza", price: 10 };
    const startState = {
      ...initialState,
      order: [{ ...item, quantity: 1 }],
    };
    const action: OrderActions = { type: "add-item", payload: { item } };
    const state = orderReducer(startState, action);

    expect(state.order).toHaveLength(1);
    expect(state.order[0].quantity).toBe(2);
  });

  it("should remove an item from the order", () => {
    const item = { id: 1, name: "Pizza", price: 10 };
    const startState = {
      ...initialState,
      order: [{ ...item, quantity: 1 }],
    };
    const action: OrderActions = {
      type: "remove-item",
      payload: { id: item.id },
    };
    const state = orderReducer(startState, action);

    expect(state.order).toHaveLength(0);
  });

  it("should place the order (clear order and tip)", () => {
    const startState = {
      order: [{ id: 1, name: "Pizza", price: 10, quantity: 1 }],
      tip: 10,
    };
    const action: OrderActions = { type: "place-order" };
    const state = orderReducer(startState, action);

    expect(state.order).toHaveLength(0);
    expect(state.tip).toBe(0);
  });

  it("should add a tip", () => {
    const action: OrderActions = { type: "add-tip", payload: { value: 20 } };
    const state = orderReducer(initialState, action);

    expect(state.tip).toBe(20);
  });
});
