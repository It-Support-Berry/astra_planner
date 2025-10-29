<?php

namespace App\Controller;

use App\Entity\Leakage;
use App\Entity\LeakageResponseItem;
use App\Repository\ChecklistLeakageRepository;
use App\Repository\LeakageRepository;
use App\Service\CommonService;
use App\Service\EntityQueryService;
use Doctrine\ORM\EntityManagerInterface;
use Exception;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Annotation\Route;

class LeakageController extends AbstractController
{

    private $entityManager;
    private $entityQueryService;
    private $leakageRepository;
    private $checklistRepository; 
    private $commonService;

    public function __construct(
        EntityManagerInterface $entityManager, 
        EntityQueryService $entityQueryService,
        LeakageRepository $leakageRepository,
        ChecklistLeakageRepository $checklistRepository,
        CommonService $commonService
    ) 
    {
        $this->entityManager                = $entityManager;
        $this->entityQueryService           = $entityQueryService;
        $this->leakageRepository            = $leakageRepository;
        $this->checklistRepository          = $checklistRepository;
        $this->commonService                = $commonService;
       
    }

    /**
     * Récupérer la liste des fuites confirmées
     */
    #[Route('/leakage-confirm', methods: ['GET'])]
    public function getLeakages(): JsonResponse
    {
        $leakages = $this->leakageRepository->findBy(['state' => 'confirm'], ['updatedAt' => 'DESC']);
        $data = $this->transformLeakages($leakages);
        
        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour récupérer les détails d'une fuite
     */
    #[Route('/leakage/{id}', methods: ['GET'])]
    public function getLeakageById($id): JsonResponse
    {
        $leakage = $this->leakageRepository->find($id);
        if (!$leakage) {
            throw new NotFoundHttpException("leakage not found");
        }
        
        $data = [
            'machine'               => $leakage->getMachine(),
            'team'                  => $leakage->getTeam(),
            'createdAt'             => $leakage->getCreatedAt(),
            'updatedAt'             => $leakage->getUpdatedAt(),
            'description'           => $leakage->getDescription(),
            'user'                  => $leakage->getUser(),
            'leakageResponseItem' => array_map(function($responseItem) {
                return [
                    'response' => $responseItem->getResponse(),
                    'name' => $responseItem->getName(),
                    'question' => $responseItem->getQuestion()->getDescription(),
                ];
            }, $leakage->getLeakageResponseItems()->toArray())
        ];

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }




    /**
     * Méthode pour récupérer la checklist de validation de la fuite sur une machine
    */
    #[Route('/leakage-checklist', methods: ['GET'])]
    public function getLeakageChecklist(ChecklistLeakageRepository $checklist): JsonResponse
    {
        $data = $checklist->findBy(['active' => true]);
        
        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour créer une fuite
     * @param Request $request La requête HTTP contenant les données
     * @return JsonResponse La réponse JSON indiquant le succès ou l'échec de l'insertion
     */
    #[Route('/leakage/create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        return $this->processLeakage($request);
    }


    /**
     * Méthode pour mettre à jour les infos
     * @param Request $request La requête HTTP contenant les données mises à jour
     * @return JsonResponse La réponse JSON indiquant le succès ou l'échec de la mise à jour
     */
    #[Route('/leakage/update', methods: ['PUT'])]
    public function update(Request $request): JsonResponse
    {
        return $this->processLeakage($request, true);
    }


    /**
     * Méthode pour traiter la création ou la mise à jour d'une fuite
     * @param Request $request La requête HTTP contenant les données de la fuite
     * @param bool $isUpdate Indique s'il s'agit d'une mise à jour (true) ou d'une création (false)
     * @return JsonResponse La réponse JSON indiquant le succès ou l'échec de l'opération
     * @throws NotFoundHttpException Si une entité (équipe ou machine) n'est pas trouvée
     */
    private function processLeakage(Request $request, bool $isUpdate = false): JsonResponse
    {
        $requestData = json_decode($request->getContent(), true);

        try {
            list($team, $machine) = $this->validateEntities(
                $requestData["team"],
                $requestData["machine"]
            );
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        if ($isUpdate) {
            $leakage = $this->leakageRepository->find($requestData['leakageId']);
            if (!$leakage) {
                throw new NotFoundHttpException("leakage not found");
            }
        } else {
            $leakage = new Leakage();
        }

        $this->updateLeakageProperties($leakage, $requestData, $team, $machine, $requestData["isFinish"], $isUpdate);
        $this->entityManager->persist($leakage);
        $this->handleLeakageResponseItems($requestData, $leakage);

        return $this->handlePersistAndFlush();
    }


    /**
     * Méthode pour persister les modifications et exécuter flush sur l'entity manager
     * @return JsonResponse La réponse JSON indiquant le succès ou l'échec de l'opération
     */
    private function handlePersistAndFlush(): JsonResponse
    {
        try {
            $this->entityManager->flush();
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return $this->json([
            'message' => 'successful insertion',
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour gérer les éléments de réponse de la fuite
     * @param array $requestData Les données de la requête contenant les réponses aux questions
     * @param Leakage $leakage L'entité Leakage associée
     * @return void
     */
    private function handleLeakageResponseItems($requestData, Leakage $leakage): void
    {
        foreach ($requestData as $questionId => $response) {
            if (is_numeric($questionId)) {
                $found = false;
                foreach ($leakage->getLeakageResponseItems() as $leakageResponseItem) {
                    if ($leakageResponseItem->getQuestion()->getId() == $questionId) {
                        $found = true;
                        if ($leakageResponseItem->getResponse() != $response) {
                            $leakageResponseItem->setResponse($response);
                            $this->entityManager->persist($leakageResponseItem);
                        }
                        break;
                    }
                }
                if (!$found) {
                    $leakageResponseItem = new LeakageResponseItem();
                    $leakageResponseItem
                        ->setResponse($response)
                        ->setQuestion($this->checklistRepository->find($questionId))
                        ->setLeakage($leakage)
                        ->setName($this->commonService->getInitialsOfUser($this->getUser()));
                    $this->entityManager->persist($leakageResponseItem);
                }
            }
        }
        $this->entityManager->flush();
    }



    /**
     * Méthode pour valider les entités (équipe, but de leakage et machines)
     * @param int $equipeId L'ID de l'équipe
     * @param int $machineId L'ID de machines
     * @return array Un tableau contenant l'équipe, le but de leakage et les machines
     * @throws NotFoundHttpException Si une entité n'est pas trouvée
     * @throws BadRequestHttpException Si certaines machines n'existent pas
     */
    private function validateEntities($teamId, $machineId)
    {
        $team = $this->entityQueryService->getTeamById($teamId);
        $machine = $this->entityQueryService->getMachineById($machineId);

        return [$team, $machine];
    }



    /**
     * Méthode pour mettre à jour les propriétés d'une leakage
     * @param Leakage $leakage L'objet leakage à mettre à jour
     * @param array $data Les données de la requête
     * @param Team $equipe L'équipe associée
     */
    private function updateLeakageProperties(Leakage $leakage, array $data, $team, $machine, $isFinish, $isUpdate)
    {   
        $leakage
            ->setTeam($team)
            ->setMachine($machine)
            ->setDescription($data["description"] ?? null)
        ;
        if (!$isUpdate) {
            $leakage->setUser($this->getUser());
        }

        if($isFinish){
            $leakage
                ->setState('confirm')
                ->setUpdatedAt(new \DateTimeImmutable('now'))
            ;
        }
    }



    /**
     * Cette méthode reçoit des critères de recherche, filtre les fuites
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-leakage", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-leakage', methods:["POST"])]
    public function getSearchLeakage(Request $request): JsonResponse
    {
        $requestData    = json_decode($request->getContent(), true);
        $search         = $requestData["search"] ?? null;
        $startDate      = $requestData["startDate"] ?? null;
        $endDate        = $requestData["endDate"] ?? null;

        $leakages = $this->leakageRepository->searchLeakage($search, $startDate, $endDate);

        $data = $this->transformLeakages($leakages);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode réutilisable pour transformer les objets Leakage en tableau de données
     * @param array $leakages Un tableau d'objets Leakage
     * @return array Un tableau de tableaux associatifs contenant les données des Leakages
     */
    private function transformLeakages(array $leakages): array
    {
        return array_map(function($leakagesItem) {
            return [
                'id'          => $leakagesItem->getId(),
                'machine'     => $leakagesItem->getMachine(),
                'team'        => $leakagesItem->getTeam(),
                'description' => $leakagesItem->getDescription(),
                'updatedAt'   => $leakagesItem->getUpdatedAt()
            ];
        }, $leakages);
    }

    /**
     * Permet de supprimer  une fuite (leake)
     * @Route("/api/leakage/delete/{id}", methods={"DELETE"})
     * @param int $id L'identifiant de l'aléa à supprimer.
     *
     * @return JsonResponse 
    */
    #[Route('/leakage/delete/{id}', methods:["DELETE"])]
    public function leakageDelete($id)
    {
        $leakage = $this->leakageRepository->find($id);

        // Vérifier si la fuite existe 
        if (!$leakage) {
            return $this->json([
                'message' => 'Dysfunction not found',
            ], JsonResponse::HTTP_NOT_FOUND);
        }

        try {
            // Supprimer les éléménts associés
            foreach ($leakage->getLeakageResponseItems() as $responseItem) {
                $this->entityManager->remove($responseItem);
            }
            $this->entityManager->remove($leakage);
            $this->entityManager->flush();
            
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }
        return $this->json([
            'message' => 'delete successful',
        ], JsonResponse::HTTP_OK);
    }
}
 