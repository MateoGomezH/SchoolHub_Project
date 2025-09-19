import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [NgFor],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  images = [
    'https://i.postimg.cc/zvJvKff5/art.png',
    'https://i.postimg.cc/QC0tbrB7/english.png',
    'https://i.postimg.cc/65pTQTSf/pe.jpg',
    'https://i.postimg.cc/Dfg8F1Cz/science.jpg'
  ];
}

