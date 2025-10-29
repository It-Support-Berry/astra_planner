<?php

namespace App\Entity;

use App\Repository\LeakageResponseItemRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: LeakageResponseItemRepository::class)]
class LeakageResponseItem
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 10)]
    private ?string $response = null;

    #[ORM\Column(length: 10)]
    private ?string $name = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?ChecklistLeakage $question = null;

    #[ORM\ManyToOne(inversedBy: 'leakageResponseItems')]
    #[ORM\JoinColumn(nullable: false)]
    private ?Leakage $leakage = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getResponse(): ?string
    {
        return $this->response;
    }

    public function setResponse(string $response): static
    {
        $this->response = $response;

        return $this;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;

        return $this;
    }

    public function getQuestion(): ?ChecklistLeakage
    {
        return $this->question;
    }

    public function setQuestion(?ChecklistLeakage $question): static
    {
        $this->question = $question;

        return $this;
    }

    public function getLeakage(): ?Leakage
    {
        return $this->leakage;
    }

    public function setLeakage(?Leakage $leakage): static
    {
        $this->leakage = $leakage;

        return $this;
    }
}
