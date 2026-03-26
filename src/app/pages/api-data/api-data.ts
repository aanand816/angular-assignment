import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgIf, NgFor, TitleCasePipe } from '@angular/common';
import { ApiService, Post } from '../../services/api';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [NgIf, NgFor, TitleCasePipe],
  templateUrl: './api-data.html',
  styleUrls: ['./api-data.css'],
})
export class ApiDataComponent implements OnInit {
  posts: Post[] = [];
  loading = true;
  error = '';

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.apiService.getPosts().subscribe({
      next: (data) => {
        this.posts = data.slice(0, 12);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Failed to load posts. Please try again.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}