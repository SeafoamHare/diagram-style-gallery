import { KEYS, readJson, write } from "../storage";

const favourites = new Set<string>();
function reload() {
  const saved = readJson(KEYS.favourites);
  if (!Array.isArray(saved)) return;
  favourites.clear();
  for (const id of saved) if (typeof id === "string") favourites.add(id);
}
reload();

export const isFavourite = (id: string) => favourites.has(id);
export const favouriteCount = () => favourites.size;
export function setFavourite(id: string, isOn: boolean) {
  reload();
  if (isOn) favourites.add(id);
  else favourites.delete(id);
  write(KEYS.favourites, JSON.stringify([...favourites]));
}
export const onFavouritesElsewhere = (run: () => void) => addEventListener("storage", ({ key }) => {
  if (key !== KEYS.favourites) return;
  reload();
  run();
});
