import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent {

  idSuggestion!: number

  constructor(private act : ActivatedRoute, private router : Router) { }

  ngOnInit(): void {
    this.idSuggestion = this.act.snapshot.params['id']
    console.log(this.idSuggestion);
  }

  goBack(): void {
        this.router.navigate(['/suggestions']);
  }

}
