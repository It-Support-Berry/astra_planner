<?php

namespace App\Entity;

use App\Repository\ChecklistLeakageRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistLeakageRepository::class)]
class ChecklistLeakage extends Question
{
    
}
