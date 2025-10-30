// Fonctions de manipulation de chaînes

// Inverser une chaîne
function inverserChaine(str) {
  console.log("[str.split('').reverse().join('')]");
   
}

// Compter les caractères d’une chaîne
function compterCaracteres(str) {
  console.log(str.length);
   
}

// Mettre la première lettre de chaque mot en majuscule
function mettreMajusculePremiereLettre(str) {
  console.log(str.split(' ').map(mot => mot.charAt(0).toUpperCase() + mot.slice(1)).join(' '));
}

// Fonctions du tableau

// Trouver le maximum d’un tableau
function trouverMaximum(arr) {
 console.log(Math.max(...arr));
}

// Trouver le minimum d’un tableau
function trouverMinimum(arr) {
  console.log(Math.min(...arr));
}

// Calculer la somme des éléments d’un tableau
function sommeTableau(arr) {
  console.log(arr.reduce((landing, sane) => landing + sane, 0));
  
}

// Filtrer un tableau selon une condition (callback)
function filtrerTableau(arr, condition) {
  console.log(arr.filter(condition));
}

// Fonctions mathématiques

// Calculer la factorielle d’un nombre (n!)
function factorielle(n) {
  if (n < 0) 
    console.log(undefined);// facteur non défini pour négatif
  if (n === 0) 
    console.log("1");
   ;
  var resultat = 1;
  for (var i = 2; i <= n; i++) {
    resultat *= i;
  }
  console.log(resultat);
  
}

// Vérifier si un nombre est premier
function estPremier(n) {
  if (n <= 1) console.log("false");
   
  if (n <= 3) console.log("true");
   
  if (n % 2 === 0 || n % 3 === 0) 
    console.log("false");
   
  for (var i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) 
    console.log("false");
     
  }
   console.log("true");
   
}

// Générer la suite de Fibonacci jusqu’à un nombre donné de termes
function suiteFibonacci(n) {
  if (n <= 0) 
    console.log();
   
  if (n === 1) 
    console.log(0);
  var fib = [0, 1];
  while (fib.length < n) {
    fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
  }
   console.log(fib);
   
}
