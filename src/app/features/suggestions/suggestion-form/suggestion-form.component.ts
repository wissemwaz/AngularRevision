import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Suggestion } from '../../../models/suggestion';
import { ActivatedRoute, Router } from '@angular/router';
import { ListSuggestionComponent } from '../list-suggestion/list-suggestion.component';
import { SuggestionService } from '../../../service/suggestion.service';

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

  FormSuggestion = new FormGroup({
      title: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.pattern('^[A-Z][a-zA-Z]*$')
    ]),
    description : new FormControl('',[Validators.required,Validators.minLength(30)]),
    category : new FormControl('',[Validators.required]),
    date: new FormControl({ value: new Date(), disabled: true }),
    status: new FormControl({ value: 'en_attente', disabled: true })

  });




  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private suggestionService: SuggestionService
  ) {}

  


    onSubmit() {
  if (this.FormSuggestion.valid) {
    const formValue = this.FormSuggestion.getRawValue();

    const newSuggestion: Suggestion = {
      id: 100, // json-server will assign the real ID
      title: formValue.title ?? '', // fallback in case null
      description: formValue.description ?? '',
      category: formValue.category ?? '',
      date: formValue.date ?? new Date(),
      status: formValue.status ?? 'en_attente',
      nbLikes: 0 // initial number of likes
    };

    this.suggestionService.addSuggestion(newSuggestion).subscribe({
      next: (s) => {
        console.log('Nouvelle suggestion ajoutée :', s);
        this.router.navigate(['../'], { relativeTo: this.route });
      },
      error: (err) => console.error('Erreur lors de l\'ajout :', err)
    });
  }
}
  
  
  


  // username = new FormControl('',Validators.required)
  // pass = new FormControl('',Validators.required)

  // FormUser = new FormGroup({
  //   username : new FormControl('',[Validators.required,Validators.minLength(5)]),
  //   pass : new FormControl('',[Validators.required,Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')]),
  //   email : new FormControl('',[Validators.required,Validators.email]),
  //   phone : new FormControl('',[Validators.required,Validators.pattern("^[2459]\\d{7}$")]) 
  // })


}

