<?php

// src/Service/CommonService.php

namespace App\Service;

use App\Entity\User;

class CommonService
{
    /**
     * Méthode qui permet de retourner les initiales de la personne connectée
     * Cette fonction récupère les initiales (prénom et du nom) de l'utilisateur connecté
     * @param User $user L'objet utilisateur contenant les informations sur le prénom et le nom.
     * @return string Les initiales de l'utilisateur en majuscule.
     */
    public function getInitialsOfUser($user): string
    {
        $firstName = $user->getFirstName();
        $lastName = $user->getLastName();
        
        $firstLetterFirstName = mb_substr($firstName, 0, 1, 'UTF-8');
        $firstLetterLastName = mb_substr($lastName, 0, 1, 'UTF-8');

        return strtoupper($firstLetterFirstName . $firstLetterLastName);
    }
}


