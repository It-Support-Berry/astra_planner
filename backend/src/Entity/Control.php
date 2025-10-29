<?php

namespace App\Entity;

use App\Repository\ControlRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ControlRepository::class)]
class Control
{

    public function __construct(){
        $this->createdAt = new \DateTimeImmutable();
    }

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?ControlDefault $defaults = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Machine $machine = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $tint = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $article = null;

    #[ORM\Column(length: 50, nullable: true)]
    private ?string $number_turn = null;

    #[ORM\Column(nullable: true)]
    private ?bool $stoped = false;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $mold = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $description = null;

    #[ORM\Column(type: 'datetime_immutable', nullable: true)]
    private ?\DateTimeImmutable $createdAt = null;

    #[ORM\Column(type: 'datetime_immutable', nullable: true)]
    private ?\DateTimeImmutable $updatedAt = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $descriptionResolve = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $status = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $userControl = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: true)]
    private ?User $userResolve = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Team $team = null;

    #[ORM\Column(length: 15, nullable: true)]
    private ?string $state = "control";


    public function isStoped(): ?bool
    {
        return $this->stoped;
    }

    public function setStoped(?bool $stoped): static
    {
        $this->stoped = $stoped;

        return $this;
    }

    public function getMold(): ?string
    {
        return $this->mold;
    }

    public function setMold(?string $mold): static
    {
        $this->mold = $mold;

        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $description): static
    {
        $this->description = $description;

        return $this;
    }


    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(?\DateTimeImmutable $createdAt): static
    {
        $this->createdAt = $createdAt;

        return $this;
    }

    public function getUpdatedAt(): ?\DateTimeImmutable
    {
        return $this->updatedAt;
    }

    public function setUpdatedAt(?\DateTimeImmutable $updatedAt): static
    {
        $this->updatedAt = $updatedAt;

        return $this;
    }

    public function getDescriptionResolve(): ?string
    {
        return $this->descriptionResolve;
    }

    public function setDescriptionResolve(string $descriptionResolve): static
    {
        $this->descriptionResolve = $descriptionResolve;

        return $this;
    }


    public function getStatus(): ?string
    {
        return $this->status;
    }

    public function setStatus(?string $status): static
    {
        $this->status = $status;

        return $this;
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    /**
     * Get the value of tint
     */ 
    public function getTint()
    {
        return $this->tint;
    }

    /**
     * Set the value of tint
     *
     * @return  self
     */ 
    public function setTint($tint)
    {
        $this->tint = $tint;

        return $this;
    }

    /**
     * Get the value of article
     */ 
    public function getArticle()
    {
        return $this->article;
    }

    /**
     * Set the value of article
     *
     * @return  self
     */ 
    public function setArticle($article)
    {
        $this->article = $article;

        return $this;
    }

    /**
     * Get the value of number_turn
     */ 
    public function getNumberTurn()
    {
        return $this->number_turn;
    }

    /**
     * Set the value of number_turn
     *
     * @return  self
     */ 
    public function setNumberTurn($number_turn)
    {
        $this->number_turn = $number_turn;

        return $this;
    }

    public function getUserControl(): ?User
    {
        return $this->userControl;
    }

    public function setUserControl(?User $userControl): static
    {
        $this->userControl = $userControl;

        return $this;
    }

    public function getUserResolve(): ?User
    {
        return $this->userResolve;
    }

    public function setUserResolve(?User $userResolve): static
    {
        $this->userResolve = $userResolve;

        return $this;
    }

    public function getDefaults(): ?ControlDefault
    {
        return $this->defaults;
    }

    public function setDefaults(?ControlDefault $defaults): static
    {
        $this->defaults = $defaults;

        return $this;
    }

    public function getMachine(): ?Machine
    {
        return $this->machine;
    }

    public function setMachine(?Machine $machine): static
    {
        $this->machine = $machine;

        return $this;
    }

    public function getTeam(): ?Team
    {
        return $this->team;
    }

    public function setTeam(?Team $team): static
    {
        $this->team = $team;

        return $this;
    }

    public function getState(): ?string
    {
        return $this->state;
    }

    public function setState(string $state): static
    {
        $this->state = $state;

        return $this;
    }
}
