<?php

namespace App\Entity;

use App\Repository\ChecklistToConfirmPlanningRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistToConfirmPlanningRepository::class)]
class ChecklistToConfirmPlanning extends Question
{
    
}
