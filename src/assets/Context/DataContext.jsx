import React, { createContext, useContext, useEffect, useState, useMemo } from "react";

export const DataContext = createContext();

// Custom hook con validación
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData debe usarse dentro de DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [items, setItems] = useState({});
const [modalOpen, setModalOpen] = useState(false);
const [newOrder, setNewOrder] = useState(false);

const functionAddItem = (item) => {
    setItems((prevItems) => {
        const existItem = prevItems[item.name];
        
        if (existItem) {
            return {
                ...prevItems,
                [item.name]: {
                    product: item,
                    quantity: existItem.quantity + 1
                }
            };
        } else {
            return {
                ...prevItems,
                [item.name]: {
                    product: item,
                    quantity: 1
                }
            };
        }
    });
};

const functionRemoveItem = (item) => {
    setItems((prevItems) => {
        const existItem = prevItems[item.name];
        
        // Verificar si el item existe
        if (!existItem) return prevItems;
        
        if (existItem.quantity === 1) {
            // Eliminar el item completamente
            const { [item.name]: removedItem, ...rest } = prevItems;
            return rest;
        } else {
            // Reducir la cantidad en 1
            return {
                ...prevItems,
                [item.name]: {
                    product: item,
                    quantity: existItem.quantity - 1
                }
            };
        }
    });
};
const totalOrder = useMemo(() => {
    return Object.values(items).reduce((total, item) => total + item.quantity * item.product.price, 0);
}, [items]);

const itemsQuantity = useMemo(() => {
    return Object.values(items).reduce((total, item) => total + item.quantity, 0);
  }, [items]);

const startNewOrder = () => {
    setItems({});
    setModalOpen(false);
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("/data.json");
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); 

  const value = {
    totalOrder,
    data,
    loading,
    error,
    functionAddItem,
    items,
    setItems,
    itemsQuantity,
    functionRemoveItem,
    modalOpen,
    setModalOpen,
    startNewOrder
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};