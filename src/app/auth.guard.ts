



import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const username = sessionStorage.getItem('username');
    if (username) {
      // User is logged in, allow access
      return true;
    } else {
      // User is not logged in, redirect to login
      this.router.navigate(['/login']);
      return false;
    }
  }
}
