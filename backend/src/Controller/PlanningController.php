<?php

namespace App\Controller;

use App\Repository\MachineRepository;
use App\Repository\PlanningPurposeRepository;
use App\Repository\TeamRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\ORM\EntityManagerInterface;
use App\Entity\Planning;
use App\Entity\PlanningPurpose;
use App\Repository\PlanningRepository;
use \DateTime;
use Exception;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class PlanningController extends AbstractController
{
    private $entityManager;
    private $planningPurposeRepository;
    private $teamRepository;
    private $machineRepository;
    private $planningRepository;


    public function __construct(
        EntityManagerInterface $entityManager, 
        PlanningPurposeRepository $planningPurposeRepository, 
        MachineRepository $machineRepository,
        TeamRepository $teamRepository,
        PlanningRepository $planningRepository,
    ) 
    {
        $this->entityManager                = $entityManager;
        $this->planningPurposeRepository    = $planningPurposeRepository;
        $this->machineRepository            = $machineRepository;
        $this->teamRepository               = $teamRepository;
        $this->planningRepository           = $planningRepository;
    }

    /**
     * Méthode pour récupérer la liste des planifications confirmées
     * @Route("/planning-confirm", methods={"GET"})
     * @return JsonResponse
    */
    #[Route('/planning-confirm', methods:["GET"])]
    public function getPlanningConfirm(): JsonResponse
    {
        $planningItems      = $this->planningRepository->getPlanningConfirm();

        // Transforme les objets PlanningItem en tableaux associatifs
        $data = $this->transform($planningItems);

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour récupérer la liste des planifications confirmées
     * @Route("/planning-confirm", methods={"GET"})
     * @return JsonResponse
    */
    #[Route('/planning-missed', methods:["GET"])]
    public function getPlanningMissed(): JsonResponse
    {
        $planningItems      = $this->planningRepository->getPlanningMissed();

        // Transforme les objets PlanningItem en tableaux associatifs
        $data = $this->transform($planningItems);
        
        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour récupérer les motifs de la planification
     */
    #[Route('/planning-purpose', methods:["GET"])]
    public function getPlanningPurpose(): JsonResponse
    {
        $data = $this->planningPurposeRepository->findBy(['active' => true],['description' => 'ASC']);

        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour récupérer les détails d'une planification
     * @Route("/api/planning/{id}", methods={"GET"})
     * @param int $id L'ID de la planifinication à récupérer.
     * @return JsonResponse
     */
    #[Route('/planning/{id}', methods:["GET"])]
    public function getPlanningById($id)
    {
        try {
            $planning = $this->planningRepository->find($id);

            if (!$planning) {
                throw new Exception('planning not found');
            }

            $data = [
                'machine'               => $planning->getMachine(),
                'planningPurpose'       => $planning->getPlanningPurpose(),
                'date'                  => $planning->getDate(),
                'team'                  => $planning->getTeam(),
                'numberOf'              => $planning->getNumberOf(), 
                'userPlanning'          => $planning->getUserPlanning(),
                'userValidator'         => $planning->getUserValidator(),
                'createdAt'             => $planning->getCreatedAt(),
                'updatedAt'             => $planning->getUpdatedAt(),
                'number'                => $planning->getNumber(),
                'cycle'                 => $planning->getCycle(),
                'checklist'             => $planning->isChecklist(),
                'descriptionPlanning'   => $planning->getDescriptionPlanning(),
                'validationDescription' => $planning->getValidationDescription(),
                'isUrgent'              => $planning->isUrgent(),
                'planningResponseItem'  => array_map(function($responseItem) {
                    return [
                        'response' => $responseItem->getResponse(),
                        'name' => $responseItem->getName(),
                        'question' => $responseItem->getQuestion()->getDescription(),
                    ];
                }, $planning->getPlanningResponses()->toArray())

            ];
          
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour créer une planification
     * @Route("/api/planning/create", methods={"POST"})
     * @param Request $request l'objet de requête HTTP.
     * @return JsonResponse
     */
    #[Route('/planning/create', methods:["POST"])]
    public function planningCreate(Request $request)
    {
        $requestData = json_decode($request->getContent(), true);
        $date = new DateTime($requestData["date"]);

        try {
            list($team, $planningPurpose, $machines) = $this->validateEntities(
                $requestData["team"],
                $requestData["planningPurpose"],
                $requestData["machine"]
            );
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        $planning = new Planning();
        $this->updatePlanningProperties($planning, $requestData, $team, $planningPurpose, $date, $machines);

        try {
            $this->entityManager->persist($planning);
            $this->entityManager->flush();
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return $this->json([
            'message' => 'successful insertion'
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour modifier une planification
     * @Route("/api/planning/update/{id}", methods={"PUT"})
     * @param int $id L'ID de la planifinication à modifier.
     * @return JsonResponse
    */
    #[Route('/planning/update/{id}', methods:["PUT"])]
    public function planningUpdate($id, Request $request)
    {
        $requestData = json_decode($request->getContent(), true);
        $date = new DateTime($requestData["date"]);

        try {
            $planning = $this->planningRepository->find($id);
            if (!$planning) {
                throw new Exception('Planning by id not found');
            }

            list($team, $planningPurpose, $machines) = $this->validateEntities(
                $requestData["team"],
                $requestData["planningPurpose"],
                $requestData["machine"]
            );
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        $this->updatePlanningProperties($planning, $requestData, $team, $planningPurpose, $date, $machines);

        try {
            $this->entityManager->persist($planning);
            $this->entityManager->flush();
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return $this->json([
            'message' => 'Modification completed successfully',
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour valider les entités (équipe, but de planification et machines)
     * @param int $equipeId L'ID de l'équipe
     * @param int $planningPurposeId L'ID du motif de la planification
     * @param array $machineIds Les IDs des machines
     * @return array Un tableau contenant l'équipe, le but de planification et les machines
     * @throws NotFoundHttpException Si une entité n'est pas trouvée
     * @throws BadRequestHttpException Si certaines machines n'existent pas
     */
    private function validateEntities($teamId, $planningPurposeId, array $machineIds)
    {
        $team = $this->teamRepository->find($teamId);
        if (!$team) {
            throw new NotFoundHttpException("Team not found");
        }

        $planningPurpose = $this->planningPurposeRepository->find($planningPurposeId);
        if (!$planningPurpose) {
            throw new NotFoundHttpException("PlanningPurpose not found");
        }

        $machines = $this->machineRepository->findBy(['id' => $machineIds]);
        if (count($machines) !== count($machineIds)) {
            throw new BadRequestHttpException("Some machines do not exist");
        }

        return [$team, $planningPurpose, $machines];
    }


    /**
     * Méthode pour mettre à jour les propriétés d'une planification
     * @param Planning $planification L'objet planification à mettre à jour
     * @param array $data Les données de la requête
     * @param Team $equipe L'équipe associée
     * @param PlanningPurpose $planningPurpose Le motif de la planification
     * @param DateTime $date La date de la planification
     * @param array $machines Les machines associées
     */
    private function updatePlanningProperties(Planning $planning, array $data, $team, $planningPurpose, DateTime $date, array $machines)
    {   
        
        // foreach ($machines as $machine) {
        //     $planning->addMachine($machine);
        // }

        // Obtenir les machines actuelles associées à la planification
        $currentMachines = $planning->getMachine()->toArray();

        // Identifier les machines à ajouter
        foreach ($machines as $machine) {
            if (!in_array($machine, $currentMachines)) {
                $planning->addMachine($machine);
            }
        }
 
        // Identifier les machines à supprimer
        foreach ($currentMachines as $existingMachine) {
            if (!in_array($existingMachine, $machines)) {
                $planning->removeMachine($existingMachine);
            }
        }

        $planning->setTeam($team)
            ->setPlanningPurpose($planningPurpose)
            ->setUserPlanning($this->getUser())
            ->setDate($date)
            ->setIsUrgent($data["isUrgent"] ?? false)
            ->setDescriptionPlanning($data["description"] ?? null)
            ->setNumberOf($data["numberOf"] ?? null)
        ;
    }


    /**
     * Méthode pour valider une planification qui ne nécessite pas de checklist
     * @Route("/api/planning/validate/{id}", methods={"PUT"})
     * @param int $id L'ID de la planifinication à modifier.
     * @return JsonResponse
    */
    #[Route('/planning/validate/{id}', methods:["PUT"])]
    public function planningValidate($id, Request $request): JsonResponse
    {
        $data                   = json_decode($request->getContent(), true);
        $validationDescription  = $data["validationDescription"];

        try {

            $planning = $this->planningRepository->find($id);
            if (!$planning ) {
                throw new Exception('planning by id not found');
            }

            $planning
                ->setValidationDescription($validationDescription)
                ->setUserValidator($this->getUser())
                ->setUpdatedAt(new \DateTimeImmutable('now'))
                ->setState('confirm')
            ;

            $this->entityManager->persist($planning);
            $this->entityManager->flush();

            return $this->json([
                'message' => 'validation completed successfully',
            ], JsonResponse::HTTP_OK, []);

        } catch (Exception $e) {
            $statusCode = $e->getMessage() === 'planning by id not found' ? JsonResponse::HTTP_NOT_FOUND : JsonResponse::HTTP_INTERNAL_SERVER_ERROR;
            return $this->json(['error' => $e->getMessage()], $statusCode);
        }
    }



    /**
     * Méthode pour supprimer une planification 
     * @Route("/api/planning/delete/{id}", methods={"DELETE"})
     * @param int $id L'ID de la planifinication à supprimer.
     * @return JsonResponse
    */
    #[Route('/planning/delete/{id}', methods:["DELETE"])]
    public function planningDelete($id)
    {
        try {

            $planning = $this->planningRepository->find($id);
            if (!$planning ) {
                throw new Exception('planning by id not found');
            }

            // Supprimer la planification
            $this->entityManager->remove($planning);
            $this->entityManager->flush();

            return $this->json([
                'message' => 'delete successful',
            ], JsonResponse::HTTP_OK);

        } catch (Exception $e) {
            $statusCode = $e->getMessage() === 'planning by id not found' ? JsonResponse::HTTP_NOT_FOUND : JsonResponse::HTTP_INTERNAL_SERVER_ERROR;
            return $this->json(['error' => $e->getMessage()], $statusCode);
        }
    }


    /**
     * Cette méthode reçoit des critères de recherche, filtre les planifications 
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-planning", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-planning', methods:["POST"])]
    public function getSearchPlanning(Request $request): JsonResponse
    {
        $requestData    = json_decode($request->getContent(), true);
        $search         = $requestData["search"] ?? null;
        $startDate      = $requestData["startDate"] ?? null;
        $endDate        = $requestData["endDate"] ?? null;

        $planningItems = $this->planningRepository->searchPlanning($search, $startDate, $endDate);

        // Transforme les objets PlanningItem en tableaux associatifs
        $data = $this->transform($planningItems);  
        
        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }



    /**
     * Cette méthode reçoit des critères de recherche, filtre les anciennes planifications 
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-planning-missed", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-planning-missed', methods:["POST"])]
    public function getSearchMissedPlanning(Request $request): JsonResponse
    {
        $requestData    = json_decode($request->getContent(), true);
        $search         = $requestData["search"] ?? null;
        $startDate      = $requestData["startDate"] ?? null;
        $endDate        = $requestData["endDate"] ?? null;

        $planningItems = $this->planningRepository->searchPlanningMised($search, $startDate, $endDate);

        // Transforme les objets PlanningItem en tableaux associatifs
        $data = $this->transform($planningItems);  
        
        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour transformer une collection d'éléments de planification en tableau associatif
     * 
     * Cette méthode prend un tableau d'éléments de planification et le transforme en un tableau associatif
     * contenant les détails de chaque élémen.
     * 
     * @param array $planningItems Un tableau d'objets PlanningItem à transformer.
     * @return array Un tableau de tableaux associatifs représentant les éléments de planification.
    */
    private function transform(array $planningItems): array
    {
        return array_map(function($planningItem) {
            return [
                'id' => $planningItem->getId(),
                'machine' => $planningItem->getMachine(),
                'planningPurpose' => $planningItem->getPlanningPurpose(),
                'team' => $planningItem->getTeam(),
                'userValidator' => $planningItem->getUserValidator(),
                'updatedAt' => $planningItem->getUpdatedAt(),
                'validationDescription' => $planningItem->getValidationDescription(),
            ];
        }, $planningItems);
    }
}
