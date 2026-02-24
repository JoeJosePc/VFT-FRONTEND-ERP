import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class loaderService {
  private readonly _pending$ = new BehaviorSubject<number>(0);
  readonly loading$ = this._pending$.pipe(
    map(n => n > 0),
    distinctUntilChanged()
  );
  show(): void {
    this._pending$.next(this._pending$.value + 1);
  }
  hide(): void {
    const next = Math.max(0, this._pending$.value - 1);
    this._pending$.next(next);
  }
  reset(): void {
    this._pending$.next(0);
  }

}
