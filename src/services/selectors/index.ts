import type { RootState } from '@services/store';

export const selectIngredients = (state: RootState): RootState['ingredients']['items'] =>
  state.ingredients.items;
export const selectIngredientsState = (state: RootState): RootState['ingredients'] =>
  state.ingredients;
export const selectConstructor = (state: RootState): RootState['burgerConstructor'] =>
  state.burgerConstructor;
export const selectFeed = (state: RootState): RootState['feed'] => state.feed;
export const selectUser = (state: RootState): RootState['user'] => state.user;
export const selectOrder = (state: RootState): RootState['order'] => state.order;
