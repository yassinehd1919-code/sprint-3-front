import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Artist } from '../model/artist.model';
import { Categorie } from '../model/categorie.model';
import { ArtistService } from '../services/artist.service';

@Component({
  selector: 'app-update-artist',
  imports: [FormsModule],
  templateUrl: './update-artist.component.html'
})
export class UpdateArtistComponent implements OnInit {
  currentArtist = new Artist();
  categories!: Categorie[];
  updatedCatId!: number;
  erreur = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private artistService: ArtistService
  ) {}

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
    this.artistService
      .consulterArtist(this.activatedRoute.snapshot.params['id'])
      .subscribe((art) => {
        this.currentArtist = art;
        if (art.categorie) {
          this.updatedCatId = art.categorie.id;
        }
      });
  }

  updateArtist() {
    const cat = this.categories.find((c) => c.id == this.updatedCatId)!;
    this.currentArtist.categorie = { id: cat.id, nom: cat.nom };
    this.artistService.updateArtist(this.currentArtist).subscribe(() => {
      this.router.navigate(['artists']);
    });
  }
}
