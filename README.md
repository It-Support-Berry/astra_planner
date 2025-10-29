#  Application Astra planner

## Introduction
 
Ce projet est une application web conçue pour digitaliser et moderniser les processus industriels traditionnellement gérés via des documents papier ou des fichiers Excel. L'objectif principal est de fournir un outil collaboratif centralisé qui améliore l'efficacité, la traçabilité, et la communication au sein de l'équipe.

 ## Technologies utilisées :
 - Symfony
 - Next.js
 - Apache
 - MySql
 - Pm2
 ## Les prérequis : 
 - PHP 8.2.4
- Composer 2.7.6  (pour gérer les dépendances PHP)
- Nodejs 20.14.0 (pour gérer les dépendances JavaScript)

## Dépendances Principales
### Backend : 
- Symfony :  Framework principal pour le backend
- Doctrine ORM : Gestion des bases de données.
- Lexik JWT Authentication Bundle : Pour l'authentification via JWT.
- EasyAdmin : Pour l'administration simplifiée.

###  Frontend (Next.js)
- Next.js : Framework React pour le frontend.
- Ant Design : Bibliothèque de composants UI.
- Axios : Librairie pour les requêtes HTTP.
- Chartjs : Librairie pour les graphes
## Installation des dépendances et lancement :

- **Backend (Symfony) :** Exécutez ***composer install***  à la racine du backend pour installer les dépendances PHP. 
- **Frontend (Next.js) :**  Exécutez **npm install** à la racine du frontend pour installer les dépendances JavaScript.

- **Pm2 :** Exécutez **pm2 start ecosystem.config.js** à la racine du frontend pour lancer l’application et par la suite **pm2 save**  pour sauvegarder le fonctionnement.

## Les fonctionnalités : 
**1. MachineController :** Permet de récupérer la liste des machines actives

**2. TeamController :** Récupérer la liste des équipes actives.

**3. UserController :** Permet de créer le compte d’un utilisateur et de modifier son mot de passe.

**4.  ActionPlanController :** Permet de créer un plan d’action, de récupérer (la liste et les détails) et d’appliquer une recherche par mot clé ou par date.
**5. AtelierController :** Permet de créer un tour atelier, de récupérer la liste et les détails (ancienne et nouvelle version) et d’appliquer une recherche par mot clé ou/et par date.

**6. ChecklistController :** Permet de récupérer la liste des différentes checklists, créer une checklist pour associer à une planification, modifier la checklist en validant tous les éléments de la liste et confirmer la validation d’une planification avec checklist.

**7. ControlController :** Permet de récupérer les défauts de contrôle, la liste et les détails (anciennes et nouvelle version) de contrôle, de créer, modifier, valider, supprimer, confirmer pour certain type de contrôle et d’appliquer une recherche par mot clé ou/et par date.

**8. DysfunctionController :** Permet de récupérer la liste et les détails (anciennes et nouvelle version) des aléas (type aléa et sécurité), de créer, modifier ou valider, supprimer un aléa, d’appliquer une recherche par mot clé ou/et par date et une recherche par nombre de jour.

**9. HomeController :**  Permet de récupérer la liste des aléas, contrôles, planification, Fuite qui sont en cours mais aussi la liste des planifications en attentes de confirmation.

**10. LeakageController :** Permet de créer, modifier, supprimer les fuites, récupérer la checklist, la liste des fuites validés et d’appliquer une recherche par mot clé ou/et par date.

**11. PlanningController :**  Permet de récupérer les motifs de planification, la liste et les détails (anciennes et nouvelle version) de planification et les planifications oubliées, de créer, modifier, valider, supprimer une planification et d’appliquer une recherche par mot clé ou/et par date.

**12.DashboardController :** permet de lister tous les éléments qui sont affichés dans l’espace d’administration.

## Configuration Apache :
Pour configurer apache, on a besoin de 2 fichiers :

**- Httpd :**  qui se trouve dans :  **C:\Apache24\conf**  pour y ajouter la configuration de php, le numéro de port à utiliser et les différents (Include) nécessaires.

**- httpd-vhosts :** qui se trouve dans  **C:\Apache24\conf\extra** pour y ajouter le chemin qui mène a l’application, le nom qu’on souhaite donner à l’application et faire une configuration en fonction du type d’application et les restrictions souhaitées.

**- Hots :** qui est dans **C:\Windows\System32\drivers\etc** pour associer le nom de domaine à l’adresse ip du serveur afin de rendre l’application disponible.
