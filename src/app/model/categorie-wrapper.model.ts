import { Categorie } from './categorie.model';

// Spring Data REST renvoie les catégories dans _embedded.categories
export class CategorieWrapper {
  _embedded!: { categories: Categorie[] };
}
