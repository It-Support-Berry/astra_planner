<?php

namespace App\Entity;

use App\Repository\ChecklistAtelierRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistAtelierRepository::class)]
class ChecklistAtelier extends Question
{
}
