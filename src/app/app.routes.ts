import { Routes } from '@angular/router';
import { ArtistsComponent } from './artists/artists.component';
import { AddArtistComponent } from './add-artist/add-artist.component';
import { UpdateArtistComponent } from './update-artist/update-artist.component';

export const routes: Routes = [
  { path: 'artists', component: ArtistsComponent },
  { path: 'add-artist', component: AddArtistComponent },
  { path: 'updateArtist/:id', component: UpdateArtistComponent },
  { path: '', redirectTo: 'artists', pathMatch: 'full' }
];
