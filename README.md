***#Description***

SecurePass est une application web de génération de mots de passe aléatoires. L'utilisateur choisit ses critères (longueur, majuscules, minuscules, chiffres, symboles, exclusion des caractères ambigus), puis l'application génère un mot de passe qu'il peut copier en un clic. Une barre indique la force du mot de passe obtenu.

**##Lien GitHub Pages**
Site SecurePass: https://rayen-cyber2.github.io/Rayen_feki_generateur_password/
lien de depot:  https://github.com/Rayen-cyber2/Rayen_feki_generateur_password

***##Nouveautés explorées***
Génération aléatoire avec Math.random() et Math.floor()
Manipulation du DOM (getElementById, addEventListener, classList, createElement)
Copie dans le presse-papiers avec navigator.clipboard.writeText()
Calcul de la force d'un mot de passe
Utilisation de Git et GitHub pour versionner et partager le projet

***##Difficultés rencontrées***
Garantir qu'au moins un caractère de chaque type coché apparaisse dans le mot de passe
Gérer le cas où l'utilisateur ne coche aucun critère
Évaluer la force d'un mot de passe de manière cohérente

***##Solutions apportées***
Ajout d'un caractère de chaque jeu choisi au départ, complétion avec le reste de l'alphabet, puis mélange du tableau 
Affichage d'un message d'erreur quand aucun critère n'est sélectionné
Calcul de l'entropie en bits et classement en quatre niveaux : Faible, Moyen, Fort, Très fort

