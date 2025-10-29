<?php

namespace App\Entity;

use App\Repository\AtelierResponseItemRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: AtelierResponseItemRepository::class)]
class AtelierResponseItem
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?ChecklistAtelier $question = null;

    #[ORM\ManyToOne(inversedBy: 'atelierResponseItems')]
    #[ORM\JoinColumn(nullable: false)]
    private ?Atelier $atelier = null;

    #[ORM\Column]
    private ?bool $response = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getQuestion(): ?ChecklistAtelier
    {
        return $this->question;
    }

    public function setQuestion(?ChecklistAtelier $question): static
    {
        $this->question = $question;

        return $this;
    }

    public function getAtelier(): ?Atelier
    {
        return $this->atelier;
    }

    public function setAtelier(?Atelier $atelier): static
    {
        $this->atelier = $atelier;

        return $this;
    }

    public function getResponse(): ?bool
    {
        return $this->response;
    }

    public function setResponse(bool $response): static
    {
        $this->response = $response;

        return $this;
    }
}
