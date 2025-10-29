<?php

namespace App\Entity;

use App\Repository\ChecklistColorChangeRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistColorChangeRepository::class)]
class ChecklistColorChange extends Question
{
    
}
