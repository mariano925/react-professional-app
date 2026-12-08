export const searchBooks = async (query) => {
  const res = await fetch(`${import.meta.env.VITE_BOOKS_API}?q=${query}`);
  return res.json();
};
