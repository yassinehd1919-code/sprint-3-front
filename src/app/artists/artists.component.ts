import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Artist } from '../model/artist.model';
import { ArtistService } from '../services/artist.service';

@Component({
  selector: 'app-artists',
  imports: [RouterLink],
  templateUrl: './artists.component.html'
})
export class ArtistsComponent implements OnInit {
  artists: Artist[] = [];
  erreur = '';

  constructor(private artistService: ArtistService) {}

  ngOnInit(): void {
    this.chargerArtists();
  }

  chargerArtists() {
    this.artistService.listeArtists().subscribe({
      next: (arts) => {
        console.log(arts);
        this.artists = arts;
        this.erreur = '';
      },
      error: (err) => {
        console.error(err);
        this.erreur = "Impossible de joindre le back-end. Vérifie qu'il tourne (http://localhost:8080/api).";
      }
    });
  }

  supprimerArtist(a: Artist) {
    const conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.artistService.supprimerArtist(a.id!).subscribe(() => {
        console.log('artiste supprimé');
        this.chargerArtists();
      });
    }
  }
}
