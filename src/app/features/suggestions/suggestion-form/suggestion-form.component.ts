import { Component } from '@angular/core';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent {


  categories: string[] = [ 
    'Infrastructure et bâtiments', 
    'Technologie et services numériques', 
    'Restauration et cafétéria', 
    'Hygiène et environnement', 
    'Transport et mobilité', 
    'Activités et événements', 
    'Sécurité', 
    'Communication interne', 
    'Accessibilité', 
    'Autre' 
  ]; 


}
