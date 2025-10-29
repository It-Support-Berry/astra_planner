<?php

namespace App\Controller;

use App\Repository\MachineRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;

use Symfony\Component\Routing\Annotation\Route;

class MachineController extends AbstractController
{
    /**
     * Méthode pour récupérer la liste des machines active
     */
    #[Route('/machines', methods:["GET"])]
    public function getAllMachine(MachineRepository $repositoryMachine): JsonResponse
    {
        $data = $repositoryMachine->findBy(['active' => true],['name' => 'ASC']);

        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);
    }
}
