import { trigger, state, style, transition, animate } from '@angular/animations';

export const slideAnimation = trigger('slide', [
  state('workers', style({
    transform: 'translateX(0)',
    opacity: 1
  })),
  state('statistics', style({
    transform: 'translateX(-100%)',
    opacity: 0
  })),
  transition('workers <=> statistics', [
    animate('0.5s ease-in-out')
  ])
]);