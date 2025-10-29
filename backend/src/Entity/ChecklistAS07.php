<?php

namespace App\Entity;

use App\Repository\ChecklistAS07Repository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistAS07Repository::class)]
class ChecklistAS07 extends Question
{
}
