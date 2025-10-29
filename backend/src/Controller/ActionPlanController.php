<?php

namespace App\Controller;

use App\Entity\ActionPlan;
use App\Repository\ActionPlanRepository;
use App\Repository\MachineRepository;
use App\Repository\TeamRepository;
use Exception;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\ORM\EntityManagerInterface;


class ActionPlanController extends AbstractController
{
    private $repositoryActionPlan;

    public function __construct(ActionPlanRepository $repositoryActionPlan)
    {
        $this->repositoryActionPlan = $repositoryActionPlan;
    }


    /**
     * Récupère la liste des plans d'action
     *
     * @return JsonResponse Une réponse JSON contenant les données de l'aléa
    */
    #[Route('/action-plans', methods:["GET"])]
    public function getActionPlan()
    {
        $data = $this->repositoryActionPlan->findBy([],['createdAt' => "DESC"]);

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }

    /**
     * Récupère les informations sur un aléa spécifique en utilisant son identifiant
     * @param int $id L'identifiant du tour à récupérer.
     *
     * @return JsonResponse Une réponse JSON contenant les données du tour ou un message d'erreur si n'est pas trouvé.
    */
    #[Route('/action-plan/{id}', methods:["GET"])]
    public function getActionPlanById($id)
    {
        try {
            $data = $this->repositoryActionPlan->find($id);

            if (!$data) {
                throw new Exception('plan not found');
            }
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    
    /**
     * Méthode pour créer un plan d'action
     * @Route("/api/action-plan-create", methods={"POST"})
     * @param Request $request l'objet de requête HTTP.
     * @return JsonResponse
     */
    #[Route('/action-plan-create', methods:["POST"])]
    public function actionPlanCreate(Request $request, MachineRepository $machineRepository, TeamRepository $teamRepository, EntityManagerInterface $entityManager, )
    {

        $requestData    = json_decode($request->getContent(), true);
        $nameMachine    = $requestData["machine"];
        $dataTeam       = $requestData["team"];
        $defaults       = $requestData["defaults"];
        $solution       = $requestData["solution"] ?? null;
       
        //Vérifier si la ou les machines existent plus l'équipe
        try {
            $team = $teamRepository->find($dataTeam);
        
            if (!$team) {
                throw new Exception("team not found");
            }
        
            $machines = $machineRepository->findBy(['id' => $nameMachine]);

            if (count($machines) != count($nameMachine)) {
                throw new Exception("Some machines do not exist");
            }
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }
        
        $actionPlan = new ActionPlan();
        $actionPlan->setTeam($team);
        $actionPlan->setDefaults($defaults);
        $actionPlan->setSolution($solution);
        $actionPlan->setUser($this->getUser());

        // ajouter les machines pour l'insertion
        foreach ($nameMachine as $machineId) {
            $machine = $machineRepository->find($machineId);
            $actionPlan->addMachine($machine);
        }

        try {
            $entityManager->persist($actionPlan);
            $entityManager->flush();
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return $this->json([
            'message' => 'successful insertion',
            'plans' => $actionPlan,
        ], JsonResponse::HTTP_OK);
        
    }


    /**
     * Cette méthode reçoit des critères de recherche, filtre les plans d'action
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-action-plan", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-action-plan', methods:["POST"])]
    public function getSearchActionPlans(Request $request): JsonResponse
    {
        $requestData    = json_decode($request->getContent(), true);
        $search         = $requestData["search"] ?? null;
        $startDate      = $requestData["startDate"] ?? null;
        $endDate        = $requestData["endDate"] ?? null;

        $data = $this->repositoryActionPlan->searchActionPlan($search, $startDate, $endDate);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }
}
