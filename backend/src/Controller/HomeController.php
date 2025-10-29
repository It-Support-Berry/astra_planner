<?php

namespace App\Controller;

use App\Repository\ControlRepository;
use App\Repository\DysfunctionRepository;
use App\Repository\LeakageRepository;
use App\Repository\PlanningRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\SerializerInterface;

class HomeController extends AbstractController
{

    private $controlRepository;
    private $dysfunctionRepository;
    private $planningRepository;
    private $serializer;

    /**
     * Le contruction de la classe
     */
    public function __construct(ControlRepository $controlRepository, DysfunctionRepository $dysfunctionRepository, PlanningRepository $planningRepository, SerializerInterface $serializer)
    {
        $this->controlRepository            = $controlRepository;
        $this->dysfunctionRepository        = $dysfunctionRepository;
        $this->planningRepository           = $planningRepository;
        $this->serializer                   = $serializer;
    }

    /**
     * Méthode pour récupérer la liste des controles qui doivent etre validés par le chef d'équipe
     * @Route("/api/controls-in-progess", methods={"GET"})
     * @return JsonResponse
     */
    #[Route('/controls-in-progess',methods:["GET"])]
    public function getControlsInProgress()
    {
        $data = $this->controlRepository->getControls();
        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }
    


    /**
     * Méthode pour récupérer la liste des aléas qui affichés sur la page d'accueil
     * @Route("/api/controls-in-progess", methods={"GET"})
     * @return JsonResponse
     */
    #[Route('/dysfunctions-in-progess',methods:["GET"])]
    public function getDysfunctionsInProgress()
    {   
        $data = $this->dysfunctionRepository->findBy(['state' => false], ['createdAt' => "ASC",]);
        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour récupérer les planifications a afficher sur la page home
     * @Route("/api/planning-in-progress", methods={"GET"})
     * @return JsonResponse
    */
    #[Route('/plannings-in-progress', methods:["GET"])]
    public function getPlanningInProgress(): JsonResponse
    {
        $planning = $this->planningRepository->getPlannings();

        $data = array_map(function($planningItem) {
            return [
                'id'                    => $planningItem->getId(),
                'machine'               => $planningItem->getMachine(), 
                'planningPurpose'       => $planningItem->getPlanningPurpose(), 
                'date'                  => $planningItem->getDate(), 
                'team'                  => $planningItem->getTeam(), 
                'isUrgent'              => $planningItem->isUrgent(),
                'checklist'             => $planningItem->isChecklist(),
                'descriptionPlanning'   => $planningItem->getDescriptionPlanning(),
            ];
        }, $planning);

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


     /**
     * Méthode pour récupérer la liste des planifications en attente de confirmation
     * @Route("/planning-to-confirm", methods={"GET"})
     * @return JsonResponse
    */
    #[Route('/planning-to-confirm', methods:["GET"])]
    public function getPlanningToConfirm(): JsonResponse
    {
        $planningItems = $this->planningRepository->findBy(['state' => 'validate'], ['createdAt' => "ASC"]);

        $data = array_map(function($planningItem) {
            return [
                'id' =>$planningItem->getId(),
                'machine' => $planningItem->getMachine(), 
                'planningPurpose' => $planningItem->getPlanningPurpose(),
                'team' => $planningItem->getTeam(),
                'number' => $planningItem->getNumber(),
            ];
        }, $planningItems);

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


     /**
     * Méthode pour récupérer la liste des fuites qui doivent etre validées
     * @Route("/api/leakage-in-progess", methods={"GET"})
     * @return JsonResponse
     */
    #[Route('/leakage-in-progess',methods:["GET"])]
    public function getLeakageInProgress(LeakageRepository $leakageRepository)
    {
        $leakages = $leakageRepository->findBy(['state' => 'current'], ['createdAt' => 'ASC']);
        $data = array_map(function($leakagesItem) {
            return [
                'id'                    => $leakagesItem->getId(),
                'machine'               => $leakagesItem->getMachine(), 
                'team'                  => $leakagesItem->getTeam(), 
                'description'           => $leakagesItem->getDescription(),
                'createdAt'             => $leakagesItem->getCreatedAt()
            ];
        }, $leakages);
        
        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }

    
}
