import React, { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";

type LineItem = {
  id: string;
  description: string;
  quantity: number;
  price: number;
};

type Props = {
  // called whenever items change (optional)
  onChange?: (items: LineItem[]) => void;
  // if parent wants to control initial items
  initialItems?: LineItem[] | null;
  // useful: when drawer opens, parent toggles this and we reset to single item
  resetKey?: string | number;
};

function makeItem(idSuffix = ""): LineItem {
  return {
    id: `line-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 7)}${idSuffix}`,
    description: "",
    quantity: 1,
    price: 0,
  };
}

export default function LineItems({ onChange, initialItems, resetKey }: Props) {
  const [items, setItems] = useState<LineItem[]>(
    initialItems && initialItems.length > 0 ? initialItems : [makeItem()]
  );

  // If parent signals a reset (e.g. drawer opened), reinit to one empty line
  useEffect(() => {
    if (resetKey !== undefined) {
      setItems(
        initialItems && initialItems.length > 0 ? initialItems : [makeItem()]
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  // notify parent of changes
  useEffect(() => {
    onChange?.(items);
  }, [items, onChange]);

  function updateItem(id: string, patch: Partial<LineItem>) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ...patch } : it))
    );
  }

  function addItem() {
    setItems((prev) => [...prev, makeItem()]);
  }

  function removeItem(id: string) {
    setItems((prev) => {
      if (prev.length <= 1) return prev; // keep at least one
      return prev.filter((it) => it.id !== id);
    });
  }

  const subtotal = items.reduce((sum, it) => sum + it.quantity * it.price, 0);

  return (
    <div>
      <h3 className="text-sm font-semibold mb-3">Item List</h3>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex gap-2 items-center justify-between"
          >
            {/* Description */}
            <div className="w-3/10">
              <p className="text-gray-400 p-2">Item name</p>
              <input
                value={item.description}
                onChange={(e) =>
                  updateItem(item.id, { description: e.target.value })
                }
                placeholder={`name ${idx + 1}`}
                className="w-full px-3 py-2 rounded border border-gray-300 focus:ring-0 focus:border-black"
              />
            </div>

            {/* Quantity */}
            <div className="w-2/10">
              <p className="text-gray-400 p-2">Qty</p>
              <input
                value={item.quantity}
                type="Number"
                onChange={(e) =>
                  updateItem(item.id, {
                    quantity: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 rounded border border-gray-300 focus:ring-0 focus:border-black"
              />
            </div>

            {/* Price */}
            <div className="w-2/10">
              <p className="text-gray-400 p-2">price</p>
              <input
                type="number"
                min={0}
                step="0.01"
                value={item.price}
                onChange={(e) =>
                  updateItem(item.id, {
                    price: Math.max(0, parseFloat(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 rounded border border-gray-300 focus:ring-0 focus:border-black"
              />
            </div>

            {/* Row subtotal -- shown under inputs for small screens */}
            <div className="w-2/10 text-sm text-gray-500">
              <p className="text-gray-400 p-2">total</p>
              <strong className="block px-3 py-2">
                {(item.quantity * item.price).toFixed(2)}
              </strong>
            </div>

            {/* Delete */}
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              disabled={items.length === 1}
              aria-label="Remove line item"
              className={`mt-4 py-2 rounded text-gray-400 hover:text-red-500 cursor-pointer ${
                items.length === 1
                  ? "opacity-40 cursor-not-allowed"
                  : "hover:bg-gray-100"
              }`}
            >
              <MdDelete />
            </button>
          </div>
        ))}
      </div>

      {/* Add button */}
      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={addItem}
          className="w-full px-3 py-3 mb-4 bg-gray-50 rounded-3xl inline-block hover:bg-gray-100"
        >
          + Add Item
        </button>
      </div>
      <div className="text-sm mb-4 p-3">
        Subtotal: <strong>${subtotal.toFixed(2)}</strong>
      </div>
    </div>
  );
}
