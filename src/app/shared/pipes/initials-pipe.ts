// FR : Importe le décorateur Pipe et l'interface PipeTransform depuis Angular. | EN: Imports the Pipe decorator and the PipeTransform interface from Angular.
import { Pipe, PipeTransform } from '@angular/core';

// FR : Déclare le pipe pur InitialsPipe, utilisable dans les templates avec la syntaxe | initials. | EN: Declares the pure InitialsPipe, usable in templates with the | initials syntax.
@Pipe({
  // FR : Nom du pipe utilisé dans les templates Angular. | EN: Pipe name used inside Angular templates.
  name: 'initials',
})
// FR : Classe du pipe qui transforme un nom complet en initiales. | EN: Pipe class transforming a full name into initials.
export class InitialsPipe implements PipeTransform {
  // FR : Transforme un nom complet en une ou deux initiales majuscules. | EN: Transforms a full name into one or two uppercase initials.
  transform(fullName: string | null | undefined): string {
    // FR : Retourne un point d'interrogation si le nom est absent ou vide. | EN: Returns a question mark when the name is missing or blank.
    if (!fullName?.trim()) {
      // FR : Repli lisible pour un avatar sans nom exploitable. | EN: Readable fallback for an avatar without a usable name.
      return '?';
    }
    // FR : Découpe le nom en mots, garde les deux premiers et prend leur première lettre. | EN: Splits the name into words, keeps the first two and takes their first letter.
    return fullName
      .trim() // FR : Supprime les espaces autour du nom. | EN: Removes spaces around the name.
      .split(/\s+/) // FR : Sépare le nom sur un ou plusieurs espaces. | EN: Splits the name on one or more spaces.
      .slice(0, 2) // FR : Limite le résultat à deux mots au maximum. | EN: Limits the result to two words at most.
      .map((part) => part[0]?.toUpperCase() ?? '') // FR : Récupère la première lettre de chaque mot en majuscule. | EN: Gets the first letter of each word in uppercase.
      .join(''); // FR : Assemble les initiales en une seule chaîne. | EN: Joins the initials into a single string.
  }
} // FR : Fin de la classe InitialsPipe. | EN: End of the InitialsPipe class.
