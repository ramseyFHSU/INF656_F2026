import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  signOut(): void {
    this.auth.signOut().subscribe({
      next: () => this.router.navigateByUrl('/sign-in'),
      error: () => {
        this.auth.clearCurrentUser();
        this.router.navigateByUrl('/sign-in');
      },
    });
  }
}
