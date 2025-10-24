/*
====================================================
🎯 CONTEXTE DU TP - EXERCICE DE REFACTO

Un ancien développeur (visiblement pressé... ou stagiaire 😬)
a rédigé ce code qui sépare les nombres pairs et impairs
d'un tableau, les trie, puis calcule leur moyenne.

Malheureusement, son code ne respecte AUCUNE bonne pratique :
- Noms de variables illisibles
- Répétition de code
- Mauvaise indentation
- Aucune gestion d’erreurs
- Aucun retour de valeur propre
- Logique difficile à comprendre
- Utilisation abusive des boucles imbriquées
- Code non commenté et peu maintenable

🧩 VOTRE MISSION :
1. Comprendre ce que fait ce code (bon courage).
2. Le **réécrire de manière propre, claire et optimisée** :
   - Variables bien nommées
   - Utilisation de `const` / `let`
   - Fonctions séparées pour chaque tâche (tri, calcul, affichage, etc.)
   - Utiliser les méthodes natives JavaScript (`filter`, `sort`, `reduce`, etc.)
   - Retourner un objet ou une structure propre au lieu de `console.log` bruts

💀 Bonus : rendre le code suffisamment clair pour qu’un autre étudiant puisse
le lire et le comprendre en moins de 30 secondes.
====================================================
*/

function seperateEvenAndOdds(array) {

let odds = []
let even = []
let averageEven = ""
let averageOdds = ""
let totalEven = 0
let totalOdds = 0


   for(const ELEM of array ) {
      if (ELEM % 2 == 0) {
         even.push(ELEM)
      } else {
         odds.push(ELEM)
      }
   }
   
   for(const ELEM of even) {
      totalEven += ELEM
      averageEven = totalEven / even.length
   }

   for (const ELEM of odds) {
      totalOdds += ELEM 
      averageOdds = totalOdds / odds.length

   }

   return {
      evenNumbers: even,
      oddNumbers: odds,
      MoyPair: averageEven,
      MoyImpair: averageOdds
          }

}



function main() {

return seperateEvenAndOdds([9,3,5,2,8,10,1,4,7])

}

console.log(main())