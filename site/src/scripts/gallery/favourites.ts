import { KEYS, readJson, write } from "../storage";

const saved = readJson(KEYS.favourites);
const favourites = new Set<string>(Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : []);

export const isFavourite = (id: string) => favourites.has(id);
export const favouriteCount = () => favourites.size;
export function setFavourite(id: string, isOn: boolean) {
  if (isOn) favourites.add(id);
  else favourites.delete(id);
  write(KEYS.favourites, JSON.stringify([...favourites]));
}
