var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-preface",
  "level": "1",
  "url": "front-preface.html",
  "type": "Préface",
  "number": "",
  "title": "Préface",
  "body": " Ces notes consistent en les exercices corrigés du cours d' Algèbre commutative et introduction à la géométrie algébrique délivré par Jean-François Dat . Elles sont destinées aux étudiant·e·s du module UM4MA303 de Sorbonne Université.  Je remercie vivement les étudiant·e·s qui m'ont signalé des erreurs dans ces notes, et particulièrement Sacha Le Bot-Bernard, Jules Renaud et Jin Man.  Les travaux dirigés sont dispensés chaque lundi de 13h45 à 15h45 et chaque jeudi de 16h00 à 18h00 au premier semestre de l'année universitaire 2026\/2027.  "
},
{
  "id": "sec-exercices-factorisation",
  "level": "1",
  "url": "sec-exercices-factorisation.html",
  "type": "Section",
  "number": "1.1",
  "title": "Anneaux d’entiers algébriques",
  "body": " Anneaux d'entiers algébriques   Éléments associés, irréductibles et premiers    Deux éléments sont associés s'il existe tel que .    Un élément est irréductible s'il est non nul, non inversible, et si toute égalité , avec , entraîne que ou est inversible.    Un élément est premier s'il est non nul, non inversible, et si, pour tous ,       Propriété de factorisation et anneau factoriel    L'anneau  admet la propriété de factorisation si tout élément non nul et non inversible de s'écrit comme un produit fini d'éléments irréductibles :     L'anneau est factoriel s'il admet la propriété de factorisation et si cette factorisation est unique à l'ordre des facteurs et à association près. Autrement dit, si   avec tous les et irréductibles, alors et il existe une permutation de telle que et soient associés pour tout .      Anneau principal  L'anneau est principal si tout idéal de est engendré par un seul élément : il existe tel que     Stathme et anneau euclidien  Un stathme euclidien sur est une application telle que, pour tous et , il existe vérifiant   L'anneau est euclidien s'il admet un tel stathme. Les éléments et sont respectivement un quotient et un reste de la division de par ; leur unicité n'est pas exigée.    Euclidien implique principal, qui implique factoriel, et admet la propriété de factorisation.   Inclusions entre classes d'anneaux intègres.   Euclidiens inclus dans principaux, inclus dans factoriels, inclus dans atomiques.   Quatre rectangles emboîtés représentent, du plus petit au plus grand, les anneaux euclidiens, principaux, factoriels, puis les anneaux admettant la propriété de factorisation.      Ces inclusions sont strictes en général. L'anneau est principal mais non euclidien ; , pour un corps, est factoriel mais non principal ; admet la propriété de factorisation mais n'est pas factoriel.    Mes premiers anneaux euclidiens     Montrer que est euclidien.    Soit un corps. Montrer que est euclidien.    Montrer que l'anneau est euclidien de stathme .    Montrer que l'anneau est euclidien.        On montre que la valeur absolue est un stathme pour en utilisant la division euclidienne classique.    On montre que le degré est un stathme pour . Soit un polynôme non nul de que l'on suppose unitaire sans perte de généralité. Soit . On montre par récurrence sur qu'il existe tels que Si , alors soit et on prend et , soit et on prend et .  Si , alors soit et on prend et , soit . Dans ce dernier cas, on écrit comme où et on applique l'hypothèse de récurrence à pour en déduire l'existence de tels que On pose alors et pour en déduire avec ou .    Soit non nul et soit . Le quotient est un nombre complexe, et l'on note et sa partie réelle et sa partie imaginaire. Tout nombre réel se décompose de manière unique comme la somme d'un entier et d'un nombre réel ; on applique ce fait à et pour obtenir avec et de norme . On pose et l'on obtient avec .    On procède de manière analogue à l'exercice précédent, en utilisant le stathme . Cette fois-ci, on décompose la partie imaginaire de comme la somme d'un élément de et d'un élément de .       Caractérisation d'Euler-Gauss   Soit un anneau (commutatif, unitaire) intègre.    Montrer que tout élément premier est irréductible.    Soit un anneau qui vérifie la propriété de factorisation. Montrer que est factoriel si et seulement si tout élément irréductible est premier.        Soit premier et supposons que avec . Alors , donc ou . Supposons que , alors il existe tel que . On obtient alors par intégrité Ainsi, est inversible et est irréductible.    Supposons que est factoriel et soit irréductible. Soit tels que et soit tel que . Comme est factoriel, on peut écrire , et avec tous les irréductibles. On obtient alors Par unicité de la factorisation, il existe un tel que et soient associés. Ainsi, ou , et est premier.  Réciproquement, supposons que tout élément irréductible est premier. Soit non nul et non inversible. Comme admet la propriété de factorisation, on peut écrire avec tous les irréductibles. Si l'on a une autre factorisation , alors . Comme est premier, il divise un des , disons . Par irréductibilité, ils sont associés et l'on peut simplifier pour obtenir On conclut par récurrence sur le nombre de facteurs.       Déterminer les irréductibles     Quels sont les éléments irréductibles de ?    Quels sont les irréductibles de ? De ?        Les éléments irréductibles de sont les nombres premiers et leurs opposés.    Les éléments irréductibles de sont les polynômes de degré 1. Les éléments irréductibles de sont les polynômes de degré 1 et les polynômes quadratiques à discriminant strictement négatif.           Irréducitbles de   On considère l'anneau équippé de l'application .    Montrer que .    Soit un nombre premier.    Si s'écrit sous la forme avec entiers, montrer qu'il existe un irréductible tel que .    Si n'est pas de cette forme, montrer que est irréductible dans .      Soit un irréductible de . Montrer que vérifie soit pour un nombre premier , soit est associé à un nombre premier. En déduire qu'un ensemble de représentants des classes d'associés d'éléments irréductibles de est donné par         Si , il existe tel que . En appliquant , on obtient . Comme , on a . Réciproquement, si , alors et donc est inversible d'inverse . Enfin, les éléments de norme sont et .    Si , on pose . Alors et il suffit de montrer que est irréductible. Si avec , on a et donc . Comme est premier, on a ou , et donc ou est inversible.  Supposons que n'est pas de cette forme, et qu'il n'est pas irréductible. Alors on peut écrire avec . On a et donc . Mais alors avec , ce qui contredit l'hypothèse.    Soit irréductible et factorisons sa norme en produit de nombres premiers. Comme , divise sa norme et, puisqu'il est premier ( est factoriel), il divise l'un des . La relation de division étant stable par conjugué, on a que est irréductible et divise . Or un irréductible ne peut pas diviser deux nombres premiers, car alors il diviserait leur pgcd qui vaut . La propriété d'unique factorisation donne alors , et l'on note , .  On a donc montré que . Enfin, soit est de la forme et ce qui implique et, quitte à remplacer par son conjugué à unité près, par propriété d'unique factorisation. Soit n'est pas de cette forme et est irréductible; auquel cas est associé à par propriété d'unique factorisation.  On en déduit ql'ensemble de représentants. On a isolé car c'est le seul irréductible associé à son conjugué : .       Nombres premiers de la forme  Un théorème de Fermat affirme que les nombres premiers de la forme sont exactement et les nombres premiers congrus à modulo .    Les nombres premiers de Gauss  La figure suivante représente la répartition des irréductibles (aka nombres premiers de Gauss) dans le plan complexe.   Répartition des nombres premiers de Gauss. Image de Truejackster, domaine public, Wikimedia Commons .      Quelques factorisations dans   Factoriser les nombres suivants dans :     ;     ;     ;     .        On écrit avec et irréductibles dans car ils ne sont pas de la forme ( ). C'est donc sa décomposition en irréductibles.    On écrit avec et irréductibles dans (car de norme première). C'est donc sa décomposition en irréductibles.    On commence par factoriser la norme de (puis, on utilise que tout nombre divise sa norme). Comme et que se décompose en , et on obtient ainsi que divise . En particulier, la factorisation de en irréducibles est de la forme avec une unité et deux entiers positfs tels que .  Si et sont simultanément non nuls, alors serait divisible par , ce qui est absurde. Ainsi, l'un des deux entiers est nul et il reste à déterminer lequel de divise . Pour cela, rien de mieux que de calculer le quotient qui n'est visiblement pas dans . Ainsi, est associé à ; on vérifie qu'en effet:     Comme , on trouve .       Irréducitbles de   Déterminer les éléments irréductibles de .    On suit la méthode précédente. On introduit et on commence par montrer que . On montre ensuite qu'un irréductible de vérifie soit pour un nombre premier qui est pas de la forme , soit est associé à un nombre premier qui n'est pas de cette forme. On en déduit un ensemble de représentants :      n'est pas factoriel   À partir de la relation montrer que l'anneau n'est pas factoriel.    On considère l'application multiplicative donnée par . On vérifie facilement qu'un élément est une unité si et seulement si .  De cette observation, on en déduit que est irréductible : en effet si avec , on a et donc . Comme n'est pas de la forme avec , on ne peut pas avoir , et donc l'un des deux facteurs est une unité.  Si était factoriel, alors en tant qu'irréductible serait aussi premier, et donc divise soit soit ; mais il ne divise aucun des deux car la relation de divisibilité dans implique et en comparant parties réelle et imaginaire.     Résolution d'une équation diophantienne   On se propose de montrer que les seules solutions de l'équation sont .    Montrer que et sont impairs.    Montrer que et sont premiers entre eux dans .    En déduire que est un cube dans et conclure.        En réduisant la relation modulo , on trouve que et ont la même parité. S'ils étaient pairs, alors on aurait ce qui est absurde.    Plus généralement, et sont premiers entre eux dans car sinon un nombre premier vérifierait ce qui est absurde. En particulier, on peut trouver une relation de Bezout entre et .  Par l'absurde, supposons l'existence d'un élement irréductible qui divise et . En particulier divise leur somme et leur produit , puis il divise par primalité. Il divise donc la relation de Bezout choisie, donc est inversible ce qui est absurde.    On décompose les éléments et en produit d'éléments irréductibles; ces irréductibles sont distincts d'après la question précédente. Mais leur produit est dont la décomposition en irréductible ne fait intervenir que des exposants multiples de . On en déduit que vérifie la même propriété et donc que c'est un cube.  On écrit alors avec et on en déduit et . On en déduit que et . On obtient alors les solutions qui donnent les solutions .       Résoudre Fermat  Il y eu des tentatives de résolution de Fermat par ces méthodes. En effet, si avec , alors on a la factorisation où est une racine primitive -ième de l'unité. On peut ainsi espérer comparer les factorisations et tomber sur une contradiction.  Cependant, cette technique ne se généralise pas facilement car les anneaux ne sont pas factoriels en général. Le plus petit entier tel que n'est pas factoriel est .   "
},
{
  "id": "sec-exercices-factorisation-2",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-2",
  "type": "Rappel",
  "number": "1.1.1",
  "title": "Éléments associés, irréductibles et premiers.",
  "body": " Éléments associés, irréductibles et premiers    Deux éléments sont associés s'il existe tel que .    Un élément est irréductible s'il est non nul, non inversible, et si toute égalité , avec , entraîne que ou est inversible.    Un élément est premier s'il est non nul, non inversible, et si, pour tous ,     "
},
{
  "id": "sec-exercices-factorisation-3",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-3",
  "type": "Rappel",
  "number": "1.1.2",
  "title": "Propriété de factorisation et anneau factoriel.",
  "body": " Propriété de factorisation et anneau factoriel    L'anneau  admet la propriété de factorisation si tout élément non nul et non inversible de s'écrit comme un produit fini d'éléments irréductibles :     L'anneau est factoriel s'il admet la propriété de factorisation et si cette factorisation est unique à l'ordre des facteurs et à association près. Autrement dit, si   avec tous les et irréductibles, alors et il existe une permutation de telle que et soient associés pour tout .    "
},
{
  "id": "sec-exercices-factorisation-4",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-4",
  "type": "Rappel",
  "number": "1.1.3",
  "title": "Anneau principal.",
  "body": " Anneau principal  L'anneau est principal si tout idéal de est engendré par un seul élément : il existe tel que   "
},
{
  "id": "sec-exercices-factorisation-5",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-5",
  "type": "Rappel",
  "number": "1.1.4",
  "title": "Stathme et anneau euclidien.",
  "body": " Stathme et anneau euclidien  Un stathme euclidien sur est une application telle que, pour tous et , il existe vérifiant   L'anneau est euclidien s'il admet un tel stathme. Les éléments et sont respectivement un quotient et un reste de la division de par ; leur unicité n'est pas exigée.  "
},
{
  "id": "sec-exercices-factorisation-6",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-6",
  "type": "Rappel",
  "number": "1.1.5",
  "title": "Euclidien implique principal, qui implique factoriel, et admet la propriété de factorisation..",
  "body": " Euclidien implique principal, qui implique factoriel, et admet la propriété de factorisation.   Inclusions entre classes d'anneaux intègres.   Euclidiens inclus dans principaux, inclus dans factoriels, inclus dans atomiques.   Quatre rectangles emboîtés représentent, du plus petit au plus grand, les anneaux euclidiens, principaux, factoriels, puis les anneaux admettant la propriété de factorisation.      Ces inclusions sont strictes en général. L'anneau est principal mais non euclidien ; , pour un corps, est factoriel mais non principal ; admet la propriété de factorisation mais n'est pas factoriel.  "
},
{
  "id": "ex-euclidien-Z",
  "level": "2",
  "url": "sec-exercices-factorisation.html#ex-euclidien-Z",
  "type": "Exercice",
  "number": "1.1.1",
  "title": "Mes premiers anneaux euclidiens.",
  "body": " Mes premiers anneaux euclidiens     Montrer que est euclidien.    Soit un corps. Montrer que est euclidien.    Montrer que l'anneau est euclidien de stathme .    Montrer que l'anneau est euclidien.        On montre que la valeur absolue est un stathme pour en utilisant la division euclidienne classique.    On montre que le degré est un stathme pour . Soit un polynôme non nul de que l'on suppose unitaire sans perte de généralité. Soit . On montre par récurrence sur qu'il existe tels que Si , alors soit et on prend et , soit et on prend et .  Si , alors soit et on prend et , soit . Dans ce dernier cas, on écrit comme où et on applique l'hypothèse de récurrence à pour en déduire l'existence de tels que On pose alors et pour en déduire avec ou .    Soit non nul et soit . Le quotient est un nombre complexe, et l'on note et sa partie réelle et sa partie imaginaire. Tout nombre réel se décompose de manière unique comme la somme d'un entier et d'un nombre réel ; on applique ce fait à et pour obtenir avec et de norme . On pose et l'on obtient avec .    On procède de manière analogue à l'exercice précédent, en utilisant le stathme . Cette fois-ci, on décompose la partie imaginaire de comme la somme d'un élément de et d'un élément de .     "
},
{
  "id": "sec-exercices-factorisation-8",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-8",
  "type": "Exercice",
  "number": "1.1.2",
  "title": "Caractérisation d’Euler-Gauss.",
  "body": " Caractérisation d'Euler-Gauss   Soit un anneau (commutatif, unitaire) intègre.    Montrer que tout élément premier est irréductible.    Soit un anneau qui vérifie la propriété de factorisation. Montrer que est factoriel si et seulement si tout élément irréductible est premier.        Soit premier et supposons que avec . Alors , donc ou . Supposons que , alors il existe tel que . On obtient alors par intégrité Ainsi, est inversible et est irréductible.    Supposons que est factoriel et soit irréductible. Soit tels que et soit tel que . Comme est factoriel, on peut écrire , et avec tous les irréductibles. On obtient alors Par unicité de la factorisation, il existe un tel que et soient associés. Ainsi, ou , et est premier.  Réciproquement, supposons que tout élément irréductible est premier. Soit non nul et non inversible. Comme admet la propriété de factorisation, on peut écrire avec tous les irréductibles. Si l'on a une autre factorisation , alors . Comme est premier, il divise un des , disons . Par irréductibilité, ils sont associés et l'on peut simplifier pour obtenir On conclut par récurrence sur le nombre de facteurs.     "
},
{
  "id": "sec-exercices-factorisation-9",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-9",
  "type": "Exercice",
  "number": "1.1.3",
  "title": "Déterminer les irréductibles.",
  "body": " Déterminer les irréductibles     Quels sont les éléments irréductibles de ?    Quels sont les irréductibles de ? De ?        Les éléments irréductibles de sont les nombres premiers et leurs opposés.    Les éléments irréductibles de sont les polynômes de degré 1. Les éléments irréductibles de sont les polynômes de degré 1 et les polynômes quadratiques à discriminant strictement négatif.         "
},
{
  "id": "sec-exercices-factorisation-10",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-10",
  "type": "Exercice",
  "number": "1.1.4",
  "title": "Irréducitbles de <span class=\"process-math\">\\(\\mathbb{Z}[i]\\)<\/span>.",
  "body": " Irréducitbles de   On considère l'anneau équippé de l'application .    Montrer que .    Soit un nombre premier.    Si s'écrit sous la forme avec entiers, montrer qu'il existe un irréductible tel que .    Si n'est pas de cette forme, montrer que est irréductible dans .      Soit un irréductible de . Montrer que vérifie soit pour un nombre premier , soit est associé à un nombre premier. En déduire qu'un ensemble de représentants des classes d'associés d'éléments irréductibles de est donné par         Si , il existe tel que . En appliquant , on obtient . Comme , on a . Réciproquement, si , alors et donc est inversible d'inverse . Enfin, les éléments de norme sont et .    Si , on pose . Alors et il suffit de montrer que est irréductible. Si avec , on a et donc . Comme est premier, on a ou , et donc ou est inversible.  Supposons que n'est pas de cette forme, et qu'il n'est pas irréductible. Alors on peut écrire avec . On a et donc . Mais alors avec , ce qui contredit l'hypothèse.    Soit irréductible et factorisons sa norme en produit de nombres premiers. Comme , divise sa norme et, puisqu'il est premier ( est factoriel), il divise l'un des . La relation de division étant stable par conjugué, on a que est irréductible et divise . Or un irréductible ne peut pas diviser deux nombres premiers, car alors il diviserait leur pgcd qui vaut . La propriété d'unique factorisation donne alors , et l'on note , .  On a donc montré que . Enfin, soit est de la forme et ce qui implique et, quitte à remplacer par son conjugué à unité près, par propriété d'unique factorisation. Soit n'est pas de cette forme et est irréductible; auquel cas est associé à par propriété d'unique factorisation.  On en déduit ql'ensemble de représentants. On a isolé car c'est le seul irréductible associé à son conjugué : .     "
},
{
  "id": "sec-exercices-factorisation-11",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-11",
  "type": "Remarque",
  "number": "1.1.7",
  "title": "Nombres premiers de la forme <span class=\"process-math\">\\(a^2+b^2\\)<\/span>.",
  "body": " Nombres premiers de la forme  Un théorème de Fermat affirme que les nombres premiers de la forme sont exactement et les nombres premiers congrus à modulo .  "
},
{
  "id": "sec-exercices-factorisation-12",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-12",
  "type": "Remarque",
  "number": "1.1.8",
  "title": "Les nombres premiers de Gauss.",
  "body": " Les nombres premiers de Gauss  La figure suivante représente la répartition des irréductibles (aka nombres premiers de Gauss) dans le plan complexe.   Répartition des nombres premiers de Gauss. Image de Truejackster, domaine public, Wikimedia Commons .    "
},
{
  "id": "sec-exercices-factorisation-13",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-13",
  "type": "Exercice",
  "number": "1.1.5",
  "title": "Quelques factorisations dans <span class=\"process-math\">\\(\\mathbb{Z}[i]\\)<\/span>.",
  "body": " Quelques factorisations dans   Factoriser les nombres suivants dans :     ;     ;     ;     .        On écrit avec et irréductibles dans car ils ne sont pas de la forme ( ). C'est donc sa décomposition en irréductibles.    On écrit avec et irréductibles dans (car de norme première). C'est donc sa décomposition en irréductibles.    On commence par factoriser la norme de (puis, on utilise que tout nombre divise sa norme). Comme et que se décompose en , et on obtient ainsi que divise . En particulier, la factorisation de en irréducibles est de la forme avec une unité et deux entiers positfs tels que .  Si et sont simultanément non nuls, alors serait divisible par , ce qui est absurde. Ainsi, l'un des deux entiers est nul et il reste à déterminer lequel de divise . Pour cela, rien de mieux que de calculer le quotient qui n'est visiblement pas dans . Ainsi, est associé à ; on vérifie qu'en effet:     Comme , on trouve .     "
},
{
  "id": "sec-exercices-factorisation-14",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-14",
  "type": "Exercice",
  "number": "1.1.6",
  "title": "Irréducitbles de <span class=\"process-math\">\\(\\mathbb{Z}[i\\sqrt{2}]\\)<\/span>.",
  "body": " Irréducitbles de   Déterminer les éléments irréductibles de .    On suit la méthode précédente. On introduit et on commence par montrer que . On montre ensuite qu'un irréductible de vérifie soit pour un nombre premier qui est pas de la forme , soit est associé à un nombre premier qui n'est pas de cette forme. On en déduit un ensemble de représentants :    "
},
{
  "id": "ex-factorisation-non-factorialite-racine-moins-cinq",
  "level": "2",
  "url": "sec-exercices-factorisation.html#ex-factorisation-non-factorialite-racine-moins-cinq",
  "type": "Exercice",
  "number": "1.1.7",
  "title": "<span class=\"process-math\">\\(\\mathbb{Z}[i\\sqrt{5}]\\)<\/span> n’est pas factoriel.",
  "body": " n'est pas factoriel   À partir de la relation montrer que l'anneau n'est pas factoriel.    On considère l'application multiplicative donnée par . On vérifie facilement qu'un élément est une unité si et seulement si .  De cette observation, on en déduit que est irréductible : en effet si avec , on a et donc . Comme n'est pas de la forme avec , on ne peut pas avoir , et donc l'un des deux facteurs est une unité.  Si était factoriel, alors en tant qu'irréductible serait aussi premier, et donc divise soit soit ; mais il ne divise aucun des deux car la relation de divisibilité dans implique et en comparant parties réelle et imaginaire.   "
},
{
  "id": "sec-exercices-factorisation-16",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-16",
  "type": "Exercice",
  "number": "1.1.8",
  "title": "Résolution d’une équation diophantienne.",
  "body": " Résolution d'une équation diophantienne   On se propose de montrer que les seules solutions de l'équation sont .    Montrer que et sont impairs.    Montrer que et sont premiers entre eux dans .    En déduire que est un cube dans et conclure.        En réduisant la relation modulo , on trouve que et ont la même parité. S'ils étaient pairs, alors on aurait ce qui est absurde.    Plus généralement, et sont premiers entre eux dans car sinon un nombre premier vérifierait ce qui est absurde. En particulier, on peut trouver une relation de Bezout entre et .  Par l'absurde, supposons l'existence d'un élement irréductible qui divise et . En particulier divise leur somme et leur produit , puis il divise par primalité. Il divise donc la relation de Bezout choisie, donc est inversible ce qui est absurde.    On décompose les éléments et en produit d'éléments irréductibles; ces irréductibles sont distincts d'après la question précédente. Mais leur produit est dont la décomposition en irréductible ne fait intervenir que des exposants multiples de . On en déduit que vérifie la même propriété et donc que c'est un cube.  On écrit alors avec et on en déduit et . On en déduit que et . On obtient alors les solutions qui donnent les solutions .     "
},
{
  "id": "sec-exercices-factorisation-17",
  "level": "2",
  "url": "sec-exercices-factorisation.html#sec-exercices-factorisation-17",
  "type": "Remarque",
  "number": "1.1.10",
  "title": "Résoudre Fermat.",
  "body": " Résoudre Fermat  Il y eu des tentatives de résolution de Fermat par ces méthodes. En effet, si avec , alors on a la factorisation où est une racine primitive -ième de l'unité. On peut ainsi espérer comparer les factorisations et tomber sur une contradiction.  Cependant, cette technique ne se généralise pas facilement car les anneaux ne sont pas factoriels en général. Le plus petit entier tel que n'est pas factoriel est .  "
},
{
  "id": "sec-exercices-geo-alg",
  "level": "1",
  "url": "sec-exercices-geo-alg.html",
  "type": "Section",
  "number": "1.2",
  "title": "Anneaux de la géométrie algébrique classique",
  "body": " Anneaux de la géométrie algébrique classique   Ensemble algébrique  Un sous-ensemble est dit algébrique s'il existe des polynômes de tels que corresponde à l'ensemble des zéros communs de ; i.e.     On s'intéresse l'application :   On utilisera que tout idéal de est de type fini, c-à-d engendré par un nombre fini d'élements.   Propriétés de     Montrer que l'application est bien définie; i.e. que est un ensemble algébrique pour tout idéal .    Qu'est-ce que et ? Montrer que si alors .    Décrire dans le cas et en déduire que n'est pas bijective en général.    Montrer que .    Montrer que .        On sait que est engendré par un nombre fini de polynômes, mettons . On prétend que L'inclusion est claire car les sont des éléments de . Pour l'inclusion réciproque, soit dans l'ensemble droite et soit . Comme est engendré par les , il existe des polynômes tels que . En particulier, et donc .    Le polynôme nul s'annule partout et donc . Le polynôme constant égal à ne s'annule nul part, et donc . Si , alors un zéro commun à l'ensemble des polynômes de est en particulier un zéro commun aux polynômes de , et donc .    Dans le cas l'anneau est principal. En particulier tout idéal est engendré par un unique polynôme unitaire. devient l'application qui à un polynôme unitaire associe le sous-ensemble fini de ses racines complexes.  On remarque par exemple que , et donc n'est pas bijective.    Comme et , l'inclusion est claire. Réciproquement, si , alors pour tout et . Par définition tout élément s'écrit comme , et , et donc     Comme et , on a et donc .  Comme , on a aussi .  Reste à montrer que . Soit donc et supposons par l'absurde qu'il n'appartient pas à . Il existe alors et tels que et . En particulier ; contradiction.       Topologie  Soit un ensemble et une famille de sous-ensembles de . On rappelle que est appelée topologie sur X et les élements de les ouverts de X si     et appartiennent à ;    Toute union quelconque d'élements de est dans ;    Toute intersection finie d'éléments de est dans .    On appelle alors fermé de un sous-ensemble dont le complémentaire appartient à .    Topologie de Zariski   Montrer qu'il existe une unique topologie sur dont les fermés sont les sous-ensembles algébriques.    Soit le sous-ensemble des parties de dont le complémentaire est un sous-ensemble algébrique; c'est l'unique candidat à une topologie vérifiant le critère de l'énoncé. Comme et sont algébriques, leur complémentaire et sont dans . Soit une famille d'éléments de indexée par un ensemble . Pour , Soit un idéal tel que soit le complémentaire de . Alors le complémentaire est . Soit le plus petit idéal de qui contient les . Alors on vérifie que qui, en particulier, est un sous-ensemble algébrique. En effet, pour tout on a , puis d'où l'inclusion . Pour l'inclusion réciproque, soit dans l'intersection des et soit . Comme peut être alternativement décrit comme l'union des idéaux engendrés par des sous-familles finies de (pourquoi ?), il existe un sous-ensemble fini et pour tout tels que . Ainsi et donc .  Enfin, comme les sous-ensembles algébriques sont stables par unions finies, est stable par intersection finie.    On étudie ensuite la réciproque partielle :    Propriétés de     Montrer que est bien définie; i.e que est un idéal de .    Soit un sous-ensemble de . Montrer que avec égalité si et seulement si est un sous-ensemble algébrique.    Soit un idéal de . Montrer que . Est-ce qu'il y a toujours égalité ?    Soient deux sous-ensembles de . Montrer que .    Montrer que .        L'addition de deux polynômes s'annulant sur ou la multiplication de deux polynômes dont l'un s'annule sur s'annulent encore sur .    Par définition, est l'ensemble des zéros communs aux polynômes qui s'annulent sur . L'inclusion est donc claire.  Si est algébrique, e.g. ensemble des zéros communs de polynômes , alors . De plus, si , alors pour tout , et en particulier c'est le cas pour . Ainsi .  Si n'est pas algébrique alors car ce dernier l'est.     correspond à l'ensemble des fonctions qui s'annulent là où s'annulent les éléments de . Tautologiquement, .    Une fonction (polynômiale) s'annule sur et sur si et seulement si elle s'annule sur . Autrement dit, .    Soit . Alors on peut écrire avec et . Pour , on a car , et donc . Ainsi .       Idéal radical  Soit un anneau (commutatif, unitaire) et un idéal de . On appelle raidcal de l'idéal L'idéal est dit radiciel si l'inclusion est une égalité.    Propriétés du radical     Montrer que est bien un idéal de .    Soit un anneau factoriel, des irréductibles deux à deux non associés de et des entiers strictement positifs. Calculer le radical de l'idéal principal .    Soit un sous-ensemble de . Montrer que est un idéal radiciel.        Soient et soit deux entiers positifs tels que . Par le binôme de Newton, Or pour et pour . Pour avoir , il reste donc à choisir tel que pour tout soit soit ; par exemple convient. Enfin, si et , alors , d'où .    On va montrer que . Pour on a ce qui montre l'inclusion . Réciproquement, soit et un entier positif tel que . Il existe donc pour lequel En particulier divise et donc par la propriété d'unique factorisation. Toujours par cette dernière, divise et donc .    Soit tel que pour un entier . En particulier, pour tout on a et donc . Ainsi , et donc .       Nullstelensatz  L'application induit une bijection d'inverse entre les sous-ensembles algébriques de et les idéaux réduits de .    Fermé irréductible  Soit un espace topologique et un fermé non vide de . On dit que est irréductible si, pour toute décomposition avec des fermés de , alors ou .    Variétés irréductibles   Soit un sous-ensemble algébrique.    Montrer que est irréductible si et seulement si est premier.    Montrer que est un singleton si et seulement si est maximal.        Supposons irréductible. Soient deux polynômes dont le produit s'annule sur ; c-à-d . Comme est non vide, est un idéal propre. On a alors et donc s'écrit que la réunion de et . Comme est irréductible, soit soit de sorte que soit soit s'annule sur ; c-à-d ou , et donc est premier.  Réciproquement, supposons premier et écrivons comme la réunion de deux sous-ensembles algébriques. Si ces sous-ensembles sont propres, alors on peut trouver qui s'annule sur mais pas sur tout et qui s'annule sur mais pas sur tout . Autrement dit mais , contredisant la primalité de .    Si est un singleton, alors est le noyau de l'application , d'évaluation en . Cette application est surjective, donc d'après le théorème d'isomorphisme est un corps. En particulier, est maximal.  Réciproquement supposons maximal. En particulier est non vide car . Soit . De la décroissance de on déduit que l'idéal contient . Cet idéal n'est pas car autrement le polynôme constant s'annulerait en . Comme est maximal on trouve Soit . Les polynômes s'annulent en par l'égalité ci-dessus d'où puis . Ainsi .       n'est pas principal   Montrer que l'idéal de n'est pas principal.    Supposons principal de générateur . Alors divise , d'où , et de même . Autrement dit est une constante non nulle. Mais une relation comme donnerait que s'annule en , une contradiction.    "
},
{
  "id": "sec-exercices-geo-alg-2",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-2",
  "type": "Rappel",
  "number": "1.2.1",
  "title": "Ensemble algébrique.",
  "body": " Ensemble algébrique  Un sous-ensemble est dit algébrique s'il existe des polynômes de tels que corresponde à l'ensemble des zéros communs de ; i.e.    "
},
{
  "id": "sec-exercices-geo-alg-6",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-6",
  "type": "Exercice",
  "number": "1.2.1",
  "title": "Propriétés de <span class=\"process-math\">\\(V\\)<\/span>.",
  "body": " Propriétés de     Montrer que l'application est bien définie; i.e. que est un ensemble algébrique pour tout idéal .    Qu'est-ce que et ? Montrer que si alors .    Décrire dans le cas et en déduire que n'est pas bijective en général.    Montrer que .    Montrer que .        On sait que est engendré par un nombre fini de polynômes, mettons . On prétend que L'inclusion est claire car les sont des éléments de . Pour l'inclusion réciproque, soit dans l'ensemble droite et soit . Comme est engendré par les , il existe des polynômes tels que . En particulier, et donc .    Le polynôme nul s'annule partout et donc . Le polynôme constant égal à ne s'annule nul part, et donc . Si , alors un zéro commun à l'ensemble des polynômes de est en particulier un zéro commun aux polynômes de , et donc .    Dans le cas l'anneau est principal. En particulier tout idéal est engendré par un unique polynôme unitaire. devient l'application qui à un polynôme unitaire associe le sous-ensemble fini de ses racines complexes.  On remarque par exemple que , et donc n'est pas bijective.    Comme et , l'inclusion est claire. Réciproquement, si , alors pour tout et . Par définition tout élément s'écrit comme , et , et donc     Comme et , on a et donc .  Comme , on a aussi .  Reste à montrer que . Soit donc et supposons par l'absurde qu'il n'appartient pas à . Il existe alors et tels que et . En particulier ; contradiction.     "
},
{
  "id": "sec-exercices-geo-alg-7",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-7",
  "type": "Rappel",
  "number": "1.2.2",
  "title": "Topologie.",
  "body": " Topologie  Soit un ensemble et une famille de sous-ensembles de . On rappelle que est appelée topologie sur X et les élements de les ouverts de X si     et appartiennent à ;    Toute union quelconque d'élements de est dans ;    Toute intersection finie d'éléments de est dans .    On appelle alors fermé de un sous-ensemble dont le complémentaire appartient à .  "
},
{
  "id": "sec-exercices-geo-alg-8",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-8",
  "type": "Exercice",
  "number": "1.2.2",
  "title": "Topologie de Zariski.",
  "body": " Topologie de Zariski   Montrer qu'il existe une unique topologie sur dont les fermés sont les sous-ensembles algébriques.    Soit le sous-ensemble des parties de dont le complémentaire est un sous-ensemble algébrique; c'est l'unique candidat à une topologie vérifiant le critère de l'énoncé. Comme et sont algébriques, leur complémentaire et sont dans . Soit une famille d'éléments de indexée par un ensemble . Pour , Soit un idéal tel que soit le complémentaire de . Alors le complémentaire est . Soit le plus petit idéal de qui contient les . Alors on vérifie que qui, en particulier, est un sous-ensemble algébrique. En effet, pour tout on a , puis d'où l'inclusion . Pour l'inclusion réciproque, soit dans l'intersection des et soit . Comme peut être alternativement décrit comme l'union des idéaux engendrés par des sous-familles finies de (pourquoi ?), il existe un sous-ensemble fini et pour tout tels que . Ainsi et donc .  Enfin, comme les sous-ensembles algébriques sont stables par unions finies, est stable par intersection finie.   "
},
{
  "id": "sec-exercices-geo-alg-11",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-11",
  "type": "Exercice",
  "number": "1.2.3",
  "title": "Propriétés de <span class=\"process-math\">\\(I\\)<\/span>.",
  "body": " Propriétés de     Montrer que est bien définie; i.e que est un idéal de .    Soit un sous-ensemble de . Montrer que avec égalité si et seulement si est un sous-ensemble algébrique.    Soit un idéal de . Montrer que . Est-ce qu'il y a toujours égalité ?    Soient deux sous-ensembles de . Montrer que .    Montrer que .        L'addition de deux polynômes s'annulant sur ou la multiplication de deux polynômes dont l'un s'annule sur s'annulent encore sur .    Par définition, est l'ensemble des zéros communs aux polynômes qui s'annulent sur . L'inclusion est donc claire.  Si est algébrique, e.g. ensemble des zéros communs de polynômes , alors . De plus, si , alors pour tout , et en particulier c'est le cas pour . Ainsi .  Si n'est pas algébrique alors car ce dernier l'est.     correspond à l'ensemble des fonctions qui s'annulent là où s'annulent les éléments de . Tautologiquement, .    Une fonction (polynômiale) s'annule sur et sur si et seulement si elle s'annule sur . Autrement dit, .    Soit . Alors on peut écrire avec et . Pour , on a car , et donc . Ainsi .     "
},
{
  "id": "sec-exercices-geo-alg-12",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-12",
  "type": "Rappel",
  "number": "1.2.3",
  "title": "Idéal radical.",
  "body": " Idéal radical  Soit un anneau (commutatif, unitaire) et un idéal de . On appelle raidcal de l'idéal L'idéal est dit radiciel si l'inclusion est une égalité.  "
},
{
  "id": "sec-exercices-geo-alg-13",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-13",
  "type": "Exercice",
  "number": "1.2.4",
  "title": "Propriétés du radical.",
  "body": " Propriétés du radical     Montrer que est bien un idéal de .    Soit un anneau factoriel, des irréductibles deux à deux non associés de et des entiers strictement positifs. Calculer le radical de l'idéal principal .    Soit un sous-ensemble de . Montrer que est un idéal radiciel.        Soient et soit deux entiers positifs tels que . Par le binôme de Newton, Or pour et pour . Pour avoir , il reste donc à choisir tel que pour tout soit soit ; par exemple convient. Enfin, si et , alors , d'où .    On va montrer que . Pour on a ce qui montre l'inclusion . Réciproquement, soit et un entier positif tel que . Il existe donc pour lequel En particulier divise et donc par la propriété d'unique factorisation. Toujours par cette dernière, divise et donc .    Soit tel que pour un entier . En particulier, pour tout on a et donc . Ainsi , et donc .     "
},
{
  "id": "sec-exercices-geo-alg-14",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-14",
  "type": "Rappel",
  "number": "1.2.4",
  "title": "Nullstelensatz.",
  "body": " Nullstelensatz  L'application induit une bijection d'inverse entre les sous-ensembles algébriques de et les idéaux réduits de .  "
},
{
  "id": "sec-exercices-geo-alg-15",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-15",
  "type": "Rappel",
  "number": "1.2.5",
  "title": "Fermé irréductible.",
  "body": " Fermé irréductible  Soit un espace topologique et un fermé non vide de . On dit que est irréductible si, pour toute décomposition avec des fermés de , alors ou .  "
},
{
  "id": "sec-exercices-geo-alg-16",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-16",
  "type": "Exercice",
  "number": "1.2.5",
  "title": "Variétés irréductibles.",
  "body": " Variétés irréductibles   Soit un sous-ensemble algébrique.    Montrer que est irréductible si et seulement si est premier.    Montrer que est un singleton si et seulement si est maximal.        Supposons irréductible. Soient deux polynômes dont le produit s'annule sur ; c-à-d . Comme est non vide, est un idéal propre. On a alors et donc s'écrit que la réunion de et . Comme est irréductible, soit soit de sorte que soit soit s'annule sur ; c-à-d ou , et donc est premier.  Réciproquement, supposons premier et écrivons comme la réunion de deux sous-ensembles algébriques. Si ces sous-ensembles sont propres, alors on peut trouver qui s'annule sur mais pas sur tout et qui s'annule sur mais pas sur tout . Autrement dit mais , contredisant la primalité de .    Si est un singleton, alors est le noyau de l'application , d'évaluation en . Cette application est surjective, donc d'après le théorème d'isomorphisme est un corps. En particulier, est maximal.  Réciproquement supposons maximal. En particulier est non vide car . Soit . De la décroissance de on déduit que l'idéal contient . Cet idéal n'est pas car autrement le polynôme constant s'annulerait en . Comme est maximal on trouve Soit . Les polynômes s'annulent en par l'égalité ci-dessus d'où puis . Ainsi .     "
},
{
  "id": "sec-exercices-geo-alg-17",
  "level": "2",
  "url": "sec-exercices-geo-alg.html#sec-exercices-geo-alg-17",
  "type": "Exercice",
  "number": "1.2.6",
  "title": "<span class=\"process-math\">\\(\\mathbb{C}[X,Y]\\)<\/span> n’est pas principal.",
  "body": " n'est pas principal   Montrer que l'idéal de n'est pas principal.    Supposons principal de générateur . Alors divise , d'où , et de même . Autrement dit est une constante non nulle. Mais une relation comme donnerait que s'annule en , une contradiction.   "
},
{
  "id": "sec-exercices-anneaux",
  "level": "1",
  "url": "sec-exercices-anneaux.html",
  "type": "Section",
  "number": "2.1",
  "title": "Généralités sur les anneaux commutatifs",
  "body": " Généralités sur les anneaux commutatifs   Intégrité et finitude implique corps     Montrer qu'un anneau commutatif fini et intègre est un corps.    Soit un corps. Monter qu'une algèbre commutative de dimension finie et intègre est un corps.    Montrer qu'un anneau commutatif intègre ne possédant qu'un nombre fini d'idéaux est un corps.    Pour chaque question précédente, trouver un contre-exemple si l'on supprime l'hypothèse d'intégrité.        Soit un anneau commutatif fini et intègre. Soit non nul; il nous faut montrer que admet un inverse. Pour cela, on considère l'application linéaire de multiplication par : L'application est injective par intégrité. Comme est fini, elle est aussi surjective. En particulier, il existe tel que . admet comme inverse.    Avec les mêmes notations, est un endomorphisme -linéaire injectif de l'espace vectoriel de dimension finie . Il est donc aussi surjectif.    Soit un élément non nul; il nous faut montrer que est inversible. On considère la famille d'idéaux principaux engendrés par les puissances de . Cet ensemble est fini par hypothèse, donc il existe tel que . Il existe donc tel que . Comme est intègre, on peut simplifier par et on obtient . Ainsi admet pour inverse.      Considérons l'anneau . Il est fini mais n'est pas intègre. Il n'est pas un corps.    L'anneau est une -algèbre de dimension deux mais qui n'est pas intègre, car .    De même, n'admet que quatre idéaux : .         Idéal d'un produit d'anneaux   Soit un produit d'anneaux et un idéal de .    Montrer qu'il existe des idéaux tels que .    Déterminer les idéaux premiers et maximaux de .    Supposons que les sont des corps. Montrer que n'admet qu'un nombre fini d'idéaux.        Soit le morphisme de projection . On pose . Alors on vérifie aisément que est un idéal de . Ensuite, il est clair que . Pour l'inclusion réciproque, notons le uplet dont la i-ème composante est 1 et les autres sont 0. Alors et si . Tout élément du produit d'idéaux s'écrit comme une somme de termes de la forme , . En particulier, on peut trouver tel que . On a alors , puis     Soit un idéal. La question précédente montre qu'il existe des idéaux tels que . En particulier, on trouver    premier équivant à intègre, ce qui équivaut à l'existence d'un pour lequel pour tout et premier.  De même, est maximal si et seulement si il existe un unique tel que pour tout et maximal.    Si les sont des corps, alors leurs seuls idéaux sont et . Ainsi, les idéaux de sont exactement les produits avec . Il y a donc exactement idéaux.       Propriétés additionnelles du radical   Soit un anneau commutatif, deux idéaux de .    Montrer que .    Montrer que si est un idéal premier, alors .    Montrer que .    Soient des idéaux premiers de tels que . Montrer que cette dernière inclusion est alors une égalité :          Anneau réduit  Un anneau commutatif est dit réduit s'il n'a pas d'éléments nilpotents non nuls; c-à-d pour tout et , la relation entraîne .    Propriété universelle de     Soit le sous-ensemble des éléments nilpotents de . Montrer que est un idéal.    Montrer que est un anneau réduit.    Montrer que pour tout anneau réduit, on a une bijection     Soit un idéal. Montrer que .        On a par définition de quoi on en déduit que est un idéal.    Soit une classe de . Pour un entier , supposons que sa puissance ème est la classe nulle . Comme , on obtient . Mais alors il existe tel que , donc est nilpotent et . est donc la classe nulle et l'anneau quotient est réduit.    Soit un idéal. Rappelons que pour tout anneau , la propriété universelle du quotient donne que l'application est injective d'image   Dans notre situation, prenons réduit et de sorte que l'application ci-dessus nous donne une injection Pour montrer qu'elle est surjective, il reste à montrer que tout morphisms d'anneaux s'annule sur . Soit donc . Il existe tel que et donc . En particulier, ce qui conclut.    Il nous suffit de montrer que l'idéal n'est autre que , car alors l'isomorphisme du double quotient nous donnera   Montrons l'inclusion . Soit une classe dans . Alors il existe tel que et donc . Ainsi et donc .  Réciproquement, considérons la classe avec . Soit tel que , de sorte que . Ainsi .       Lemme de Zorn    Un ensemble est dit partiellement ordonné s'il est muni d'une relation binaire qui est réflexive ( ), antisymétrique ( et impliquent ) et transitive ( et impliquent ).    Un élément est dit majorant d'un sous-ensemble si pour tout , .    Un élément est dit maximal si pour tout , implique .    Le lemme de Zorn affirme que si est un ensemble partiellement ordonné tel que tout sous-ensemble totalement ordonné admet un majorant, alors possède un élément maximal.      Calcul de   On se propose de montrer l'égalité     Soit un idéal premier. Montrer que . En déduire une inclusion.    Soit et le sous-ensemble des puissances de . En utilisant le lemme de Zorn, montrer que l'ensemble des idéaux de disjoints de contient un élement maximal, noté . Montrer que est un idéal premier.    En déduire l'inclusion réciproque.        Si est nilpotent, il existe tel que . Comme est premier, on en déduit que par récurrence immédiate. Ainsi .    On considère l'ensemble des idéaux de disjoints de . Cet ensemble est non vide car il contient l'idéal nul. Soit un sous-ensemble totalement ordonné de cet ensemble. Alors est un idéal de disjoint de , et c'est un majorant de . Ainsi, par le lemme de Zorn, il existe un idéal disjoint de , maximal pour l'inclusion. Montrons que est premier. Soient tels que . Si , alors l'idéal engendré par et contient un élément de , c-à-d il existe et tel que . Si l'on suppose de même , on obtient et tel que . Mais alors une contradiction.    Soit . Si n'est pas nilpotent, alors d'après la question précédente on peut trouver un idéal premier qui ne contient aucune puissance de , et en particulier qui ne contient pas . C'est une contradiction car appartient en particulier à cet idéal, et donc est nilpotent.       Exemples d'anneaux quotients      Soit un anneau et un idéal de et l'idéal de engendré par . Montrer que l'on a un isomorphisme d'anneaux     Montrer que l'on a des isomorphismes et .    Plus généralement, soit un nombre algébrique sur de polynôme minimal . Montrer que l'on a un isomorphisme d'anneaux Montrer que si est à coefficents entiers, alors on peut remplacer par .         On considère l'application qui réduit les coefficients des polynômes modulo . On vérifie aisément que c'est un morphisme surjectif d'anneaux et, par le théorème d'isomorphisme, il reste à vérifier que son noyau est l'idéal engendré par . Les éléments de s'écrivent comme des sommes finies de produits d'éléments de et de . D'une part, il est clair que de tels polynômes sont annulés par cette application, donc dans le noyau. D'autre part, si un polynôme est dans le noyau, alors tous ses coefficients sont dans , donc et enfin .    On considère l'application qui à un polynôme associe . On vérifie aisément que c'est un morphisme surjectif d'anneaux et, par le théorème d'isomorphisme, il reste à vérifier que son noyau est l'idéal engendré par . D'une part, il est clair qu'un polynôme multiple de est annulé par cette application, donc dans le noyau. D'autre part, si un polynôme est dans le noyau, alors on peut effectuer la division euclidienne de par pour obtenir avec de degré au plus 1. Comme , on obtient , ce qui implique que . Ainsi et donc .  Le même argument fonctionne sur car la division euclidienne par les polynômes unitaires (tel que ) est encore possible dans (pour s'en convaincre, il suffit de réitérer la preuve de la division euclidienne dans !).   On pourra reprendre le même argument, en remplaçant par et par .      Premiers somme de deux carrés     Soit un nombre premier. Montrer que   En déduire que est somme de deux carrés si et seulement si est un carré modulo .    En déduire le théorème de Fermat sur les premiers somme de deux carrés.        Rappelons que pour deux idéaux d'un anneau , on a On applique ce fait à , et . Comme et (voir l' ), on obtient Ce sont en particulier des corps si et seulement si est irréductible dans si et seulement si est irréductible dans si et seulement si n'est pas un carré dans .  Il reste à relier la réductibilité de à la somme de deux carrés. Si avec non inversibles dans , leurs normes entières sont strictement supérieures à et ont pour produit . Elles valent donc toutes deux . Réciproquement, si , la factorisation est non triviale puisque les deux facteurs sont de norme .    Il suffit de montrer que est un carré modulo si et seulement si ou .  On suppose impair. On procède en plusieurs étapes. D'abord on décompose comme l'union disjointe entre les carrés et les non carrés, et on montre que possède éléments. Pour cela, il suffit de considérer le morphisme de groupes de vers et de remarquer qu'il est surjectif de noyau .  Ensuite on montre que L'inclusion suit du fait que si , alors . Enfin, l'ensemble de droite correspond aux racines du polynômes qui admet au plus éléments, ce qui conlut.  Pour terminer, si et seulement si si et seulement si est pair si et seulement si .       Anneau des adèles du pauvre   On considère le groupe     Montrer que est un anneau. Est-il intègre ? Est-il réduit ?    Soit un entier non nul. Montrer que la multiplication par est bijective sur . En déduire que est une -algèbre.    Montrer que n'admet pas de racine carrée dans . Montrer toutefois que l'équation admet une racine non nulle dans .    Pour tout entier non nul , notons la classe de la suite dont la coordonnée en est la réduction modulo de si , et si . Montrer que et que s'étend de manière unique en un morphisme de groupes .        Il suffit de montrer que est un idéal de . Or un élément de la somme directe est formée de l'ensemble des suites dont seulement un nombre fini de termes sont non nuls. C'est clairement stable par somme et multiplication par les éléments du produit.  L'anneau n'est pas intègre; il suffit de montrer que l'idéal n'est pas premier. Par exemple, numérotons les nombres premiers et considérons la suite qui vaut si est impair, sinon, et la suite duale . Alors ni ni n'appartient à , c-à-d est non nulle dans , mais pourtant est la suite nulle, donc dans .  L'anneau est néanmoins réduit; il suffit de montrer que est radiciel. Si est telle qu'il existe tel que , alors pour tout premier assez grand, soit , et donc .    Soit un entier non nul et sa réduction modulo . Posons lorsque et sinon. La suite est à support fini : la classe de est donc l'inverse de dans . La propriété universelle de la localisation de en ses éléments non nuls donne la structure de -algèbre.    Si étaient tous les nombres premiers congrus à modulo , l'entier positif aurait un facteur premier congru à modulo : sinon le produit de ses facteurs premiers serait congru à . Or aucun des ne divise cet entier. Il y a donc une infinité de tels premiers. Une racine carrée de dans en donnerait une dans pour presque tout , ce que l'exercice précédent exclut.  Si étaient tous les premiers congrus à modulo , tout premier divisant serait impair et ferait de un carré. Il serait donc congru à modulo , mais aucun des ne divise cet entier. Pour , choisissons tel que ; ailleurs posons . La classe de cette suite vérifie et puisque la suite a un support infini.    Pour , écrivons et . Alors . En réduisant modulo , on obtient la relation voulue en dehors des premiers divisant , donc dans .  Sur , la formule est nécessaire. Elle est bien définie, car implique , d'où . L'identité sur les produits d'entiers donne celle sur les produits de rationnels, et la formule prolonge puisque .       Caractéristique   Soit un anneau unitaire.    Montrer qu'il existe un unique morphisme d'anneaux .    On suppose que est un corps. Montrer qu'il existe un unique morphisme de l'un des corps vers .         "
},
{
  "id": "sec-exercices-anneaux-2",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-2",
  "type": "Exercice",
  "number": "2.1.1",
  "title": "Intégrité et finitude implique corps.",
  "body": " Intégrité et finitude implique corps     Montrer qu'un anneau commutatif fini et intègre est un corps.    Soit un corps. Monter qu'une algèbre commutative de dimension finie et intègre est un corps.    Montrer qu'un anneau commutatif intègre ne possédant qu'un nombre fini d'idéaux est un corps.    Pour chaque question précédente, trouver un contre-exemple si l'on supprime l'hypothèse d'intégrité.        Soit un anneau commutatif fini et intègre. Soit non nul; il nous faut montrer que admet un inverse. Pour cela, on considère l'application linéaire de multiplication par : L'application est injective par intégrité. Comme est fini, elle est aussi surjective. En particulier, il existe tel que . admet comme inverse.    Avec les mêmes notations, est un endomorphisme -linéaire injectif de l'espace vectoriel de dimension finie . Il est donc aussi surjectif.    Soit un élément non nul; il nous faut montrer que est inversible. On considère la famille d'idéaux principaux engendrés par les puissances de . Cet ensemble est fini par hypothèse, donc il existe tel que . Il existe donc tel que . Comme est intègre, on peut simplifier par et on obtient . Ainsi admet pour inverse.      Considérons l'anneau . Il est fini mais n'est pas intègre. Il n'est pas un corps.    L'anneau est une -algèbre de dimension deux mais qui n'est pas intègre, car .    De même, n'admet que quatre idéaux : .       "
},
{
  "id": "sec-exercices-anneaux-3",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-3",
  "type": "Exercice",
  "number": "2.1.2",
  "title": "Idéal d’un produit d’anneaux.",
  "body": " Idéal d'un produit d'anneaux   Soit un produit d'anneaux et un idéal de .    Montrer qu'il existe des idéaux tels que .    Déterminer les idéaux premiers et maximaux de .    Supposons que les sont des corps. Montrer que n'admet qu'un nombre fini d'idéaux.        Soit le morphisme de projection . On pose . Alors on vérifie aisément que est un idéal de . Ensuite, il est clair que . Pour l'inclusion réciproque, notons le uplet dont la i-ème composante est 1 et les autres sont 0. Alors et si . Tout élément du produit d'idéaux s'écrit comme une somme de termes de la forme , . En particulier, on peut trouver tel que . On a alors , puis     Soit un idéal. La question précédente montre qu'il existe des idéaux tels que . En particulier, on trouver    premier équivant à intègre, ce qui équivaut à l'existence d'un pour lequel pour tout et premier.  De même, est maximal si et seulement si il existe un unique tel que pour tout et maximal.    Si les sont des corps, alors leurs seuls idéaux sont et . Ainsi, les idéaux de sont exactement les produits avec . Il y a donc exactement idéaux.     "
},
{
  "id": "sec-exercices-anneaux-4",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-4",
  "type": "Exercice",
  "number": "2.1.3",
  "title": "Propriétés additionnelles du radical.",
  "body": " Propriétés additionnelles du radical   Soit un anneau commutatif, deux idéaux de .    Montrer que .    Montrer que si est un idéal premier, alors .    Montrer que .    Soient des idéaux premiers de tels que . Montrer que cette dernière inclusion est alors une égalité :        "
},
{
  "id": "sec-exercices-anneaux-5",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-5",
  "type": "Rappel",
  "number": "2.1.1",
  "title": "Anneau réduit.",
  "body": " Anneau réduit  Un anneau commutatif est dit réduit s'il n'a pas d'éléments nilpotents non nuls; c-à-d pour tout et , la relation entraîne .  "
},
{
  "id": "sec-exercices-anneaux-6",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-6",
  "type": "Exercice",
  "number": "2.1.4",
  "title": "Propriété universelle de <span class=\"process-math\">\\(A_{\\mathrm{red}}\\)<\/span>.",
  "body": " Propriété universelle de     Soit le sous-ensemble des éléments nilpotents de . Montrer que est un idéal.    Montrer que est un anneau réduit.    Montrer que pour tout anneau réduit, on a une bijection     Soit un idéal. Montrer que .        On a par définition de quoi on en déduit que est un idéal.    Soit une classe de . Pour un entier , supposons que sa puissance ème est la classe nulle . Comme , on obtient . Mais alors il existe tel que , donc est nilpotent et . est donc la classe nulle et l'anneau quotient est réduit.    Soit un idéal. Rappelons que pour tout anneau , la propriété universelle du quotient donne que l'application est injective d'image   Dans notre situation, prenons réduit et de sorte que l'application ci-dessus nous donne une injection Pour montrer qu'elle est surjective, il reste à montrer que tout morphisms d'anneaux s'annule sur . Soit donc . Il existe tel que et donc . En particulier, ce qui conclut.    Il nous suffit de montrer que l'idéal n'est autre que , car alors l'isomorphisme du double quotient nous donnera   Montrons l'inclusion . Soit une classe dans . Alors il existe tel que et donc . Ainsi et donc .  Réciproquement, considérons la classe avec . Soit tel que , de sorte que . Ainsi .     "
},
{
  "id": "sec-exercices-anneaux-7",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-7",
  "type": "Rappel",
  "number": "2.1.2",
  "title": "Lemme de Zorn.",
  "body": " Lemme de Zorn    Un ensemble est dit partiellement ordonné s'il est muni d'une relation binaire qui est réflexive ( ), antisymétrique ( et impliquent ) et transitive ( et impliquent ).    Un élément est dit majorant d'un sous-ensemble si pour tout , .    Un élément est dit maximal si pour tout , implique .    Le lemme de Zorn affirme que si est un ensemble partiellement ordonné tel que tout sous-ensemble totalement ordonné admet un majorant, alors possède un élément maximal.    "
},
{
  "id": "sec-exercices-anneaux-8",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-8",
  "type": "Exercice",
  "number": "2.1.5",
  "title": "Calcul de <span class=\"process-math\">\\(A_{\\mathrm{nil}}\\)<\/span>.",
  "body": " Calcul de   On se propose de montrer l'égalité     Soit un idéal premier. Montrer que . En déduire une inclusion.    Soit et le sous-ensemble des puissances de . En utilisant le lemme de Zorn, montrer que l'ensemble des idéaux de disjoints de contient un élement maximal, noté . Montrer que est un idéal premier.    En déduire l'inclusion réciproque.        Si est nilpotent, il existe tel que . Comme est premier, on en déduit que par récurrence immédiate. Ainsi .    On considère l'ensemble des idéaux de disjoints de . Cet ensemble est non vide car il contient l'idéal nul. Soit un sous-ensemble totalement ordonné de cet ensemble. Alors est un idéal de disjoint de , et c'est un majorant de . Ainsi, par le lemme de Zorn, il existe un idéal disjoint de , maximal pour l'inclusion. Montrons que est premier. Soient tels que . Si , alors l'idéal engendré par et contient un élément de , c-à-d il existe et tel que . Si l'on suppose de même , on obtient et tel que . Mais alors une contradiction.    Soit . Si n'est pas nilpotent, alors d'après la question précédente on peut trouver un idéal premier qui ne contient aucune puissance de , et en particulier qui ne contient pas . C'est une contradiction car appartient en particulier à cet idéal, et donc est nilpotent.     "
},
{
  "id": "exo-anneaux-quotients",
  "level": "2",
  "url": "sec-exercices-anneaux.html#exo-anneaux-quotients",
  "type": "Exercice",
  "number": "2.1.6",
  "title": "Exemples d’anneaux quotients.",
  "body": " Exemples d'anneaux quotients      Soit un anneau et un idéal de et l'idéal de engendré par . Montrer que l'on a un isomorphisme d'anneaux     Montrer que l'on a des isomorphismes et .    Plus généralement, soit un nombre algébrique sur de polynôme minimal . Montrer que l'on a un isomorphisme d'anneaux Montrer que si est à coefficents entiers, alors on peut remplacer par .         On considère l'application qui réduit les coefficients des polynômes modulo . On vérifie aisément que c'est un morphisme surjectif d'anneaux et, par le théorème d'isomorphisme, il reste à vérifier que son noyau est l'idéal engendré par . Les éléments de s'écrivent comme des sommes finies de produits d'éléments de et de . D'une part, il est clair que de tels polynômes sont annulés par cette application, donc dans le noyau. D'autre part, si un polynôme est dans le noyau, alors tous ses coefficients sont dans , donc et enfin .    On considère l'application qui à un polynôme associe . On vérifie aisément que c'est un morphisme surjectif d'anneaux et, par le théorème d'isomorphisme, il reste à vérifier que son noyau est l'idéal engendré par . D'une part, il est clair qu'un polynôme multiple de est annulé par cette application, donc dans le noyau. D'autre part, si un polynôme est dans le noyau, alors on peut effectuer la division euclidienne de par pour obtenir avec de degré au plus 1. Comme , on obtient , ce qui implique que . Ainsi et donc .  Le même argument fonctionne sur car la division euclidienne par les polynômes unitaires (tel que ) est encore possible dans (pour s'en convaincre, il suffit de réitérer la preuve de la division euclidienne dans !).   On pourra reprendre le même argument, en remplaçant par et par .    "
},
{
  "id": "exo-premiers-somme-deux-carres",
  "level": "2",
  "url": "sec-exercices-anneaux.html#exo-premiers-somme-deux-carres",
  "type": "Exercice",
  "number": "2.1.7",
  "title": "Premiers somme de deux carrés.",
  "body": " Premiers somme de deux carrés     Soit un nombre premier. Montrer que   En déduire que est somme de deux carrés si et seulement si est un carré modulo .    En déduire le théorème de Fermat sur les premiers somme de deux carrés.        Rappelons que pour deux idéaux d'un anneau , on a On applique ce fait à , et . Comme et (voir l' ), on obtient Ce sont en particulier des corps si et seulement si est irréductible dans si et seulement si est irréductible dans si et seulement si n'est pas un carré dans .  Il reste à relier la réductibilité de à la somme de deux carrés. Si avec non inversibles dans , leurs normes entières sont strictement supérieures à et ont pour produit . Elles valent donc toutes deux . Réciproquement, si , la factorisation est non triviale puisque les deux facteurs sont de norme .    Il suffit de montrer que est un carré modulo si et seulement si ou .  On suppose impair. On procède en plusieurs étapes. D'abord on décompose comme l'union disjointe entre les carrés et les non carrés, et on montre que possède éléments. Pour cela, il suffit de considérer le morphisme de groupes de vers et de remarquer qu'il est surjectif de noyau .  Ensuite on montre que L'inclusion suit du fait que si , alors . Enfin, l'ensemble de droite correspond aux racines du polynômes qui admet au plus éléments, ce qui conlut.  Pour terminer, si et seulement si si et seulement si est pair si et seulement si .     "
},
{
  "id": "sec-exercices-anneaux-11",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-11",
  "type": "Exercice",
  "number": "2.1.8",
  "title": "Anneau des adèles du pauvre.",
  "body": " Anneau des adèles du pauvre   On considère le groupe     Montrer que est un anneau. Est-il intègre ? Est-il réduit ?    Soit un entier non nul. Montrer que la multiplication par est bijective sur . En déduire que est une -algèbre.    Montrer que n'admet pas de racine carrée dans . Montrer toutefois que l'équation admet une racine non nulle dans .    Pour tout entier non nul , notons la classe de la suite dont la coordonnée en est la réduction modulo de si , et si . Montrer que et que s'étend de manière unique en un morphisme de groupes .        Il suffit de montrer que est un idéal de . Or un élément de la somme directe est formée de l'ensemble des suites dont seulement un nombre fini de termes sont non nuls. C'est clairement stable par somme et multiplication par les éléments du produit.  L'anneau n'est pas intègre; il suffit de montrer que l'idéal n'est pas premier. Par exemple, numérotons les nombres premiers et considérons la suite qui vaut si est impair, sinon, et la suite duale . Alors ni ni n'appartient à , c-à-d est non nulle dans , mais pourtant est la suite nulle, donc dans .  L'anneau est néanmoins réduit; il suffit de montrer que est radiciel. Si est telle qu'il existe tel que , alors pour tout premier assez grand, soit , et donc .    Soit un entier non nul et sa réduction modulo . Posons lorsque et sinon. La suite est à support fini : la classe de est donc l'inverse de dans . La propriété universelle de la localisation de en ses éléments non nuls donne la structure de -algèbre.    Si étaient tous les nombres premiers congrus à modulo , l'entier positif aurait un facteur premier congru à modulo : sinon le produit de ses facteurs premiers serait congru à . Or aucun des ne divise cet entier. Il y a donc une infinité de tels premiers. Une racine carrée de dans en donnerait une dans pour presque tout , ce que l'exercice précédent exclut.  Si étaient tous les premiers congrus à modulo , tout premier divisant serait impair et ferait de un carré. Il serait donc congru à modulo , mais aucun des ne divise cet entier. Pour , choisissons tel que ; ailleurs posons . La classe de cette suite vérifie et puisque la suite a un support infini.    Pour , écrivons et . Alors . En réduisant modulo , on obtient la relation voulue en dehors des premiers divisant , donc dans .  Sur , la formule est nécessaire. Elle est bien définie, car implique , d'où . L'identité sur les produits d'entiers donne celle sur les produits de rationnels, et la formule prolonge puisque .     "
},
{
  "id": "sec-exercices-anneaux-12",
  "level": "2",
  "url": "sec-exercices-anneaux.html#sec-exercices-anneaux-12",
  "type": "Exercice",
  "number": "2.1.9",
  "title": "Caractéristique.",
  "body": " Caractéristique   Soit un anneau unitaire.    Montrer qu'il existe un unique morphisme d'anneaux .    On suppose que est un corps. Montrer qu'il existe un unique morphisme de l'un des corps vers .        "
},
{
  "id": "sec-exercices-modules",
  "level": "1",
  "url": "sec-exercices-modules.html",
  "type": "Section",
  "number": "2.2",
  "title": "Généralités sur les modules",
  "body": " Généralités sur les modules   Module libre  Un module sur anneau commutatif est dit libre s'il existe une famille d'éléments de telle que tout élément s'écrive de manière unique comme combinaison linéaire finie des .  De manière équivalente, est libre s'il existe un isomorphisme de -modules , où est le module des familles d'éléments de indexées par et à support fini.    Généraliser Cayley-Hamilton   Soient un anneau commutatif, un -module de type fini et soit un endomorphisme de . On cherche à montrer qu'il existe un polynôme unitaire tel que dans .    Montrer que l'on peut se ramener au cas où est un -module libre.    Montrer que l'on peut se ramener au cas où est intègre.    Montrer que l'on peut se ramener au cas où est un corps, puis conclure.        Puisque est de type fini, il existe pour un certain entier un morphisme surjectif : il suffit de choisir une famille génératrice finie de et de choisir pour l'application -linéaire qui envoie la base canonique de sur la famille .  Étant donné , on écrit pour des coefficients (non nécessairement uniques, car n'est pas nécessairement une base de ). On considère alors la matrice et l'endomorphisme de qui en résulte (que l'on notera encore ). On a alors le diagramme commutatif suivant :   Relation .    Si l'on connaît l'existence d'un polynôme annulateur de , alors et puisque est surjectif, donc simplifiable à droite, on obtient dans .  On peut donc se ramener au cas où est un -module libre et .    Comme ci-dessus, on suppose que est un -module libre et . Soit l'anneau de polynômes en indéterminées et considéronsle morphisme d'anneaux défini par . On étend immédiatement en des morphismes d'anneaux et coefficients par coefficients. Soit aussi l'endomorphisme de représenté par la matrice . On a alors le diagramme commutatif suivant :   Relation .    Si l'on connaît l'existence d'un polynôme annulateur de , alors Le morphisme n'est pas surjectif, mais en évaluant cette relation en les éléments de la base canonique de , on obtient et donc le polynôme est annulateur de .  Comme l'anneau est intègre, cela conclut.    Soit le corps des fractions de ; par exemple, dans le cas où comme ci-dessus, on peut prendre . On peut alors considérer le -module libre et l'endomorphisme de représenté par la matrice . Pour un polynôme , que soit nul dans implique que est nul dans . Cela permet de se ramener au cas où est un corps.  L'énoncé est alors connu, c'est par exemple le théorème de Cayley-Hamilton (valable sur un corps quelconque) : le polynôme caractéristique de est bien unitaire à coefficient dans .       Module simple  Soit un anneau commutatif. Un -module est dit simple s'il est non nul et si ses seuls sous -modules sont et .    Propriétés des modules simples     Montrer que (en tant que module sur lui-même) est simple si et seulement si est un corps.    Soit un morphisme de -modules simples. Montrer que est soit un isomorphisme, soit le morphisme nul.    Montrer que tout module simple est isomorphe à , où est un idéal maximal de .        Rappelons que les sous-modules d'un anneau sont exactement ses idéaux. On sait de plus que est un corps si et seulement si ses seuls idéaux sont et . Donc est simple si et seulement si est un corps.    Supposons non nul. Alors est un sous-module strict de . Comme est simple, on a . En particulier, est injectif. Procédons de même pour . C'est un sous-module non nul de , et donc par simplicité de , on a . En particulier, est surjectif, et est un isomorphisme.    Soit un module simple. Comme , il existe un élément non nul . Considérons l'idéal . On considère l'application  est nécessairement surjective car est simple. Son noyau est et donc induit un isomorphisme . Comme est un module simple, c'est un corps, donc est un idéal maximal de .       Corps des fractions d'un anneau intègre  Soit un anneau intègre. Le corps des fractions de est l'ensemble des couples modulo la relation d'équivalence si et seulement si . On note la classe de .  On munit d'une structure de corps en définissant l'addition et la multiplication par et on vérifie que ces opérations sont bien définies. Alors s'identifie à un sous-anneau de par l'application .  Le corps des fractions vérifie la propriété universelle suivante : pour tout morphisme d'anneaux injectif avec un corps, il existe un unique morphisme de corps qui prolonge .    Tout module sans torsion est inclus dans un module libre   Soit un anneau intègre et un -module de type fini sans torsion. On se propose de montrer qu'il existe un -module libre de rang fini et un morphisme injectif .    Montrer que, parmi les familles finies linéairement indépendantes de , il en existe une maximale .    Soit le corps des fractions de . Montrer qu'il existe un morphisme de -modules injectif .    Montrer que l'image de est incluse dans pour un certain non nul. Conclure.        Soit une famille génératrice de . Supposons qu'il n'existe pas de famille finie maximale linéairement indépendante; alors il existe une famille linéairement indépendante infinite et en particulier une de cardinal . Soit une telle famille. Alors il existe une matrice exprimant comme combinaison linéaire de .  La matrice , de par sa taille, admet un noyau non nul à gauche. On peut le voir par exemple en passant au corps des fractions de et en appliquant le résultat bien connu pour les matrices sur des corps (même si ce résultat reste valable sans l'hypothèse d'intégrité). Si désigne un élement non nul du noyau à gauche dans , on en déduit que Cela contredit l'indépendance linéaire de .    Soit une famille maximale linéairement indépendante de . Soit . Par maximalité, la famille est liée et donc il existe non nul ainsi que tels que On peut alors considérer le morphisme de -modules Pour montrer que cette application est bien définie, il suffit de vérifier que si , alors pour . Mais cela découle de qui donne pour .  Pour montrer son injectivité, soit tel que . Alors pour non nul et donc d'après l'hypothèse de sans torsion.    Écrivons pour , . Alors on a et donc est bien dans où l'on a posé . Par le même argument, il existe tel que pour .  Le même argument donne encore , puis .  Le morphisme se factorise alors par un morphisme injectif où . Mais est un -module libre de base où est la base canonique de .       Tout module de type fini sans torsion sur un anneau principal est libre   Soit un anneau principal et un -module de type fini sans torsion. On se propose de montrer que est libre de rang fini.  D'après l'exercice , on suppose que est un sous-module de et l'on démontre le résultat par récurrence sur .    Démontrer le cas où .    On suppose et le résultat vrai pour les rangs strictement inférieurs à . Soit la projection sur la dernière coordonnée. Montrer que et sont libres.    Considérons la concaténation d'une base de et du relevé à d'une base de . Montrer que c'est une base de et conclure.        Dans le cas , est un sous-module de , c-à-d un idéal. Comme est principal, est de la forme pour un certain . Si , alors . Si , alors comme est intègre, est libre de rang 1 (de base ).    Comme , s'identifie à un sous-module de . Par hypothèse de récurrence, il est libre de rang fini et donc est libre. De même, est un sous-module de et donc est libre de rang .    Si c'est clair; on suppose donc que est non nul, donc un module de libre de rang . Soit une base de et un relevé à d'une base de . Considérons la concaténation .  Montrons qu'elle est libre. Soit tel que En appliquant on trouve ; mais comme est une base de , on en déduit que . Puis et comme est libre, on en déduit que .  Montrons qu'elle est génératrice. Soit et . Alors et donc il existe tel que Donc .       Module projectif  Soit un anneau commutatif. Un -module est dit projectif si l'un des points suivants est vérifié :   Pour tout morphisme surjectif et tout morphisme , il existe un morphisme tel que .    Pour tout morphisme surjectif , il existe tel que .     est facteur direct dans module libre : il existe un module tel que est libre.       Propriétés des modules projectifs   Montrer que les points , et sont équivalents.      Pour montrer que implique , il suffit de l'appliquer à .    Montrons que implique . Pour cela on considère une surjection d'un -module libre vers , par exemple : qui à une suite presque nulle d'éléments de indexée par associe la somme finie . Ce morphisme est surjectif, car le vecteur de base indexé par a pour image . Soit le noyau de .  Par hypothèse, il existe tel que . On considère alors le morphisme qui envoie sur ; montrons que c'est un isomorphisme.   Injectivité. Soit tel que . Alors donc puis .   Surjectivité. Soit , posons et . Il suffit de montrer que . Mais cela découle de     Montrons enfin que implique . Soit une surjection de -modules et . Soit tel que est libre et soit une base de . Considérons le morphisme induit composée de et . Un morphisme de source un module libre est déterminé par l'image des éléments de sa base : soit donc le morphisme qui envoie chaque sur un antécédent de par ; on a alors .  Enfin, soit donné par la composée de l'inclusion et de . Notons aussi la projection. Reste à vérifier que :        Un module projectif qui n'est pas libre   On considère l'idéal de . Notre but est de montrer que n'est pas libre mais qu'il est projectif.    Montrer que est un idéal maximal non principal. En déduire que n'est pas libre en tant que -module.    En considérant les morphismes , , et montrer que est projectif.        Pour montrer que est maximal, on peut montrer que . Pour cela on considère le morphisme d'anneaux surjectif qui envoie sur . On prétend que son noyau est l'idéal . Comme sont dans , il est clair que sont dans ce qui montre une inclusion. Pour démontrer l'inclusion réciproque, soit . Par hypothèse, on peut trouver deux polynômes tels que En particulier, le polynôme s'annule en donc est divisible par son polynôme minimal . Comme , on obtient puis l'inclusion convoîtée .  Ainsi,   Pour montrer que n'est pas principal, on peut raisonner par l'absurde : supposons qu'il existe tel que . Alors puisque divise et , sa norme divise et ; il divise donc leur pgcd, . Mais il n'existe pas d'élément de de norme (l'équation n'admet pas de solution entière). La seule possibilité est que soit un élément de norme , une unité donc, ce qui est impossible car cela contredirait la maximalité de .  Notons que si sont deux éléments de , alors ils sont linéairement dépendants sur : on a la relation . En particulier, si est libre, il est nécessairement de rang . Mais les idéaux libres de rang sur sont exactement les idéaux principaux de . Donc n'est pas libre comme -module.    Posons . Pour , on a , donc . Le morphisme proposé vérifie . Si désigne le noyau du morphisme , alors on trouve aisément que .  En effet, si , il existe tel que et alors en appliquant on trouve , et donc . De plus, pour tout , on a et donc . On a donc bien la décomposition directe . Le module est donc projectif d'après le . Comme via la restriction de à , on en déduit que est projectif.       Contre-exemples à la projectivité   Montrer que l'idéal de n'est pas libre. Montrer qu'il n'est pas non plus projectif.    Comme vu plus haut, un idéal est libre comme module si et seulement si il est principal. Ce n'est pas la cas ici, comme on l'a démontré dans un exercice précédent.  Montrons qu'il n'est pas projectif. On considère la surjection donnée par . Si était projectif, il existerait un morphisme qui serait section de la surjection précédente. On note et . On a alors la relation   On obtient les relations suivantes en comparant les coordonnées:   Les premières relations nous donnent et . Comme l'anneau est factoriel et que sont premiers entre eux, on en déduit que et sont des multiples de et et sont des multiples de .  Les secondes relations combinées aux premières donnent Comme est intègre, on en déduit que et . La première suffit à conclure : on déduit des divisibilités précédentes que s'annulent en . C'est en contradiction avec .    "
},
{
  "id": "sec-exercices-modules-2",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-2",
  "type": "Rappel",
  "number": "2.2.1",
  "title": "Module libre.",
  "body": " Module libre  Un module sur anneau commutatif est dit libre s'il existe une famille d'éléments de telle que tout élément s'écrive de manière unique comme combinaison linéaire finie des .  De manière équivalente, est libre s'il existe un isomorphisme de -modules , où est le module des familles d'éléments de indexées par et à support fini.  "
},
{
  "id": "sec-exercices-modules-3",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-3",
  "type": "Exercice",
  "number": "2.2.1",
  "title": "Généraliser Cayley-Hamilton.",
  "body": " Généraliser Cayley-Hamilton   Soient un anneau commutatif, un -module de type fini et soit un endomorphisme de . On cherche à montrer qu'il existe un polynôme unitaire tel que dans .    Montrer que l'on peut se ramener au cas où est un -module libre.    Montrer que l'on peut se ramener au cas où est intègre.    Montrer que l'on peut se ramener au cas où est un corps, puis conclure.        Puisque est de type fini, il existe pour un certain entier un morphisme surjectif : il suffit de choisir une famille génératrice finie de et de choisir pour l'application -linéaire qui envoie la base canonique de sur la famille .  Étant donné , on écrit pour des coefficients (non nécessairement uniques, car n'est pas nécessairement une base de ). On considère alors la matrice et l'endomorphisme de qui en résulte (que l'on notera encore ). On a alors le diagramme commutatif suivant :   Relation .    Si l'on connaît l'existence d'un polynôme annulateur de , alors et puisque est surjectif, donc simplifiable à droite, on obtient dans .  On peut donc se ramener au cas où est un -module libre et .    Comme ci-dessus, on suppose que est un -module libre et . Soit l'anneau de polynômes en indéterminées et considéronsle morphisme d'anneaux défini par . On étend immédiatement en des morphismes d'anneaux et coefficients par coefficients. Soit aussi l'endomorphisme de représenté par la matrice . On a alors le diagramme commutatif suivant :   Relation .    Si l'on connaît l'existence d'un polynôme annulateur de , alors Le morphisme n'est pas surjectif, mais en évaluant cette relation en les éléments de la base canonique de , on obtient et donc le polynôme est annulateur de .  Comme l'anneau est intègre, cela conclut.    Soit le corps des fractions de ; par exemple, dans le cas où comme ci-dessus, on peut prendre . On peut alors considérer le -module libre et l'endomorphisme de représenté par la matrice . Pour un polynôme , que soit nul dans implique que est nul dans . Cela permet de se ramener au cas où est un corps.  L'énoncé est alors connu, c'est par exemple le théorème de Cayley-Hamilton (valable sur un corps quelconque) : le polynôme caractéristique de est bien unitaire à coefficient dans .     "
},
{
  "id": "sec-exercices-modules-4",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-4",
  "type": "Rappel",
  "number": "2.2.2",
  "title": "Module simple.",
  "body": " Module simple  Soit un anneau commutatif. Un -module est dit simple s'il est non nul et si ses seuls sous -modules sont et .  "
},
{
  "id": "sec-exercices-modules-5",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-5",
  "type": "Exercice",
  "number": "2.2.2",
  "title": "Propriétés des modules simples.",
  "body": " Propriétés des modules simples     Montrer que (en tant que module sur lui-même) est simple si et seulement si est un corps.    Soit un morphisme de -modules simples. Montrer que est soit un isomorphisme, soit le morphisme nul.    Montrer que tout module simple est isomorphe à , où est un idéal maximal de .        Rappelons que les sous-modules d'un anneau sont exactement ses idéaux. On sait de plus que est un corps si et seulement si ses seuls idéaux sont et . Donc est simple si et seulement si est un corps.    Supposons non nul. Alors est un sous-module strict de . Comme est simple, on a . En particulier, est injectif. Procédons de même pour . C'est un sous-module non nul de , et donc par simplicité de , on a . En particulier, est surjectif, et est un isomorphisme.    Soit un module simple. Comme , il existe un élément non nul . Considérons l'idéal . On considère l'application  est nécessairement surjective car est simple. Son noyau est et donc induit un isomorphisme . Comme est un module simple, c'est un corps, donc est un idéal maximal de .     "
},
{
  "id": "sec-exercices-modules-6",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-6",
  "type": "Rappel",
  "number": "2.2.3",
  "title": "Corps des fractions d’un anneau intègre.",
  "body": " Corps des fractions d'un anneau intègre  Soit un anneau intègre. Le corps des fractions de est l'ensemble des couples modulo la relation d'équivalence si et seulement si . On note la classe de .  On munit d'une structure de corps en définissant l'addition et la multiplication par et on vérifie que ces opérations sont bien définies. Alors s'identifie à un sous-anneau de par l'application .  Le corps des fractions vérifie la propriété universelle suivante : pour tout morphisme d'anneaux injectif avec un corps, il existe un unique morphisme de corps qui prolonge .  "
},
{
  "id": "exercice-sans-torsion-inclus-dans-libre",
  "level": "2",
  "url": "sec-exercices-modules.html#exercice-sans-torsion-inclus-dans-libre",
  "type": "Exercice",
  "number": "2.2.3",
  "title": "Tout module sans torsion est inclus dans un module libre.",
  "body": " Tout module sans torsion est inclus dans un module libre   Soit un anneau intègre et un -module de type fini sans torsion. On se propose de montrer qu'il existe un -module libre de rang fini et un morphisme injectif .    Montrer que, parmi les familles finies linéairement indépendantes de , il en existe une maximale .    Soit le corps des fractions de . Montrer qu'il existe un morphisme de -modules injectif .    Montrer que l'image de est incluse dans pour un certain non nul. Conclure.        Soit une famille génératrice de . Supposons qu'il n'existe pas de famille finie maximale linéairement indépendante; alors il existe une famille linéairement indépendante infinite et en particulier une de cardinal . Soit une telle famille. Alors il existe une matrice exprimant comme combinaison linéaire de .  La matrice , de par sa taille, admet un noyau non nul à gauche. On peut le voir par exemple en passant au corps des fractions de et en appliquant le résultat bien connu pour les matrices sur des corps (même si ce résultat reste valable sans l'hypothèse d'intégrité). Si désigne un élement non nul du noyau à gauche dans , on en déduit que Cela contredit l'indépendance linéaire de .    Soit une famille maximale linéairement indépendante de . Soit . Par maximalité, la famille est liée et donc il existe non nul ainsi que tels que On peut alors considérer le morphisme de -modules Pour montrer que cette application est bien définie, il suffit de vérifier que si , alors pour . Mais cela découle de qui donne pour .  Pour montrer son injectivité, soit tel que . Alors pour non nul et donc d'après l'hypothèse de sans torsion.    Écrivons pour , . Alors on a et donc est bien dans où l'on a posé . Par le même argument, il existe tel que pour .  Le même argument donne encore , puis .  Le morphisme se factorise alors par un morphisme injectif où . Mais est un -module libre de base où est la base canonique de .     "
},
{
  "id": "sec-exercices-modules-8",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-8",
  "type": "Exercice",
  "number": "2.2.4",
  "title": "Tout module de type fini sans torsion sur un anneau principal est libre.",
  "body": " Tout module de type fini sans torsion sur un anneau principal est libre   Soit un anneau principal et un -module de type fini sans torsion. On se propose de montrer que est libre de rang fini.  D'après l'exercice , on suppose que est un sous-module de et l'on démontre le résultat par récurrence sur .    Démontrer le cas où .    On suppose et le résultat vrai pour les rangs strictement inférieurs à . Soit la projection sur la dernière coordonnée. Montrer que et sont libres.    Considérons la concaténation d'une base de et du relevé à d'une base de . Montrer que c'est une base de et conclure.        Dans le cas , est un sous-module de , c-à-d un idéal. Comme est principal, est de la forme pour un certain . Si , alors . Si , alors comme est intègre, est libre de rang 1 (de base ).    Comme , s'identifie à un sous-module de . Par hypothèse de récurrence, il est libre de rang fini et donc est libre. De même, est un sous-module de et donc est libre de rang .    Si c'est clair; on suppose donc que est non nul, donc un module de libre de rang . Soit une base de et un relevé à d'une base de . Considérons la concaténation .  Montrons qu'elle est libre. Soit tel que En appliquant on trouve ; mais comme est une base de , on en déduit que . Puis et comme est libre, on en déduit que .  Montrons qu'elle est génératrice. Soit et . Alors et donc il existe tel que Donc .     "
},
{
  "id": "sec-exercices-modules-9",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-9",
  "type": "Rappel",
  "number": "2.2.4",
  "title": "Module projectif.",
  "body": " Module projectif  Soit un anneau commutatif. Un -module est dit projectif si l'un des points suivants est vérifié :   Pour tout morphisme surjectif et tout morphisme , il existe un morphisme tel que .    Pour tout morphisme surjectif , il existe tel que .     est facteur direct dans module libre : il existe un module tel que est libre.     "
},
{
  "id": "sec-exercices-modules-10",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-10",
  "type": "Exercice",
  "number": "2.2.5",
  "title": "Propriétés des modules projectifs.",
  "body": " Propriétés des modules projectifs   Montrer que les points , et sont équivalents.      Pour montrer que implique , il suffit de l'appliquer à .    Montrons que implique . Pour cela on considère une surjection d'un -module libre vers , par exemple : qui à une suite presque nulle d'éléments de indexée par associe la somme finie . Ce morphisme est surjectif, car le vecteur de base indexé par a pour image . Soit le noyau de .  Par hypothèse, il existe tel que . On considère alors le morphisme qui envoie sur ; montrons que c'est un isomorphisme.   Injectivité. Soit tel que . Alors donc puis .   Surjectivité. Soit , posons et . Il suffit de montrer que . Mais cela découle de     Montrons enfin que implique . Soit une surjection de -modules et . Soit tel que est libre et soit une base de . Considérons le morphisme induit composée de et . Un morphisme de source un module libre est déterminé par l'image des éléments de sa base : soit donc le morphisme qui envoie chaque sur un antécédent de par ; on a alors .  Enfin, soit donné par la composée de l'inclusion et de . Notons aussi la projection. Reste à vérifier que :      "
},
{
  "id": "sec-exercices-modules-11",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-11",
  "type": "Exercice",
  "number": "2.2.6",
  "title": "Un module projectif qui n’est pas libre.",
  "body": " Un module projectif qui n'est pas libre   On considère l'idéal de . Notre but est de montrer que n'est pas libre mais qu'il est projectif.    Montrer que est un idéal maximal non principal. En déduire que n'est pas libre en tant que -module.    En considérant les morphismes , , et montrer que est projectif.        Pour montrer que est maximal, on peut montrer que . Pour cela on considère le morphisme d'anneaux surjectif qui envoie sur . On prétend que son noyau est l'idéal . Comme sont dans , il est clair que sont dans ce qui montre une inclusion. Pour démontrer l'inclusion réciproque, soit . Par hypothèse, on peut trouver deux polynômes tels que En particulier, le polynôme s'annule en donc est divisible par son polynôme minimal . Comme , on obtient puis l'inclusion convoîtée .  Ainsi,   Pour montrer que n'est pas principal, on peut raisonner par l'absurde : supposons qu'il existe tel que . Alors puisque divise et , sa norme divise et ; il divise donc leur pgcd, . Mais il n'existe pas d'élément de de norme (l'équation n'admet pas de solution entière). La seule possibilité est que soit un élément de norme , une unité donc, ce qui est impossible car cela contredirait la maximalité de .  Notons que si sont deux éléments de , alors ils sont linéairement dépendants sur : on a la relation . En particulier, si est libre, il est nécessairement de rang . Mais les idéaux libres de rang sur sont exactement les idéaux principaux de . Donc n'est pas libre comme -module.    Posons . Pour , on a , donc . Le morphisme proposé vérifie . Si désigne le noyau du morphisme , alors on trouve aisément que .  En effet, si , il existe tel que et alors en appliquant on trouve , et donc . De plus, pour tout , on a et donc . On a donc bien la décomposition directe . Le module est donc projectif d'après le . Comme via la restriction de à , on en déduit que est projectif.     "
},
{
  "id": "sec-exercices-modules-12",
  "level": "2",
  "url": "sec-exercices-modules.html#sec-exercices-modules-12",
  "type": "Exercice",
  "number": "2.2.7",
  "title": "Contre-exemples à la projectivité.",
  "body": " Contre-exemples à la projectivité   Montrer que l'idéal de n'est pas libre. Montrer qu'il n'est pas non plus projectif.    Comme vu plus haut, un idéal est libre comme module si et seulement si il est principal. Ce n'est pas la cas ici, comme on l'a démontré dans un exercice précédent.  Montrons qu'il n'est pas projectif. On considère la surjection donnée par . Si était projectif, il existerait un morphisme qui serait section de la surjection précédente. On note et . On a alors la relation   On obtient les relations suivantes en comparant les coordonnées:   Les premières relations nous donnent et . Comme l'anneau est factoriel et que sont premiers entre eux, on en déduit que et sont des multiples de et et sont des multiples de .  Les secondes relations combinées aux premières donnent Comme est intègre, on en déduit que et . La première suffit à conclure : on déduit des divisibilités précédentes que s'annulent en . C'est en contradiction avec .   "
},
{
  "id": "sec-exercices-anneaux-noetheriens",
  "level": "1",
  "url": "sec-exercices-anneaux-noetheriens.html",
  "type": "Section",
  "number": "2.3",
  "title": "Anneaux et modules noethériens",
  "body": " Anneaux et modules noethériens   Mes premiers anneaux (non-)noethériens   Soit un corps. Parmi les anneaux suivants, lesquels sont noethériens ?    L'anneau des polynômes en un nombre fini de variables.    L'anneau en une infinité de variables.    L'anneau des suites à coefficients entiers.    L'anneau .        Noethérien. C'est le théorème de Hilbert.    Non noethérien. Considérons l'idéal des polynômes de terme constant nul et, par l'absurde, soit une famille finie génératrice de cet idéal. Pour , il existe un sous-ensemble fini tel que soit contenu dans l'idéal . L'union est finie, et est inclus dans l'idéal . Soit .  Si , alors on peut trouver une famille de polynômes tels que . En l'évaluant en pour , on trouve , ce qui est absurde.  On notera, par contre, que cet anneau est factoriel (pourquoi ?).    Non noethérien. Considérons l'idéal des suites dont les termes sont presque tous nuls. Si cet idéal était engendré par une famille finie, on trouverait un entier assez grand tel que n'importe quelle suite dont les termes sont presque tous nuls vérifie pour , ce qui est absurde.    Noethérien. Il est isomorphe au quotient de l'anneau noethérien par l'idéal , et tout quotient d'un anneau noethérien est noethérien.       Lorsque toute puissance de divise   Dans le corps des fractions rationnelles, on considère le sous-anneau engendré par les élements de et les fractions pour .    Montrer que n'est pas noethérien.    Montrer que l'idéal est maximal.    En particulier, on a trouvé un anneau non noethérien et un idéal engendré un nombre fini d'éléments tel que est noethérien.      La suite d'idéaux principaux est strictement croissante, mais n'est pas stationnaire. Si elle l'était, alors il existerait un entier pour lequel est un élément de , et donc il existerait tel que Comme est intègre, on peut simplifier par pour obtenir Aussi, comme tout élément de , s'écrit sous la forme pour un polynôme . En évaluant en la relation on trouve ce qui impossible car est un polynôme en (différent, donc, de l'inverse de ).    Les générateurs de sont tous dans , mais . Donc et est maximal.       Radical d'un idéal d'un anneau noethérien   Soit un idéal d'un anneau noethérien . Montrer qu'il existe un entier tel que     Soit un idéal d'un anneau noethérien . Puisque est noethérien, l'idéal est de type fini. Soit . On fixe un entier assez grand pour lequel pour tout .  Soit un entier et . Pour , on peut écrire avec . En faisant le produit, on trouve On veut choisir assez grand pour que chaque monôme contienne (au moins) un facteur . Pour cela, il suffit de prendre (la pire des situations étant lorsque contient -fois chaque élément ).  Comme est engendré par les produits , on a donc démontré que si , alors .     Dimension de Krull   Soit un anneau; une chaîne de longueur est une suite strictement croissante d'idéaux premiers de : On appelle dimension de Krull de le supremum des longueurs des chaînes de (pouvant être infinie). Si , il n'y a pas d'idéaux premiers et l'on pose .    Montrer que tout anneau intègre principal qui n'est pas un corps est de dimension .    Montrer qu'un anneau intègre est un corps si et seulement si     Montrer que pour tout idéal de , on a .    Montrer que Si est noethérien, c'est une égalité.  .        Si n'est pas un corps, il admet un idéal maximal non nul et la chaîne est de longueur . Ainsi .  Si sont deux idéaux premiers non nuls de , si et sont les irréductibles tels que et , alors et sont donc associés. Donc et .    Si est un corps, est l'unique idéal premier. En particulier, toute chaîne a longueur zéro.  Réciproquement, si , alors l'idéal est maximal et donc est un corps.    Soit la projection et soit une chaîne finie d'idéaux premiers de . Alors est une chaîne d'idéaux premiers de de longueur . Les inclusions restent strictes puisque est surjective. En prenant la borne supérieure sur , on obtient . Si , l'inégalité est immédiate par convention.    À partir d'une chaîne finie dans , on obtient dans la chaîne En effet, est intègre. Les premières inclusions restent strictes en considérant les polynômes constants. La dernière est stricte car est non nul modulo , et le quotient par le dernier idéal est , qui est intègre. En prenant la borne supérieure sur les longueurs , on obtient . Si , l'inégalité vaut avec la convention .      "
},
{
  "id": "sec-exercices-anneaux-noetheriens-2",
  "level": "2",
  "url": "sec-exercices-anneaux-noetheriens.html#sec-exercices-anneaux-noetheriens-2",
  "type": "Exercice",
  "number": "2.3.1",
  "title": "Mes premiers anneaux (non-)noethériens.",
  "body": " Mes premiers anneaux (non-)noethériens   Soit un corps. Parmi les anneaux suivants, lesquels sont noethériens ?    L'anneau des polynômes en un nombre fini de variables.    L'anneau en une infinité de variables.    L'anneau des suites à coefficients entiers.    L'anneau .        Noethérien. C'est le théorème de Hilbert.    Non noethérien. Considérons l'idéal des polynômes de terme constant nul et, par l'absurde, soit une famille finie génératrice de cet idéal. Pour , il existe un sous-ensemble fini tel que soit contenu dans l'idéal . L'union est finie, et est inclus dans l'idéal . Soit .  Si , alors on peut trouver une famille de polynômes tels que . En l'évaluant en pour , on trouve , ce qui est absurde.  On notera, par contre, que cet anneau est factoriel (pourquoi ?).    Non noethérien. Considérons l'idéal des suites dont les termes sont presque tous nuls. Si cet idéal était engendré par une famille finie, on trouverait un entier assez grand tel que n'importe quelle suite dont les termes sont presque tous nuls vérifie pour , ce qui est absurde.    Noethérien. Il est isomorphe au quotient de l'anneau noethérien par l'idéal , et tout quotient d'un anneau noethérien est noethérien.     "
},
{
  "id": "sec-exercices-anneaux-noetheriens-3",
  "level": "2",
  "url": "sec-exercices-anneaux-noetheriens.html#sec-exercices-anneaux-noetheriens-3",
  "type": "Exercice",
  "number": "2.3.2",
  "title": "Lorsque toute puissance de <span class=\"process-math\">\\(Y\\)<\/span> divise <span class=\"process-math\">\\(X\\)<\/span>.",
  "body": " Lorsque toute puissance de divise   Dans le corps des fractions rationnelles, on considère le sous-anneau engendré par les élements de et les fractions pour .    Montrer que n'est pas noethérien.    Montrer que l'idéal est maximal.    En particulier, on a trouvé un anneau non noethérien et un idéal engendré un nombre fini d'éléments tel que est noethérien.      La suite d'idéaux principaux est strictement croissante, mais n'est pas stationnaire. Si elle l'était, alors il existerait un entier pour lequel est un élément de , et donc il existerait tel que Comme est intègre, on peut simplifier par pour obtenir Aussi, comme tout élément de , s'écrit sous la forme pour un polynôme . En évaluant en la relation on trouve ce qui impossible car est un polynôme en (différent, donc, de l'inverse de ).    Les générateurs de sont tous dans , mais . Donc et est maximal.     "
},
{
  "id": "sec-exercices-anneaux-noetheriens-4",
  "level": "2",
  "url": "sec-exercices-anneaux-noetheriens.html#sec-exercices-anneaux-noetheriens-4",
  "type": "Exercice",
  "number": "2.3.3",
  "title": "Radical d’un idéal d’un anneau noethérien.",
  "body": " Radical d'un idéal d'un anneau noethérien   Soit un idéal d'un anneau noethérien . Montrer qu'il existe un entier tel que     Soit un idéal d'un anneau noethérien . Puisque est noethérien, l'idéal est de type fini. Soit . On fixe un entier assez grand pour lequel pour tout .  Soit un entier et . Pour , on peut écrire avec . En faisant le produit, on trouve On veut choisir assez grand pour que chaque monôme contienne (au moins) un facteur . Pour cela, il suffit de prendre (la pire des situations étant lorsque contient -fois chaque élément ).  Comme est engendré par les produits , on a donc démontré que si , alors .   "
},
{
  "id": "sec-exercices-anneaux-noetheriens-5",
  "level": "2",
  "url": "sec-exercices-anneaux-noetheriens.html#sec-exercices-anneaux-noetheriens-5",
  "type": "Exercice",
  "number": "2.3.4",
  "title": "Dimension de Krull.",
  "body": " Dimension de Krull   Soit un anneau; une chaîne de longueur est une suite strictement croissante d'idéaux premiers de : On appelle dimension de Krull de le supremum des longueurs des chaînes de (pouvant être infinie). Si , il n'y a pas d'idéaux premiers et l'on pose .    Montrer que tout anneau intègre principal qui n'est pas un corps est de dimension .    Montrer qu'un anneau intègre est un corps si et seulement si     Montrer que pour tout idéal de , on a .    Montrer que Si est noethérien, c'est une égalité.  .        Si n'est pas un corps, il admet un idéal maximal non nul et la chaîne est de longueur . Ainsi .  Si sont deux idéaux premiers non nuls de , si et sont les irréductibles tels que et , alors et sont donc associés. Donc et .    Si est un corps, est l'unique idéal premier. En particulier, toute chaîne a longueur zéro.  Réciproquement, si , alors l'idéal est maximal et donc est un corps.    Soit la projection et soit une chaîne finie d'idéaux premiers de . Alors est une chaîne d'idéaux premiers de de longueur . Les inclusions restent strictes puisque est surjective. En prenant la borne supérieure sur , on obtient . Si , l'inégalité est immédiate par convention.    À partir d'une chaîne finie dans , on obtient dans la chaîne En effet, est intègre. Les premières inclusions restent strictes en considérant les polynômes constants. La dernière est stricte car est non nul modulo , et le quotient par le dernier idéal est , qui est intègre. En prenant la borne supérieure sur les longueurs , on obtient . Si , l'inégalité vaut avec la convention .     "
},
{
  "id": "sec-exercices-localisation",
  "level": "1",
  "url": "sec-exercices-localisation.html",
  "type": "Section",
  "number": "2.4",
  "title": "Localisation",
  "body": " Localisation   Localiser en des unités ne change rien   Soit un anneau et un sous-ensemble multiplicatif des unités de . Montrer que le morphisme canonique est un isomorphisme.       Localisation d'un anneau réduit   Soit un anneau réduit et un sous-ensemble multiplicatif. Montrer que l'anneau localisé est réduit.    Soit un élément nilpotent. Il existe un entier tel que . Par définition de la localisation, il existe donc tel que . On en déduit que .  Comme est réduit, on a . Puisque , cela signifie que dans . Ainsi, est réduit.     Dimension et localisation   Soit un anneau et un sous-ensemble multiplicatif de . Montrer que Trouver un cas d'égalité, ainsi qu'un cas d'inégalité.       Localisation d'anneaux avec diviseurs de zéro     Soit un anneau commutatif unitaire et un élément régulier. Montrer que le noyau de l'application est l'idéal     Soit On notera encore par leur image dans .  et . Montrer que le noyau de est l'idéal . En déduire que .        L'anneau est la localisation de par rapport à l'ensemble multiplicatif . Pour , l'égalité dans cette localisation équivaut à l'existence de tel que , c'est-à-dire à l'existence de tel que . On obtient donc exactement le noyau annoncé.  En particulier, si est régulier (non diviseur de zéro), toutes ses puissances sont régulières et ce noyau est nul.    On note encore et leurs classes dans . Puisque , l'idéal est contenu dans le noyau de . Réciproquement, si appartient à ce noyau, il existe tel que . Dans , cette égalité impose que l'image de soit nulle, car est intègre. Ainsi, le noyau est exactement .  Le morphisme induit est donc injectif et envoie sur un élément inversible. Il se prolonge en un morphisme . Ce morphisme est injectif : si , alors , donc . Il est aussi surjectif : l'image de est nulle, donc toute fraction est égale à . On obtient l'isomorphisme voulu.       Interprétation géométrique : supprimer une composante  La relation montre qu'inverser un élément d'un anneau revient géométriquement à se restreindre le spectre.  L'anneau correspond à l'anneau des fonctions algébriques sur l'ensemble algébrique de . L'ensemble est la réunion des deux axes de coordonnées, à savoir . L'anneau porte toutefois une information supplémentaire : l'axe horizontal est simple, tandis que l'axe vertical apparaît avec multiplicité deux. La droite double a le même ensemble de points que la droite simple, mais possède une structure nilpotente que le dessin ne peut représenter que symboliquement.   Inverser supprime la droite verticale double et l'origine.    À gauche, les deux axes se rencontrent à l'origine. L'axe vertical est épaissi pour indiquer sa multiplicité deux. À droite, après inversion de X, il ne reste que l'axe horizontal privé de l'origine, marquée par un cercle vide.      Inverser consiste à ne conserver que les points où ne s'annule pas. Toute la composante verticale disparaît, ainsi que l'origine de la composante horizontale. Puisque est désormais inversible, la relation impose . Il reste donc une droite privée de l'origine : . La droite complexe poncturée est connexe, malgré les deux demi-droites visibles sur cette représentation réelle.     Soit et .    Montrer que l'élément de est idempotent.    En déduire que .    En déduire que , où désigne la localisation de par rapport à l'ensemble des éléments réguliers.      On pose et on note encore et les images des indéterminées dans les anneaux considérés.    Comme , on a . L'élément est donc idempotent.    Tout idempotent d'un anneau commutatif donne une décomposition en produit : l'application , définie par , est un isomorphisme d'anneaux, d'inverse . En effet, et . Les unités des deux facteurs sont respectivement et .  On considère le morphisme surjectif d'évaluation en . Elle annule tout multiple de , en particulier de , et donc passe au quotient L'élement est envoyé sur . Le morphisme d'étend aux localisations par dans l'anneau source et par dans l'anneau cible, donnant ainsi un morphisme toujours surjectif Le noyau de est l'idéal engendré par et donc il en est de même pour le noyau de dans . Comme Le théorème d'isomorphisme nous donne On répète le même argument pour la composante .    Posons et . Vérifions d'abord que est régulier dans . L'application , , est injective : un polynôme dont les deux images sont nulles est divisible par et par , donc par . L'image de est , qui est régulière puisque les deux anneaux et sont intègres. Ainsi, est régulier dans .  Plus généralement, si est régulier dans un anneau , alors est injectif et un élément est régulier dans si et seulement si est régulier dans . En effet, si est régulier et , il existe tel que , d'où . Réciproquement, si avec , alors et .  Localiser d'abord en , puis en tous les éléments réguliers, revient donc à localiser directement en tous les éléments réguliers : . En l'appliquant à et en utilisant la question précédente, on obtient .  Enfin, dans un produit de deux anneaux intègres , les éléments réguliers sont exactement les couples dont les deux composantes sont non nulles. Leur localisation est donc : tout couple de fractions est l'image de la fraction . On conclut que .       Interprétation géométrique : séparer les composantes  Pour , le schéma est la réunion de deux droites réduites : l'axe horizontal et l'axe vertical . Ces deux composantes se rencontrent à l'origine.  La fonction se restreint à sur l'axe horizontal et à sur l'axe vertical. Son lieu d'annulation a donc pour ensemble sous-jacent la seule origine. Inverser revient à retirer ce point : les deux droites deviennent disjointes.   Inverser retire le point de rencontre des deux composantes. Chaque droite poncturée représente une copie de , qui est connexe : il reste deux composantes connexes.    À gauche, les axes horizontal et vertical se rencontrent à l'origine. À droite, après inversion de X plus Y, l'origine est retirée. Les deux droites poncturées sont disjointes. La fonction idempotente e vaut un sur la composante horizontale et zéro sur la verticale.      Une fonction régulière sur une réunion disjointe est la donnée indépendante d'une fonction régulière sur chacune de ses composantes. C'est pourquoi l'anneau des fonctions de l'ouvert obtenu est un produit : . Les deux facteurs correspondent respectivement aux composantes horizontale et verticale.  L'élément vaut sur la composante horizontale, où , et sur la composante verticale, où . Il correspond donc à dans le produit précédent. Son idempotence exprime qu'il est la fonction caractéristique d'une composante ouverte et fermée. De même, correspond à .   "
},
{
  "id": "sec-exercices-localisation-2",
  "level": "2",
  "url": "sec-exercices-localisation.html#sec-exercices-localisation-2",
  "type": "Exercice",
  "number": "2.4.1",
  "title": "Localiser en des unités ne change rien.",
  "body": " Localiser en des unités ne change rien   Soit un anneau et un sous-ensemble multiplicatif des unités de . Montrer que le morphisme canonique est un isomorphisme.     "
},
{
  "id": "sec-exercices-localisation-3",
  "level": "2",
  "url": "sec-exercices-localisation.html#sec-exercices-localisation-3",
  "type": "Exercice",
  "number": "2.4.2",
  "title": "Localisation d’un anneau réduit.",
  "body": " Localisation d'un anneau réduit   Soit un anneau réduit et un sous-ensemble multiplicatif. Montrer que l'anneau localisé est réduit.    Soit un élément nilpotent. Il existe un entier tel que . Par définition de la localisation, il existe donc tel que . On en déduit que .  Comme est réduit, on a . Puisque , cela signifie que dans . Ainsi, est réduit.   "
},
{
  "id": "sec-exercices-localisation-4",
  "level": "2",
  "url": "sec-exercices-localisation.html#sec-exercices-localisation-4",
  "type": "Exercice",
  "number": "2.4.3",
  "title": "Dimension et localisation.",
  "body": " Dimension et localisation   Soit un anneau et un sous-ensemble multiplicatif de . Montrer que Trouver un cas d'égalité, ainsi qu'un cas d'inégalité.     "
},
{
  "id": "sec-exercices-localisation-5",
  "level": "2",
  "url": "sec-exercices-localisation.html#sec-exercices-localisation-5",
  "type": "Exercice",
  "number": "2.4.4",
  "title": "Localisation d’anneaux avec diviseurs de zéro.",
  "body": " Localisation d'anneaux avec diviseurs de zéro     Soit un anneau commutatif unitaire et un élément régulier. Montrer que le noyau de l'application est l'idéal     Soit On notera encore par leur image dans .  et . Montrer que le noyau de est l'idéal . En déduire que .        L'anneau est la localisation de par rapport à l'ensemble multiplicatif . Pour , l'égalité dans cette localisation équivaut à l'existence de tel que , c'est-à-dire à l'existence de tel que . On obtient donc exactement le noyau annoncé.  En particulier, si est régulier (non diviseur de zéro), toutes ses puissances sont régulières et ce noyau est nul.    On note encore et leurs classes dans . Puisque , l'idéal est contenu dans le noyau de . Réciproquement, si appartient à ce noyau, il existe tel que . Dans , cette égalité impose que l'image de soit nulle, car est intègre. Ainsi, le noyau est exactement .  Le morphisme induit est donc injectif et envoie sur un élément inversible. Il se prolonge en un morphisme . Ce morphisme est injectif : si , alors , donc . Il est aussi surjectif : l'image de est nulle, donc toute fraction est égale à . On obtient l'isomorphisme voulu.     "
},
{
  "id": "note-localisation-supprimer-composante",
  "level": "2",
  "url": "sec-exercices-localisation.html#note-localisation-supprimer-composante",
  "type": "Rappel",
  "number": "2.4.1",
  "title": "Interprétation géométrique : supprimer une composante.",
  "body": " Interprétation géométrique : supprimer une composante  La relation montre qu'inverser un élément d'un anneau revient géométriquement à se restreindre le spectre.  L'anneau correspond à l'anneau des fonctions algébriques sur l'ensemble algébrique de . L'ensemble est la réunion des deux axes de coordonnées, à savoir . L'anneau porte toutefois une information supplémentaire : l'axe horizontal est simple, tandis que l'axe vertical apparaît avec multiplicité deux. La droite double a le même ensemble de points que la droite simple, mais possède une structure nilpotente que le dessin ne peut représenter que symboliquement.   Inverser supprime la droite verticale double et l'origine.    À gauche, les deux axes se rencontrent à l'origine. L'axe vertical est épaissi pour indiquer sa multiplicité deux. À droite, après inversion de X, il ne reste que l'axe horizontal privé de l'origine, marquée par un cercle vide.      Inverser consiste à ne conserver que les points où ne s'annule pas. Toute la composante verticale disparaît, ainsi que l'origine de la composante horizontale. Puisque est désormais inversible, la relation impose . Il reste donc une droite privée de l'origine : . La droite complexe poncturée est connexe, malgré les deux demi-droites visibles sur cette représentation réelle.  "
},
{
  "id": "sec-exercices-localisation-7",
  "level": "2",
  "url": "sec-exercices-localisation.html#sec-exercices-localisation-7",
  "type": "Exercice",
  "number": "2.4.5",
  "title": "",
  "body": "  Soit et .    Montrer que l'élément de est idempotent.    En déduire que .    En déduire que , où désigne la localisation de par rapport à l'ensemble des éléments réguliers.      On pose et on note encore et les images des indéterminées dans les anneaux considérés.    Comme , on a . L'élément est donc idempotent.    Tout idempotent d'un anneau commutatif donne une décomposition en produit : l'application , définie par , est un isomorphisme d'anneaux, d'inverse . En effet, et . Les unités des deux facteurs sont respectivement et .  On considère le morphisme surjectif d'évaluation en . Elle annule tout multiple de , en particulier de , et donc passe au quotient L'élement est envoyé sur . Le morphisme d'étend aux localisations par dans l'anneau source et par dans l'anneau cible, donnant ainsi un morphisme toujours surjectif Le noyau de est l'idéal engendré par et donc il en est de même pour le noyau de dans . Comme Le théorème d'isomorphisme nous donne On répète le même argument pour la composante .    Posons et . Vérifions d'abord que est régulier dans . L'application , , est injective : un polynôme dont les deux images sont nulles est divisible par et par , donc par . L'image de est , qui est régulière puisque les deux anneaux et sont intègres. Ainsi, est régulier dans .  Plus généralement, si est régulier dans un anneau , alors est injectif et un élément est régulier dans si et seulement si est régulier dans . En effet, si est régulier et , il existe tel que , d'où . Réciproquement, si avec , alors et .  Localiser d'abord en , puis en tous les éléments réguliers, revient donc à localiser directement en tous les éléments réguliers : . En l'appliquant à et en utilisant la question précédente, on obtient .  Enfin, dans un produit de deux anneaux intègres , les éléments réguliers sont exactement les couples dont les deux composantes sont non nulles. Leur localisation est donc : tout couple de fractions est l'image de la fraction . On conclut que .     "
},
{
  "id": "note-localisation-separer-composantes",
  "level": "2",
  "url": "sec-exercices-localisation.html#note-localisation-separer-composantes",
  "type": "Rappel",
  "number": "2.4.3",
  "title": "Interprétation géométrique : séparer les composantes.",
  "body": " Interprétation géométrique : séparer les composantes  Pour , le schéma est la réunion de deux droites réduites : l'axe horizontal et l'axe vertical . Ces deux composantes se rencontrent à l'origine.  La fonction se restreint à sur l'axe horizontal et à sur l'axe vertical. Son lieu d'annulation a donc pour ensemble sous-jacent la seule origine. Inverser revient à retirer ce point : les deux droites deviennent disjointes.   Inverser retire le point de rencontre des deux composantes. Chaque droite poncturée représente une copie de , qui est connexe : il reste deux composantes connexes.    À gauche, les axes horizontal et vertical se rencontrent à l'origine. À droite, après inversion de X plus Y, l'origine est retirée. Les deux droites poncturées sont disjointes. La fonction idempotente e vaut un sur la composante horizontale et zéro sur la verticale.      Une fonction régulière sur une réunion disjointe est la donnée indépendante d'une fonction régulière sur chacune de ses composantes. C'est pourquoi l'anneau des fonctions de l'ouvert obtenu est un produit : . Les deux facteurs correspondent respectivement aux composantes horizontale et verticale.  L'élément vaut sur la composante horizontale, où , et sur la composante verticale, où . Il correspond donc à dans le produit précédent. Son idempotence exprime qu'il est la fonction caractéristique d'une composante ouverte et fermée. De même, correspond à .  "
},
{
  "id": "sec-exercices-anneaux-locaux",
  "level": "1",
  "url": "sec-exercices-anneaux-locaux.html",
  "type": "Section",
  "number": "2.5",
  "title": "Anneaux locaux",
  "body": " Anneaux locaux   Anneau local  Un anneau non nul est dit local si l'une des propriétés équivalentes suivantes est vérifiée.     possède un unique idéal maximal.    L'ensemble des éléments non inversibles de est un idéal.    Pour tout , soit est inversible, soit est inversible.    La somme de deux idéaux propres de est toujours propre.    Si désigne l'unique idéal maximal de , on appelle le corps résiduel de .    Équivalence des définitions     Vérifier que les points , , et sont équivalents.    Lorsque est local d'unique idéal maximal , montrer que .    Montrer que et sont les seuls idempotents de         Montrons que implique . L'idéal maximal est distinct de par définition et ne contient donc aucun élément inversible. Réciproquement, si n'est pas inversible, l'idéal est propre ; il est donc contenu dans un idéal maximal, nécessairement égal à . Ainsi, .  Montrons que implique . Si est un idéal, les éléments et ne peuvent pas appartenir tous deux à cet idéal, puisque leur somme vaut et que .  Montrons que implique . Soient deux idéaux propres. Si , on peut écrire avec et . Ni ni ne sont inversibles, ce qui est une contradiction.  Enfin, montrons que implique . Puisque , il possède au moins un idéal maximal. Si et étaient deux idéaux maximaux distincts, la maximalité de donnerait , ce qui contredirait .    L'égalité a été établie au début de la première question.    Soit un idempotent. L'égalité se réécrit . Si est inversible, on obtient , donc . Sinon, est inversible, et l'on obtient . Réciproquement, et sont des idempotents.       Mes premiers anneaux locaux   Parmi les anneaux suivants, lesquels sont des anneaux locaux ? Dans le cas où ils le sont, préciser l'idéal maximal et le corps résiduel.    L'anneau des entiers .    Pour un entier, l'anneau .    L'anneau des séries formelles sur un corps .    Pour un anneau local, l'anneau .    L'anneau dit des nombres duaux  .    L'anneau .        L'anneau n'est pas local : les idéaux et sont deux idéaux maximaux distincts.    Si , on obtient l'anneau nul, qui n'est pas local puisqu'il ne possède aucun idéal maximal.  Supposons . Par la correspondance des idéaux pour le quotient , les idéaux maximaux de sont les , où parcourt les nombres premiers divisant . Cet anneau est donc local si et seulement si pour un nombre premier et un entier . Dans ce cas, son idéal maximal est et son corps résiduel est .    Une série est inversible si et seulement si . En effet, si , le produit des termes constants de et vaut . Réciproquement, si , on écrit avec , et la série formelle est un inverse de ; chaque coefficient de cette somme ne fait intervenir qu'un nombre fini de termes.  Les éléments non inversibles forment donc l'idéal . Ainsi, est local, d'idéal maximal et de corps résiduel , l'isomorphisme étant induit par l'application qui associe à une série son terme constant.    On suppose local d'idéal maximal et de corps résiduel . Le même argument montre qu'une série n'est pas inversible dans si, et seulement si son terme constant n'est pas inversible, ce qui revient à . Ainsi les séries non inversibles sont exactement les éléments de l'idéal .  L'anneau est donc local d'idéal maximal et de corps résiduel .    Notons encore la classe de l'indéterminée dans . Tout élément s'écrit de manière unique , avec . Si , son inverse est . Si , il est de carré nul et ne peut donc pas être inversible. Les non-inversibles forment ainsi l'idéal . L'anneau est local, d'idéal maximal et de corps résiduel .    L'anneau n'est pas local : les idéaux et sont deux idéaux maximaux distincts, puisque les deux quotients correspondants sont isomorphes à .       Fabriquer des anneaux locaux   Soit un anneau et un idéal premier. Soit C'est un sous-ensemble multiplicatif. Pourquoi?  et l'anneau localisé .  Montrer que est un aneau local d'idéal maximal et de corps résiduel .    Puisque est un idéal premier, on a et le produit de deux éléments extérieurs à est encore extérieur à . Ainsi, est un sous-ensemble multiplicatif.  Le morphisme envoie tout élément de sur un élément inversible. Il induit donc un morphisme , donné par . Ce morphisme est surjectif : tout élément du corps des fractions s'écrit avec , c'est-à-dire .  De plus, si et seulement si . Son noyau est donc , et l'on obtient . En particulier, est un idéal maximal.  Enfin, un élément n'appartenant pas à vérifie et admet donc pour inverse , un élement de . Un idéal propre de ne contenant aucun élément inversible, il est nécessairement contenu dans . Ce dernier est donc l'unique idéal maximal.     Dimension locale à globale   Montrer la formule suivante pour un anneau commutatif quelconque:     Pour tout idéal maximal de , la correspondance des idéaux premiers par localisation donne une bijection, respectant les inclusions strictes, entre les idéaux premiers de et les idéaux premiers de contenus dans . Toute chaîne d'idéaux premiers de fournit donc une chaîne de même longueur dans . Ainsi, .  Réciproquement, soit une chaîne d'idéaux premiers de . Il existe un idéal maximal contenant . La même correspondance donne une chaîne , d'où . En prenant la borne supérieure des longueurs de toutes les chaînes, on obtient . Les deux inégalités donnent le résultat.  Si est finie, il existe une chaîne de longueur . En choisissant un idéal maximal contenant son dernier terme, l'argument précédent donne . Dans ce cas, la borne supérieure est bien un maximum. En dimension infinie, ce maximum n'existe pas nécessairement.     Lemme de Nakayama local   Soit un anneau local d'idéal maximal . Soit un -module de type fini vérifiant . En déduire que .    Choisissons une famille génératrice de dont le cardinal est minimal. Supposons . Comme , il existe tels que . Ainsi, .  L'élément est inversible : sinon il appartiendrait à , d'où . On en déduit que appartient au sous-module engendré par . Cette famille engendre donc , contrairement à la minimalité de . Par conséquent , donc .     Majorer la dimension locale   Soit un anneau local noethérien d'idéal maximal et de corps résiduel .    Montrer que admet une structure de -espace vectoriel de dimension finie.    Montrer que la dimension de sur est égal au nombre minimal de générateurs de l'idéal .    Il s'avère que l'on a l'inégalité . Trouver un cas d'égalité, ainsi qu'un cas d'inégalité.        Pour et , posons . Cette opération est bien définie : modifier par un élément de ou par un élément de ne modifie pas modulo . Elle fait de un espace vectoriel sur .  Comme est noethérien, il existe tels que . Leurs images engendrent sur , donc cet espace vectoriel est de dimension finie.    Posons . Toute famille de générateurs de a des images qui engendrent ; elle possède donc au moins éléments.  Réciproquement, choisissons dont les images forment une base de , et posons . Le fait que ces images engendrent le quotient donne . Le -module est de type fini et vérifie . Le lemme de Nakayama donne , donc . Ainsi est exactement le nombre minimal de générateurs de .    Pour un cas d'égalité, considérons . Cet anneau est local noethérien d'idéal maximal et de corps résiduel . Ses seuls idéaux premiers sont et . Ainsi . De plus, la classe de forme une base de : elle engendre ce quotient et n'est pas nulle, car entraînerait, par intégrité, . On a donc .  Pour un cas d'inégalité stricte, prenons , où l'on note encore la classe de l'indéterminée. Cet anneau est noethérien, car c'est un espace vectoriel de dimension finie sur . Son unique idéal premier est : tout idéal premier contient l'élément nilpotent , et est un corps. Ainsi , tandis que et est de dimension sur . Par conséquent, .      "
},
{
  "id": "sec-exercices-anneaux-locaux-2",
  "level": "2",
  "url": "sec-exercices-anneaux-locaux.html#sec-exercices-anneaux-locaux-2",
  "type": "Rappel",
  "number": "2.5.1",
  "title": "Anneau local.",
  "body": " Anneau local  Un anneau non nul est dit local si l'une des propriétés équivalentes suivantes est vérifiée.     possède un unique idéal maximal.    L'ensemble des éléments non inversibles de est un idéal.    Pour tout , soit est inversible, soit est inversible.    La somme de deux idéaux propres de est toujours propre.    Si désigne l'unique idéal maximal de , on appelle le corps résiduel de .  "
},
{
  "id": "sec-exercices-anneaux-locaux-3",
  "level": "2",
  "url": "sec-exercices-anneaux-locaux.html#sec-exercices-anneaux-locaux-3",
  "type": "Exercice",
  "number": "2.5.1",
  "title": "Équivalence des définitions.",
  "body": " Équivalence des définitions     Vérifier que les points , , et sont équivalents.    Lorsque est local d'unique idéal maximal , montrer que .    Montrer que et sont les seuls idempotents de         Montrons que implique . L'idéal maximal est distinct de par définition et ne contient donc aucun élément inversible. Réciproquement, si n'est pas inversible, l'idéal est propre ; il est donc contenu dans un idéal maximal, nécessairement égal à . Ainsi, .  Montrons que implique . Si est un idéal, les éléments et ne peuvent pas appartenir tous deux à cet idéal, puisque leur somme vaut et que .  Montrons que implique . Soient deux idéaux propres. Si , on peut écrire avec et . Ni ni ne sont inversibles, ce qui est une contradiction.  Enfin, montrons que implique . Puisque , il possède au moins un idéal maximal. Si et étaient deux idéaux maximaux distincts, la maximalité de donnerait , ce qui contredirait .    L'égalité a été établie au début de la première question.    Soit un idempotent. L'égalité se réécrit . Si est inversible, on obtient , donc . Sinon, est inversible, et l'on obtient . Réciproquement, et sont des idempotents.     "
},
{
  "id": "sec-exercices-anneaux-locaux-4",
  "level": "2",
  "url": "sec-exercices-anneaux-locaux.html#sec-exercices-anneaux-locaux-4",
  "type": "Exercice",
  "number": "2.5.2",
  "title": "Mes premiers anneaux locaux.",
  "body": " Mes premiers anneaux locaux   Parmi les anneaux suivants, lesquels sont des anneaux locaux ? Dans le cas où ils le sont, préciser l'idéal maximal et le corps résiduel.    L'anneau des entiers .    Pour un entier, l'anneau .    L'anneau des séries formelles sur un corps .    Pour un anneau local, l'anneau .    L'anneau dit des nombres duaux  .    L'anneau .        L'anneau n'est pas local : les idéaux et sont deux idéaux maximaux distincts.    Si , on obtient l'anneau nul, qui n'est pas local puisqu'il ne possède aucun idéal maximal.  Supposons . Par la correspondance des idéaux pour le quotient , les idéaux maximaux de sont les , où parcourt les nombres premiers divisant . Cet anneau est donc local si et seulement si pour un nombre premier et un entier . Dans ce cas, son idéal maximal est et son corps résiduel est .    Une série est inversible si et seulement si . En effet, si , le produit des termes constants de et vaut . Réciproquement, si , on écrit avec , et la série formelle est un inverse de ; chaque coefficient de cette somme ne fait intervenir qu'un nombre fini de termes.  Les éléments non inversibles forment donc l'idéal . Ainsi, est local, d'idéal maximal et de corps résiduel , l'isomorphisme étant induit par l'application qui associe à une série son terme constant.    On suppose local d'idéal maximal et de corps résiduel . Le même argument montre qu'une série n'est pas inversible dans si, et seulement si son terme constant n'est pas inversible, ce qui revient à . Ainsi les séries non inversibles sont exactement les éléments de l'idéal .  L'anneau est donc local d'idéal maximal et de corps résiduel .    Notons encore la classe de l'indéterminée dans . Tout élément s'écrit de manière unique , avec . Si , son inverse est . Si , il est de carré nul et ne peut donc pas être inversible. Les non-inversibles forment ainsi l'idéal . L'anneau est local, d'idéal maximal et de corps résiduel .    L'anneau n'est pas local : les idéaux et sont deux idéaux maximaux distincts, puisque les deux quotients correspondants sont isomorphes à .     "
},
{
  "id": "sec-exercices-anneaux-locaux-5",
  "level": "2",
  "url": "sec-exercices-anneaux-locaux.html#sec-exercices-anneaux-locaux-5",
  "type": "Exercice",
  "number": "2.5.3",
  "title": "Fabriquer des anneaux locaux.",
  "body": " Fabriquer des anneaux locaux   Soit un anneau et un idéal premier. Soit C'est un sous-ensemble multiplicatif. Pourquoi?  et l'anneau localisé .  Montrer que est un aneau local d'idéal maximal et de corps résiduel .    Puisque est un idéal premier, on a et le produit de deux éléments extérieurs à est encore extérieur à . Ainsi, est un sous-ensemble multiplicatif.  Le morphisme envoie tout élément de sur un élément inversible. Il induit donc un morphisme , donné par . Ce morphisme est surjectif : tout élément du corps des fractions s'écrit avec , c'est-à-dire .  De plus, si et seulement si . Son noyau est donc , et l'on obtient . En particulier, est un idéal maximal.  Enfin, un élément n'appartenant pas à vérifie et admet donc pour inverse , un élement de . Un idéal propre de ne contenant aucun élément inversible, il est nécessairement contenu dans . Ce dernier est donc l'unique idéal maximal.   "
},
{
  "id": "sec-exercices-anneaux-locaux-6",
  "level": "2",
  "url": "sec-exercices-anneaux-locaux.html#sec-exercices-anneaux-locaux-6",
  "type": "Exercice",
  "number": "2.5.4",
  "title": "Dimension locale à globale.",
  "body": " Dimension locale à globale   Montrer la formule suivante pour un anneau commutatif quelconque:     Pour tout idéal maximal de , la correspondance des idéaux premiers par localisation donne une bijection, respectant les inclusions strictes, entre les idéaux premiers de et les idéaux premiers de contenus dans . Toute chaîne d'idéaux premiers de fournit donc une chaîne de même longueur dans . Ainsi, .  Réciproquement, soit une chaîne d'idéaux premiers de . Il existe un idéal maximal contenant . La même correspondance donne une chaîne , d'où . En prenant la borne supérieure des longueurs de toutes les chaînes, on obtient . Les deux inégalités donnent le résultat.  Si est finie, il existe une chaîne de longueur . En choisissant un idéal maximal contenant son dernier terme, l'argument précédent donne . Dans ce cas, la borne supérieure est bien un maximum. En dimension infinie, ce maximum n'existe pas nécessairement.   "
},
{
  "id": "sec-exercices-anneaux-locaux-7",
  "level": "2",
  "url": "sec-exercices-anneaux-locaux.html#sec-exercices-anneaux-locaux-7",
  "type": "Exercice",
  "number": "2.5.5",
  "title": "Lemme de Nakayama local.",
  "body": " Lemme de Nakayama local   Soit un anneau local d'idéal maximal . Soit un -module de type fini vérifiant . En déduire que .    Choisissons une famille génératrice de dont le cardinal est minimal. Supposons . Comme , il existe tels que . Ainsi, .  L'élément est inversible : sinon il appartiendrait à , d'où . On en déduit que appartient au sous-module engendré par . Cette famille engendre donc , contrairement à la minimalité de . Par conséquent , donc .   "
},
{
  "id": "sec-exercices-anneaux-locaux-8",
  "level": "2",
  "url": "sec-exercices-anneaux-locaux.html#sec-exercices-anneaux-locaux-8",
  "type": "Exercice",
  "number": "2.5.6",
  "title": "Majorer la dimension locale.",
  "body": " Majorer la dimension locale   Soit un anneau local noethérien d'idéal maximal et de corps résiduel .    Montrer que admet une structure de -espace vectoriel de dimension finie.    Montrer que la dimension de sur est égal au nombre minimal de générateurs de l'idéal .    Il s'avère que l'on a l'inégalité . Trouver un cas d'égalité, ainsi qu'un cas d'inégalité.        Pour et , posons . Cette opération est bien définie : modifier par un élément de ou par un élément de ne modifie pas modulo . Elle fait de un espace vectoriel sur .  Comme est noethérien, il existe tels que . Leurs images engendrent sur , donc cet espace vectoriel est de dimension finie.    Posons . Toute famille de générateurs de a des images qui engendrent ; elle possède donc au moins éléments.  Réciproquement, choisissons dont les images forment une base de , et posons . Le fait que ces images engendrent le quotient donne . Le -module est de type fini et vérifie . Le lemme de Nakayama donne , donc . Ainsi est exactement le nombre minimal de générateurs de .    Pour un cas d'égalité, considérons . Cet anneau est local noethérien d'idéal maximal et de corps résiduel . Ses seuls idéaux premiers sont et . Ainsi . De plus, la classe de forme une base de : elle engendre ce quotient et n'est pas nulle, car entraînerait, par intégrité, . On a donc .  Pour un cas d'inégalité stricte, prenons , où l'on note encore la classe de l'indéterminée. Cet anneau est noethérien, car c'est un espace vectoriel de dimension finie sur . Son unique idéal premier est : tout idéal premier contient l'élément nilpotent , et est un corps. Ainsi , tandis que et est de dimension sur . Par conséquent, .     "
},
{
  "id": "sec-app-polynomiales",
  "level": "1",
  "url": "sec-app-polynomiales.html",
  "type": "Section",
  "number": "3.1",
  "title": "Applications polynomiales",
  "body": " Applications polynomiales   Le cas des corps finis   On suppose que est un corps fini à éléments.    Montrer que toute application est polynomiale.    Montrer que l'on a un isomorphisme de -algèbres En déduire que chaque fonction possède un unique représentant de degré strictement inférieur à en chaque variable.         "
},
{
  "id": "sec-app-polynomiales-2",
  "level": "2",
  "url": "sec-app-polynomiales.html#sec-app-polynomiales-2",
  "type": "Exercice",
  "number": "3.1.1",
  "title": "Le cas des corps finis.",
  "body": " Le cas des corps finis   On suppose que est un corps fini à éléments.    Montrer que toute application est polynomiale.    Montrer que l'on a un isomorphisme de -algèbres En déduire que chaque fonction possède un unique représentant de degré strictement inférieur à en chaque variable.        "
},
{
  "id": "references",
  "level": "1",
  "url": "references.html",
  "type": "Références",
  "number": "",
  "title": "References",
  "body": " References   Jean-François Dat  Algèbre commutative et introduction à la géométrie algébrique  Sorbonne Université  2026-2027  Page   "
},
{
  "id": "backmatter-3",
  "level": "1",
  "url": "backmatter-3.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
