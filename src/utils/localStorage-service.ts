const getLocalStorage = (key: string) => {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : null;
};

const setLocalStorage = (key: string, data: unknown) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const deleteLocalStorage = (key: string) => {
  localStorage.removeItem(key);
};

export {
    getLocalStorage,
    setLocalStorage,
    deleteLocalStorage,
}