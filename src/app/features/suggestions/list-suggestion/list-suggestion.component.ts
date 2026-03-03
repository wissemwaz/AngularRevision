
import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../service/suggestion.service';


@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent implements OnInit {

  findSuggestions: string = '';

  suggestionsFav : Suggestion[] = [];
  suggestions: Suggestion[] = [];

  constructor(private suggestionService: SuggestionService) { }

  ngOnInit() {
    this.suggestionService.getSuggestions().subscribe(data => {
      this.suggestions = data;
    });
  }

  deleteSuggestion(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette suggestion ?')) {
      this.suggestionService.deleteSuggestion(id).subscribe(() => {
        this.ngOnInit(); // Rafraîchir la liste après suppression
      });
    }
  }


  addLike(s: Suggestion) {
    s.nbLikes++;
    alert('Merci pour votre like !');
  }

  addFavorite(s: Suggestion) {
    if (!this.suggestionsFav.includes(s)) {
      this.suggestionsFav.push(s);
      console.log(this.suggestionsFav);
      alert('Suggestion ajoutée à vos favoris !');
    }
  }
}
