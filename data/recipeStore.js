import React, { createContext, useContext, useState } from 'react';

const RecipeContext = createContext(null);

export function RecipeProvider({ children }) {
  const [users, setUsers] = useState([
    { username: 'demo', pwd: 'demo' },
  ]);

  const [recipes, setRecipes] = useState([
    { category: 1, name: 'Apple Pie', durationHours: 0, durationMinutes: 45, description: 'Classic pie.' },
    { category: 2, name: 'Burger',    durationHours: 0, durationMinutes: 20, description: '' },
    { category: 3, name: 'Curry',     durationHours: 1, durationMinutes: 10, description: 'Spicy.' },
  ]);

  const addRecipe = (r) => setRecipes((prev) => [...prev, r]);

  const userExists = (username) => users.some(u => u.username === username);
  const validateLogin = (username, pwd) =>
    users.some(u => u.username === username && u.pwd === pwd);

  const signup = (username, pwd) => setUsers(prev => [...prev, { username, pwd }]);

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe, validateLogin, userExists, signup }}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  return useContext(RecipeContext);
}
