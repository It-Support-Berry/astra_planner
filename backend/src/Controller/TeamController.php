<?php

namespace App\Controller;

use App\Repository\TeamRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class TeamController extends AbstractController
{
    #[Route('/teams', methods:["GET"])]
    public function getTeams(TeamRepository $teamRepository): JsonResponse
    {
        $data = $teamRepository->findBy(['active' => true], ['name' => 'ASC']);

        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);
    
    }
}
