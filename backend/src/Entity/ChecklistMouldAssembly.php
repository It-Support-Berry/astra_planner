<?php

namespace App\Entity;

use App\Repository\ChecklistMouldAssemblyRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistMouldAssemblyRepository::class)]
class ChecklistMouldAssembly extends Question
{
   
}
