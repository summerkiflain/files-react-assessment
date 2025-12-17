import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type FileData, type FolderData } from '~/types';
import { notifications } from "@mantine/notifications";
import { NOTIFICATION_AUTOCLOSE } from "~/constants.ts";

type Item = FileData | FolderData;

interface ItemsContextType {
  items: Item[];
  favorites: Item[];
  loading: boolean;
  addFavorite: (item: Item) => boolean;
  removeFavorite: (itemId: number) => void;
  deleteItem: (itemId: number) => void;
}

const ItemsContext = createContext<ItemsContextType | undefined>(undefined);

export const ItemsProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Item[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/items.json').then((res) => res.json()),
      fetch('/favorites.json').then((res) => res.json()),
    ])
      .then(([itemsData, favoritesData]: [{ items: (FileData | FolderData)[] }, { items : (FileData | FolderData)[] }]) => {
        setItems(itemsData.items);
        setFavorites(favoritesData.items);
      })
      .catch((err) => {
        console.error('Failed to load initial data:', err)
        notifications.show({
          title: 'Failed to load initial data!',
          message: 'Please refresh page to load data again.',
          color: 'red',
          autoClose: NOTIFICATION_AUTOCLOSE,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const addFavorite = (item: Item) => {
    if (favorites.some(fav => fav.id === item.id)) {
      return false;
    }
    setFavorites(prev => [...prev, item]);
    return true;
  };

  const removeFavorite = (itemId: number) => {
    setFavorites(prev => prev.filter(fav => fav.id !== itemId));
  };

  const deleteItem = (itemId: number) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
    removeFavorite(itemId);
  };

  const value = { items, loading, favorites, addFavorite, removeFavorite, deleteItem };

  return <ItemsContext.Provider value={value}>{children}</ItemsContext.Provider>;
};

export const useItems = () => {
  const context = useContext(ItemsContext);
  if (context === undefined) {
    throw new Error('useItems must be used within an ItemsProvider');
  }
  return context;
};
