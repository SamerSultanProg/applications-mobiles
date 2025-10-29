import { martha } from './martha';

export async function listRecipes(userId, auth) {
  const r = await martha.postQuery('select-recipes', { id: userId }, auth);
  return r.data || [];
}

export async function insertRecipe(recipe, userId, auth) {
  const body = {
    category: String(recipe.category),
    name: recipe.name,
    duration_hours: Number(recipe.durationHours || 0),
    duration_minutes: Number(recipe.durationMinutes || 0),
    description: recipe.description || '',
    user_id: userId,
  };
  const r = await martha.postQuery('insert-recipe', body, auth);
  return r.lastInsertId;
}

export async function updateRecipe(recipe, auth) {
  const body = {
    id: recipe.id,
    category: String(recipe.category),
    name: recipe.name,
    duration_hours: Number(recipe.durationHours || 0),
    duration_minutes: Number(recipe.durationMinutes || 0),
    description: recipe.description || '',
  };
  await martha.postQuery('update-recipe', body, auth);
}

export async function deleteRecipe(id, userId, auth) {
  await martha.postQuery('delete-recipe', { id, user_id: userId }, auth);
}
