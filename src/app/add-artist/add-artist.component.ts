import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Artist } from '../model/artist.model';
import { Categorie } from '../model/categorie.model';
import { ArtistService } from '../services/artist.service';

@Component({
  selector: 'app-add-artist',
  imports: [FormsModule],
  templateUrl: './add-artist.component.html'
})
export class AddArtistComponent implements OnInit {
  newArtist = new Artist();
  categories!: Categorie[];
  newIdCat!: number;
  erreur = '';

  constructor(private artistService: ArtistService, private router: Router) {}

  ngOnInit(): void {
    this.artistService.listeCategories().subscribe({
      next: (cats) => {
        console.log(cats);
        this.categories = cats._embedded.categories;
      },
      error: (err) => {
        console.error(err);
        this.erreur = "Impossible de charger les catégories. Vérifie que le back-end tourne (http://localhost:8080/cat).";
      }
    });
  }

  addArtist() {
    const cat = this.categories.find((c) => c.id == this.newIdCat)!;
    // on n'envoie que id et nom (sans les _links de Spring Data REST)
    this.newArtist.categorie = { id: cat.id, nom: cat.nom };
    this.artistService.ajouterArtist(this.newArtist).subscribe((art) => {
      console.log(art);
      this.router.navigate(['artists']);
    });
  }
}
