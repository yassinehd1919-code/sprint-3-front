import { Categorie } from './categorie.model';

export class Artist {
  id?: number;
  nomArtiste!: string;
  dateDebut!: string; // format "yyyy-MM-dd"
  nombreAlbums!: number;
  categorie?: Categorie;
}
