<?php 

// src/Service/EntityQueryService.php

namespace App\Service;

use App\Repository\TeamRepository;
use App\Repository\MachineRepository;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;

class EntityQueryService
{
    private $teamRepository;
    private $machineRepository;

    public function __construct(TeamRepository $teamRepository, MachineRepository $machineRepository)
    {
        $this->teamRepository = $teamRepository;
        $this->machineRepository = $machineRepository;
    }


    /**
     * Méthode pour récupérer une équipe par son identifiant
     * @param int $teamId L'ID de l'équipe
     * @return object|null L'équipe trouvée ou null
     * @throws NotFoundHttpException Si l'équipe n'est pas trouvée
     */
    public function getTeamById($teamId)
    {
        $team = $this->teamRepository->find($teamId);
        if (!$team) {
            throw new NotFoundHttpException("Team not found");
        }
        return $team;
    }

    /**
     * Méthode pour récupérer une machine par Id
     * @param int $machineId ID de machine
     * @return object|null La machine trouvée ou null
     * @throws NotFoundHttpException Si machine n'existe pas
     */
    public function getMachineById($machineId)
    {
        $machine = $this->machineRepository->find($machineId);
        if (!$machine) {
            throw new NotFoundHttpException("Machine not found");
        }
        return $machine;
    }
}




?>