const storedItems: Record<string, string> = {};

export default {
  getItemAsync: async (key: string) => {
    return storedItems[key] || null;
  },
  setItemAsync: async (key: string, value: string) => {
    storedItems[key] = value;
  },
  deleteItemAsync: async (key: string) => {
    delete storedItems[key];
  },
};