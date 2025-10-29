<?php

namespace App\Entity;

use App\Repository\PlanningRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: PlanningRepository::class)]
class Planning
{
    public function __construct(){
        $this->createdAt = new \DateTimeImmutable();
        $this->machine = new ArrayCollection();
        $this->planningResponseItem = new ArrayCollection();
    }

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToMany(targetEntity: Machine::class)]
    private Collection $machine;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Team $team = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?PlanningPurpose $planningPurpose = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $userPlanning = null;

    #[ORM\Column(type: Types::DATE_MUTABLE, nullable: true)]
    private ?\DateTimeInterface $date = null;

    #[ORM\Column]
    private ?\DateTimeImmutable $createdAt = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $descriptionPlanning = null;

    #[ORM\ManyToOne]
    private ?User $userValidator = null;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $updatedAt = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $validationDescription = null;

    #[ORM\Column(length: 50, nullable: true)]
    private ?string $numberOf = null;

    #[ORM\Column(nullable: true)]
    private ?bool $isUrgent = null;

    #[ORM\Column(length: 50)]
    private ?string $state = "schedule";

    #[ORM\Column(nullable: true)]
    private ?string $number = null;

    #[ORM\Column(nullable: true)]
    private ?float $cycle = null;

    #[ORM\Column]
    private ?bool $checklist = false;

    #[ORM\Column(length: 10)]
    private ?string $type = "planning";

    #[ORM\OneToMany(mappedBy: 'planning', targetEntity: PlanningResponseItem::class)]
    private Collection $planningResponseItem;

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

    public function getTeam(): ?Team
    {
        return $this->team;
    }

    public function setTeam(?Team $team): static
    {
        $this->team = $team;

        return $this;
    }

    public function getPlanningPurpose(): ?PlanningPurpose
    {
        return $this->planningPurpose;
    }

    public function setPlanningPurpose(?PlanningPurpose $planningPurpose): static
    {
        $this->planningPurpose = $planningPurpose;

        return $this;
    }

    public function getUserPlanning(): ?User
    {
        return $this->userPlanning;
    }

    public function setUserPlanning(?User $userPlanning): static
    {
        $this->userPlanning = $userPlanning;

        return $this;
    }

    public function getDate(): ?\DateTimeInterface
    {
        return $this->date;
    }

    public function setDate(\DateTimeInterface $date): static
    {
        $this->date = $date;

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

    public function getDescriptionPlanning(): ?string
    {
        return $this->descriptionPlanning;
    }

    public function setDescriptionPlanning(?string $descriptionPlanning): static
    {
        $this->descriptionPlanning = $descriptionPlanning;

        return $this;
    }

    public function getUserValidator(): ?User
    {
        return $this->userValidator;
    }

    public function setUserValidator(?User $userValidator): static
    {
        $this->userValidator = $userValidator;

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

    public function getValidationDescription(): ?string
    {
        return $this->validationDescription;
    }

    public function setValidationDescription(?string $validationDescription): static
    {
        $this->validationDescription = $validationDescription;

        return $this;
    }

    public function getNumberOf(): ?string
    {
        return $this->numberOf;
    }

    public function setNumberOf(?string $numberOf): static
    {
        $this->numberOf = $numberOf;

        return $this;
    }

    public function isUrgent(): ?bool
    {
        return $this->isUrgent;
    }

    public function setIsUrgent(?bool $isUrgent): static
    {
        $this->isUrgent = $isUrgent;

        return $this;
    }

    public function getCycle(): ?float
    {
        return $this->cycle;
    }

    public function setCycle(?float $cycle): static
    {
        $this->cycle = $cycle;

        return $this;
    }

    public function isChecklist(): ?bool
    {
        return $this->checklist;
    }

    public function setChecklist(bool $checklist): static
    {
        $this->checklist = $checklist;

        return $this;
    }

    public function getType(): ?string
    {
        return $this->type;
    }

    public function setType(string $type): static
    {
        $this->type = $type;

        return $this;
    }

    /**
     * Get the value of state
     */ 
    public function getState()
    {
        return $this->state;
    }

    /**
     * Set the value of state
     *
     * @return  self
     */ 
    public function setState($state)
    {
        $this->state = $state;

        return $this;
    }

    /**
     * @return Collection<int, PlanningResponse>
     */
    public function getPlanningResponses(): Collection
    {
        return $this->planningResponseItem;
    }

    public function addPlanningResponse(PlanningResponseItem $planningResponseItem): static
    {
        if (!$this->planningResponseItem->contains($planningResponseItem)) {
            $this->planningResponseItem->add($planningResponseItem);
            $planningResponseItem->setPlanning($this);
        }

        return $this;
    }

    public function removePlanningResponse(PlanningResponseItem $planningResponseItem): static
    {
        if ($this->planningResponseItem->removeElement($planningResponseItem)) {
            // set the owning side to null (unless already changed)
            if ($planningResponseItem->getPlanning() === $this) {
                $planningResponseItem->setPlanning(null);
            }
        }

        return $this;
    }

    public function getNumber()
    {
        return $this->number;
    }
    
    public function setNumber($number)
    {
        $this->number = $number;

        return $this;
    }
}
