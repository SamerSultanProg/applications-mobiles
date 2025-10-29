import React, { createContext, useContext, useCallback, useState, useEffect } from 'react';
import { Toast } from 'toastify-react-native';
import { loginMartha, signupMartha } from '../services/authService';
import {
  listRecipes,
  insertRecipe,
  updateRecipe as updRecipe,
  deleteRecipe as delRecipe,
} from '../services/recipeService';

const RecipeCtx = createContext(null);

export function RecipeProvider({ children }) {
  const [user, setUser] = useState(null);     // { id, username }
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async (u = user) => {
    if (!u) return;
    try {
      setLoading(true);
      const rows = await listRecipes(u.id); // app-level auth used in service
      const mapped = rows.map(r => ({
        id: r.id,
        category: Number(r.category),
        name: r.name,
        durationHours: Number(r.duration_hours),
        durationMinutes: Number(r.duration_minutes),
        description: r.description,
        userId: r.user_id,
      }));
      setRecipes(mapped);
    } catch (e) {
      Toast.error(`Load failed: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const login = useCallback(async (username, password) => {
    try {
      setLoading(true);
      const { user } = await loginMartha(username, password);
      setUser(user);
      Toast.success('Logged in');
      await refresh(user);
      return true;
    } catch (e) {
      Toast.error(`Login failed: ${e.message}`);
      return false;
    } finally {
      setLoading(false);
    }
  }, [refresh]);

  const signup = useCallback(async (username, password) => {
    try {
      setLoading(true);
      const { user } = await signupMartha(username, password);
      setUser(user);
      Toast.success('Account created');
      await refresh(user);
      return true;
    } catch (e) {
      Toast.error(`Signup failed: ${e.message}`);
      return false;
    } finally {
      setLoading(false);
    }
  }, [refresh]);

  const logout = useCallback(() => {
    setUser(null);
    setRecipes([]);
  }, []);

  const addRecipe = useCallback(async (draft) => {
    if (!user) throw new Error('Not logged in');
    try {
      const id = await insertRecipe(draft, user.id); // app auth in service
      setRecipes(prev => [...prev, { ...draft, id, userId: user.id }]);
      Toast.success('Recipe added');
    } catch (e) {
      Toast.error(`Add failed: ${e.message}`);
      throw e;
    }
  }, [user]);

  const updateRecipe = useCallback(async (draft) => {
    if (!user) throw new Error('Not logged in');
    try {
      await updRecipe(draft);
      setRecipes(prev => prev.map(r => (r.id === draft.id ? { ...r, ...draft } : r)));
      Toast.success('Saved');
    } catch (e) {
      Toast.error(`Save failed: ${e.message}`);
      throw e;
    }
  }, [user]);

  const deleteRecipe = useCallback(async (id) => {
    if (!user) throw new Error('Not logged in');
    try {
      await delRecipe(id, user.id);
      setRecipes(prev => prev.filter(r => r.id !== id));
      Toast.success('Deleted');
    } catch (e) {
      Toast.error(`Delete failed: ${e.message}`);
      throw e;
    }
  }, [user]);

  // After login/signup, ensure list loads
  useEffect(() => { if (user) refresh(user); }, [user, refresh]);

  const value = {
    user, recipes, loading,
    login, signup, logout,
    refresh, addRecipe, updateRecipe, deleteRecipe,
  };

  return <RecipeCtx.Provider value={value}>{children}</RecipeCtx.Provider>;
}

export function useRecipes() {
  const ctx = useContext(RecipeCtx);
  if (!ctx) throw new Error('useRecipes must be used inside <RecipeProvider>');
  return ctx;
}
