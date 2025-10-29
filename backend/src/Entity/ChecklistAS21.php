<?php

namespace App\Entity;

use App\Repository\ChecklistAS21Repository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistAS21Repository::class)]
class ChecklistAS21 extends Question
{
}
