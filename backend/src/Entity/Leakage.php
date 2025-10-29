<?php

namespace App\Entity;

use App\Repository\LeakageRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: LeakageRepository::class)]
class Leakage
{

    public function __construct(){
        $this->createdAt = new \DateTimeImmutable();
        $this->leakageResponseItems = new ArrayCollection();
    }

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Team $team = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $description = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Machine $machine = null;

    #[ORM\Column(type: 'datetime_immutable')]
    private ?\DateTimeImmutable $createdAt = null;


    #[ORM\Column(type: 'datetime_immutable', nullable: true)]
    private ?\DateTimeImmutable $updatedAt = null;

    #[ORM\Column(length: 25)]
    private ?string $state = "current";

    #[ORM\ManyToOne]
    private ?User $user = null;

    #[ORM\OneToMany(mappedBy: 'leakage', targetEntity: LeakageResponseItem::class, cascade: ['remove'])]
    private Collection $leakageResponseItems;

    public function getId(): ?int
    {
        return $this->id;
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

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $description): static
    {
        $this->description = $description;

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

    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeImmutable $createdAt): static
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

    public function getState(): ?string
    {
        return $this->state;
    }

    public function setState(string $state): static
    {
        $this->state = $state;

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

    /**
     * @return Collection<int, LeakageResponseItem>
     */
    public function getLeakageResponseItems(): Collection
    {
        return $this->leakageResponseItems;
    }

    public function addLeakageResponseItem(LeakageResponseItem $leakageResponseItem): static
    {
        if (!$this->leakageResponseItems->contains($leakageResponseItem)) {
            $this->leakageResponseItems->add($leakageResponseItem);
            $leakageResponseItem->setLeakage($this);
        }

        return $this;
    }

    public function removeLeakageResponseItem(LeakageResponseItem $leakageResponseItem): static
    {
        if ($this->leakageResponseItems->removeElement($leakageResponseItem)) {
            // set the owning side to null (unless already changed)
            if ($leakageResponseItem->getLeakage() === $this) {
                $leakageResponseItem->setLeakage(null);
            }
        }

        return $this;
    }

}
