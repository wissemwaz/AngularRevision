import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../service/suggestion.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent {

  suggestionDetails: Suggestion = new Suggestion();
  idSuggestion!: number

  constructor(private act : ActivatedRoute, private router : Router,private suggestionService: SuggestionService ) { }

  ngOnInit(): void {
    this.idSuggestion = this.act.snapshot.params['id']
    console.log(this.idSuggestion);
    this.suggestionService.getSuggestionById(this.idSuggestion).subscribe(data => {
      console.log(data);
      this.suggestionDetails = data;
    });
  }

  goBack(): void {
        this.router.navigate(['/suggestions']);
  }

}
