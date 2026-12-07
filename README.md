#Description

SecurePass est une application web de génération de mots de passe aléatoires. L'utilisateur choisit ses critères (longueur, majuscules, minuscules, chiffres, symboles, exclusion des caractères ambigus), puis l'application génère un mot de passe qu'il peut copier en un clic. Une barre indique la force du mot de passe obtenu.

Lien GitHub Pages
Site SecurePass: https://rayen-cyber2.github.io/Rayen_feki_generateur_password/
lien de depot:  https://github.com/Rayen-cyber2/Rayen_feki_generateur_password
##Nouveautés explorées
Génération aléatoire avec Math.random() et Math.floor()
Mélange d'un tableau avec l'algorithme de Fisher-Yates
Manipulation du DOM (getElementById, addEventListener, classList, createElement)
Copie dans le presse-papiers avec navigator.clipboard.writeText()
Animations CSS (@keyframes, transition) pour les boutons, les cases à cocher et les messages
Effet d'onde (ripple) créé dynamiquement en JavaScript sur le bouton « Générer »
Calcul de la force d'un mot de passe à partir de l'entropie (longueur × log2 de la taille de l'alphabet)
Utilisation de Git et GitHub pour versionner et partager le projet
Difficultés rencontrées
Garantir qu'au moins un caractère de chaque type coché apparaisse dans le mot de passe
Gérer le cas où l'utilisateur ne coche aucun critère
Relancer une animation CSS à chaque clic
Faire fonctionner la copie sur tous les navigateurs
Évaluer la force d'un mot de passe de manière cohérente
Solutions apportées
Ajout d'un caractère de chaque jeu choisi au départ, complétion avec le reste de l'alphabet, puis mélange du tableau (Fisher-Yates)
Affichage d'un message d'erreur animé (secousse) quand aucun critère n'est sélectionné
Retrait puis réajout de la classe CSS en forçant un recalcul (offsetWidth) pour rejouer l'animation
Ajout d'une solution de secours avec document.execCommand("copy") si l'API clipboard échoue
Calcul de l'entropie en bits et classement en quatre niveaux : Faible, Moyen, Fort, Très fort

