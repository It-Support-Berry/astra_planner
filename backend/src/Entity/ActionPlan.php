<?php

namespace App\Entity;

use App\Repository\ActionPlanRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ActionPlanRepository::class)]
class ActionPlan
{
    
    public function __construct()
    {
        $this->machine = new ArrayCollection();
        $this->createdAt = new \DateTimeImmutable();
    }


    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToMany(targetEntity: Machine::class)]
    private Collection $machine;


    #[ORM\Column(type: Types::TEXT)]
    private ?string $defaults = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $solution = null;

    #[ORM\Column(type: 'datetime_immutable')]
    private ?\DateTimeImmutable $createdAt = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $user = null;

    #[ORM\ManyToOne]
    private ?Team $team = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    /**
     * @return Collection<int, Machine>
     */
    public function getMachine(): Collection
    {
        return $this->machine;
    }

    public function addMachine(Machine $machine): static
    {
        if (!$this->machine->contains($machine)) {
            $this->machine->add($machine);
        }

        return $this;
    }

    public function removeMachine(Machine $machine): static
    {
        $this->machine->removeElement($machine);

        return $this;
    }

    public function getDefaults(): ?string
    {
        return $this->defaults;
    }

    public function setDefaults(string $defaults): static
    {
        $this->defaults = $defaults;

        return $this;
    }

    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeImmutable $createdAt): static
    {
        $this->createdAt = $createdAt;

        return $this;
    }

    public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(?User $user): static
    {
        $this->user = $user;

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

    public function getSolution()
    {
        return $this->solution;
    }

    public function setSolution($solution)
    {
        $this->solution = $solution;

        return $this;
    }
}