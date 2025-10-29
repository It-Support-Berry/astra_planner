<?php

namespace App\Entity;

use App\Repository\ChecklistAS04Repository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ChecklistAS04Repository::class)]
class ChecklistAS04 extends Question
{
}
