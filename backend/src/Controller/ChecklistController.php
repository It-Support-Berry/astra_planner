<?php

namespace App\Controller;

use App\Entity\Machine;
use App\Entity\Planning;
use App\Entity\PlanningPurpose;
use App\Entity\PlanningResponse;
use App\Entity\PlanningResponseItem;
use App\Entity\Team;
use App\Repository\ChecklistAS04Repository;
use App\Repository\ChecklistAS07Repository;
use App\Repository\ChecklistAS21Repository;
use App\Repository\ChecklistColorChangeRepository;
use App\Repository\ChecklistMouldAssemblyRepository;
use App\Repository\ChecklistToConfirmPlanningRepository;
use App\Repository\PlanningQuestionRepository;
use App\Repository\PlanningRepository;
use App\Repository\QuestionRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;


class ChecklistController extends AbstractController
{

    private $entityManager;
    private $questionRepository;
    private $planningRepository;

    public function __construct( EntityManagerInterface $entityManager, QuestionRepository $questionRepository, PlanningRepository $planningRepository )
    {
        $this->entityManager                = $entityManager;
        $this->questionRepository   = $questionRepository;
        $this->planningRepository           = $planningRepository;
    }  


    /**
     * Méthode pour récupérer la checklist pour un changement de couleur
     * @Route("/api/color-change-checklist", methods={"GET"})
     * @param ChecklistColorChangeRepository  accéder à la liste.
     * @return JsonResponse
     */
    #[Route('/checklist-color-change', methods:["GET"])]
    public function getChecklistColorChange( ChecklistColorChangeRepository $checklistRepository )
    {
        return $this->getChecklist($checklistRepository);
    }

    /**
     * Méthode pour récupérer la checklist de démarrage AS04
     * @Route("/api/checklist-AS04", methods={"GET"})
     * @param ChecklistAS04Repository accéder à la liste.
     * @return JsonResponse
     */
    #[Route('/checklist-AS04', methods:["GET"])]
    public function getChecklistAS04( ChecklistAS04Repository $checklistRepository )
    {
        return $this->getChecklist($checklistRepository);
    }

    /**
     * Méthode pour récupérer la checklist de démarrage AS07
     * @Route("/api/checklist-AS07", methods={"GET"})
     * @param ChecklistAS07Repository accéder à la liste.
     * @return JsonResponse
     */
    #[Route('/checklist-AS07', methods:["GET"])]
    public function getChecklistAS07( ChecklistAS07Repository $checklistRepository )
    {
        return $this->getChecklist($checklistRepository);
    }

    /**
     * Méthode pour récupérer la checklist de démarrage AS21
     * @Route("/api/checklist-AS07", methods={"GET"})
     * @param ChecklistAS21Repository accéder à la liste.
     * @return JsonResponse
     */
    #[Route('/checklist-AS21', methods:["GET"])]
    public function getChecklistAS21( ChecklistAS21Repository $checklistRepository )
    {
        return $this->getChecklist($checklistRepository);
    }


    /**
     * Méthode pour récupérer la checklist de démarrage AS21
     * @Route("/api/checklist-AS07", methods={"GET"})
     * @param ChecklistAS21Repository accéder à la liste.
     * @return JsonResponse
     */
    #[Route('/checklist-mould-assembly', methods:["GET"])]
    public function getChecklistMouldAssembly( ChecklistMouldAssemblyRepository $checklistRepository )
    {
        return $this->getChecklist($checklistRepository);
    }


    /**
     * Méthode qui permet de récupérer la list qui confirme la validation d'une checkliste de couleur ou moule
     * @Route("/api/checklist-to-confirm-planning", methods={"GET"})
     * @param ChecklistToConfirmPlanningRepository accéder à la liste.
     * @return JsonResponse
     */
    #[Route('/checklist-to-confirm-planning', methods:["GET"])]
    public function getChecklistToConfirmPlanning(ChecklistToConfirmPlanningRepository $checklistRepository)
    {
        return $this->getChecklist($checklistRepository);
    }

    /*
     * Cette fonction récupère la liste des éléments actifs des différentes checklists.
     * @param ChecklistRepositoryInterface $checklistRepository Le repository de la checklist.
     * @return JsonResponse Un objet JSON contenant la liste des éléments actifs.
    */
    public function getChecklist($checklistRepository)
    {
        $data = $checklistRepository->findBy(['active' => true]);
        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour créer une checklist de planification
     * @Route("/api/planning-reponse-checklist/create", methods={"POST"})
     * @param Request $request The HTTP request object.
     * @return JsonResponse
    */
    #[Route('/planning-response/create', methods:["POST"])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        
        try{
            if(isset($data['type']) && $data['type'] === "missed"){
                $planning = $this->handleMissedType($data);
            }else{
                $planning = $this->planningRepository->find($data['planningId']);
            }

            $this->processPlanningResponse($data, $planning);
            $this->handlePlanningResponseItems($data, $planning);

            $this->entityManager->persist($planning);
            $this->entityManager->flush();

            return $this->json([
                'message' => 'Insertion completed successfully'
            ], JsonResponse::HTTP_OK);
        
        } catch (\Exception $e) {
            return $this->json(['message' => 'An error occurred during the insertion: ' . $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }
    }


    /**
     * Méthode pour mettre a jour une checklist de planification en cours 
     * @Route("/planning-response/update", methods={"PUT"})
     * @param Request $request The HTTP request object.
     * @return JsonResponse
    */
    #[Route('/planning-response/update', methods:["PUT"])]
    public function update(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
    
        try {

            $planning = $this->planningRepository->find($data['planningId']);

            $this->processPlanningResponse($data, $planning);
            $this->handlePlanningResponseItems($data, $planning);
    
            $this->entityManager->flush();
    
            return $this->json([
                'message' => 'Insertion completed successfully',
            ], JsonResponse::HTTP_OK, [], ['groups' => 'exclude_planning_response_item']);
        } catch (\Exception $e) {
            return $this->json(['message' => 'An error occurred during the insertion: ' . $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }
    }



    /**
     * Méthode pour confirmer la validation d'une checkliste
     * @Route("/planning-response/confirm", methods={"PUT"})
     * @param Request $request The HTTP request object.
     * @return JsonResponse
    */
    #[Route('/planning-response/confirm', methods:["PUT"])]
    public function confirm(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        try{
            $planning = $this->planningRepository->find($data['planningId']);
            $this->handlePlanningResponseItems($data, $planning);

            $planning
                ->setState('confirm')
                ->setUserValidator($this->getUser())
                ->setUpdatedAt(new \DateTimeImmutable('now'))
                ->setValidationDescription($data['validationDescription'])
            ;

            $this->entityManager->persist($planning);
            $this->entityManager->flush();

            return $this->json([
                'message' => 'Insertion completed successfully'
            ], JsonResponse::HTTP_OK);
        
        } catch (\Exception $e) {
            return $this->json(['message' => 'An error occurred during the insertion: ' . $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Méthode qui crée une nouvelle entité de planification pour les planification oubliées.
     * Elle initialise et retourne une instance de Planning avec les données fournies.
     *
     * @param array $data Les données nécessaires pour créer la planification oubliée.
     * @return Planning L'entité de planification créée
    */
    private function handleMissedType($data): Planning
    {
        $planning = new Planning();
        
        $machineRepository = $this->entityManager->getRepository(Machine::class);
        $teamRepository = $this->entityManager->getRepository(Team::class);
        $planningPurposeRepository = $this->entityManager->getRepository(PlanningPurpose::class);
        
        $machine = $machineRepository->find($data['machine']);
        $team = $teamRepository->find($data['team']);
        $planningPurpose = $planningPurposeRepository->findOneBy(["description" => "Changement de Couleur"]);
        
        $planning
            ->addMachine($machine)
            ->setPlanningPurpose($planningPurpose)
            ->setTeam($team)
            ->setType('missed')
            ->setDescriptionPlanning($data['descriptionPlanning'])
            ->setNumberOf($data['numberOf'])
            ->setUserPlanning($this->getUser())
        ;

        return $planning;
    }


    /**
     * Méthode qui gère les réponses associées à une planification.
     * Elle met à jour ou crée de nouveaux éléments de réponse en fonction des données fournies.
     *
     * @param array $data Les données contenant les réponses à traiter.
     * @param Planning $planning L'entité de planification à laquelle les réponses sont associées.
     * @return void
    */
    private function handlePlanningResponseItems($data, $planning): void
    {
        foreach ($data as $questionId => $response) {
            if (is_numeric($questionId)) {
                $found = false;
                foreach ($planning->getPlanningResponses() as $planningResponseItem) {
                    if ($planningResponseItem->getQuestion()->getId() == $questionId) {
                        $found = true;
                        if ($planningResponseItem->getResponse() != $response) {
                            $planningResponseItem->setResponse($response);
                            $this->entityManager->persist($planningResponseItem);
                        }
                        break;
                    }
                }
                if (!$found) {
                    $planningResponseItem = new PlanningResponseItem();
                    $planningResponseItem
                        ->setResponse($response)
                        ->setQuestion($this->questionRepository->find($questionId))
                        ->setPlanning($planning)
                        ->setName($this->getInitialsOfUser($this->getUser()));
                    $this->entityManager->persist($planningResponseItem);
                }
            }
        }
    }


    /**
     * fonction utile pour la création et modification d'une checklist
     * Traite la réponse de planification en fonction des données et de l'objet de planification.
     * @param array $data Tableau contenant les données de la réponse de planification.
     * @param Planning $planning L'objet de planification à mettre à jour.
     * 
     * @throws Exception Si une planification n'est pas trouvée ou si une erreur survient pendant le traitement.
    */
    private function processPlanningResponse(array $data, $planning)
    {
        try{
            if (!$planning) {
                throw new \Exception('Planning not found');
            }
            $planning
                ->setNumber($data['number'])
                ->setCycle($data['cycle']?? 1)
                ->setChecklist(true)
            ;
            if ($data['isFinish'] === true ) {
                if($planning->getPlanningPurpose()->getDescription() === 'Changement de Couleur' || $planning->getPlanningPurpose()->getDescription() === 'Changement de Moule + 5 Moulées avec le moule obligatoire' ){
                    $planning->setState('validate');
                }
                else {
                    $planning
                        ->setState('confirm')
                        ->setUserValidator($this->getUser())
                        ->setUpdatedAt(new \DateTimeImmutable('now'))
                    ;
                }
            }
        }catch (\Exception $e) {
            throw new \Exception('An error occurred during the processing: '.$e->getMessage());
        }
    }



    /**
     * Méthode qui permet de retourner les initiales de la personne connectée
     * Cette fonction récupère les initiales (prénom et du nom) de l'utilisateur connecté
     * @param User $user L'objet utilisateur contenant les informations sur le prénom et le nom.
     * @return string Les initiales de l'utilisateur en majuscule.
     *
    */
    private function getInitialsOfUser($user): string
    {
        $firstName = $user->getFirstName();
        $lastName = $user->getLastName();
        
        $firstLetterFirstName = mb_substr($firstName, 0, 1, 'UTF-8');
        $firstLetterLastName = mb_substr($lastName, 0, 1, 'UTF-8');

        return $firstLetterFirstName . $firstLetterLastName;
    }

}
