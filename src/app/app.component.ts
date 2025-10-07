import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaceSnapG1Component } from './face-snap-g1/face-snap-g1.component';
import { FaceSnap } from './models/face-snap.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FaceSnapG1Component],
  templateUrl: './app.component.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {
  faceSnaps: FaceSnap[] = [];

  ngOnInit() {
    this.faceSnaps = [
      new FaceSnap(
        'Archibald',
        'Mon meilleur ami depuis tout petit !',
        'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg',
        new Date(),
        0
      ),
      new FaceSnap(
        'La forêt',
        'Un paysage magnifique',
        'https://cdn.pixabay.com/photo/2015/06/19/21/24/avenue-815297_1280.jpg',
        new Date(),
        0
      ),
      new FaceSnap(
        'La mer',
        'Les vagues et le coucher de soleil',
        'https://cdn.pixabay.com/photo/2017/12/15/13/51/polynesia-3021072_1280.jpg',
        new Date(),
        0
      )
    ];
  }
}
