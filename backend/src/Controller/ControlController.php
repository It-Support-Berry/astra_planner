<?php

namespace App\Controller;

use App\Entity\Control;
use App\Repository\ControlRepository;
use App\Repository\TeamRepository;
use App\Repository\MachineRepository;
use App\Repository\ControlDefaultRepository;
use App\Repository\ValidationPendingListRepository;
use Doctrine\ORM\EntityManagerInterface;
use Exception;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

class ControlController extends AbstractController
{
    private $entityManager;
    private $machineRepository;
    private $defaultRepository;
    private $teamRepository;
    private $controlRepository;

    /**
     * Le contruction de la classe
     */
    public function __construct(
        EntityManagerInterface $entityManager, 
        MachineRepository $machineRepository, 
        ControlDefaultRepository $defaultRepository,
        TeamRepository $teamRepository, 
        ControlRepository $controlRepository
    )
    {
        $this->entityManager                = $entityManager;
        $this->machineRepository            = $machineRepository;
        $this->defaultRepository            = $defaultRepository;
        $this->teamRepository               = $teamRepository;
        $this->controlRepository            = $controlRepository;
    }

    /**
     * Méthode pour récupérer l'historique des contrôles
     * @Route("/api/controls", methods={"GET"})
     *
     * @return JsonResponse
     */
    #[Route('/controls', methods:["GET"])]
    public function getControls()
    {
        $data = $this->controlRepository->findBy(['state' =>'confirm'], ['updatedAt' =>'DESC']);
        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }

    /**
     * Méthode pour récupérer les détails d'un contrôle validé, pour la page de détail des anciens et la page de modification par ID
     * @Route("/api/control/{id}", methods={"GET"})
     * @param int $id L'ID du contrôle à récupérer.
     * @return JsonResponse
     */
    #[Route('/control/{id}', methods:["GET"])]
    public function getControlById($id)
    {
        $data = $this->controlRepository->find($id);

        if (!$data) {
            return $this->json(['message' => 'control not found'], 404);
        }

        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);

    }


    /**
     * Méthode pour récupérer les motifs de contrôle actifs
     * @Route("/api/control-default", methods={"GET"})
     * @param ControlDefaultRepository $motifRepository accéder la liste des motifs.
     * @return JsonResponse
     */
    #[Route('/control-default', methods:["GET"])]
    public function getControlDefault( ControlDefaultRepository $defaultRepository)
    {
        $data = $defaultRepository->findBy(['active' => true]);
    
        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour créer un nouveau contrôle
     * @Route("/api/control/create", methods={"POST"})
     * @param Request $request The HTTP request object.
     * @return JsonResponse
     */
    #[Route('/control/create', methods:["POST"])]
    public function controleCreate(Request $request)
    {   
        $data = json_decode($request->getContent(), true);
        $control = new Control();
        $control = $this->populateControl($control, $data);

        if (!$control) {
            return $this->json(['error' => 'Error in one of the queries'], JsonResponse::HTTP_NOT_FOUND);
        }

        $this->applySpecificRules($control);

        $this->entityManager->persist($control);
        $this->entityManager->flush();

        return $this->json([
            'message' => 'Insertion completed successfully'
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour modifier un controle en cours
     * @Route("/api/control/update/{id}", methods={"PUT"})
     * @param int $id L'ID du contrôle à modifier.
     * @return JsonResponse
     */
    #[Route('/control/update/{id}', methods:["PUT"])]
    public function controlUpdate($id, Request $request)
    {
        $data = json_decode($request->getContent(), true);
        
        try {
            $control = $this->controlRepository->find($id);
            if (!$control) {
                throw new Exception('Control not found');
            }
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        $control = $this->populateControl($control, $data);

        if (!$control) {
            return $this->json(['error' => 'Error in one of the queries'], JsonResponse::HTTP_NOT_FOUND);
        }

        $this->applySpecificRules($control);

        $this->entityManager->persist($control);
        $this->entityManager->flush();

        return $this->json([
            'message' => 'Modification completed successfully'
        ], JsonResponse::HTTP_OK);
    }

    /**
     * Méthode pour remplir un objet Control avec des données fournies
     * 
     * @param Control $control L'objet Control à remplir
     * @param array $data Les données reçues 
     * @return ?Control Retourne l'objet Control ou null en cas d'erreur
     */
    private function populateControl($control, array $data): ?Control
    {
        // Recherche des entités associées à partir des données fournies
        try {
            $machine = $this->machineRepository->find($data["machine"]);
            $default = $this->defaultRepository->find($data["default"]);
            $team = $this->teamRepository->find($data["team"]);

            // Vérification de l'existence des entités
            if (!$machine || !$default || !$team) {
                throw new Exception('Error in one of the queries');
            }
        } catch (Exception $e) {
            return null;
        }

        // inserer des propriétés de l'objet Control
        $control->setMachine($machine);
        $control->setTint($data["tint"]);
        $control->setArticle($data["article"]);
        $control->setMold($data["mold"]);
        $control->setNumberTurn($data["number_turn"]);
        $control->setDefaults($default);
        $control->setTeam($team);
        $control->setDescription($data["description"] ?? null);
        $control->setStatus($data["status"]);
        $control->setStoped($data["stoped"]);
        $control->setUserControl($this->getUser());

        return $control;
    }


    /**
     * Méthode pour appliquer des règles spécifiques sur un objet Control
     * 
     * @param Control $control L'objet Control sur lequel appliquer les règles
     * @return void
     */
    private function applySpecificRules(Control $control): void
    {   
        // Vérifie si le nom du défaut est "0: Contrôle-conforme" ou si le statut est "Information qualité"
        if ($control->getDefaults()->getName() === "0: Contrôle-conforme" || $control->getStatus() === "Information qualité") {
            $control->setState("confirm");
            $control->setUpdatedAt(new \DateTimeImmutable('now'));
            $control->setUserResolve($this->getUser());
            $control->setDescriptionResolve("Validé par le contrôleur");
        }
    }

     /**
     * Méthode pour valider un controle (ROLE Chef d'équipe)
     * @Route("/api/control/validate/{id}", methods={"PUT"})
     * @param int $id L'ID du contrôle à valider.
     * @return JsonResponse
     */
    #[Route('/control/validate/{id}', methods:["PUT"])]
    public function controlValidate($id, Request $request, ValidationPendingListRepository $listRepository)
    {
        try {
            $control = $this->controlRepository->find($id);

            if (!$control) {
                throw new Exception('control by id not found');
            }

            $data                   = json_decode($request->getContent(), true);
            $action                 = $data["action"];
            $descriptionResolve     = $data["descriptionResolve"];
            $user                   = $this->getUser()->getFirstname() . " ". $this->getUser()->getLastName();
            $date                   = (new \DateTimeImmutable('now'));

            if($action === "Resolve"){

                $list           = $listRepository->findBy(['active' => true]);
                $defaultName    = $control->getDefaults()->getName();

                //Vérifier s'il y a une correspondance entre le défaut et la liste qui nécessite une confirmation
                $matchFound = in_array($defaultName, array_map(function ($item) {
                    return $item->getName();
                }, $list));

                $control->setState($matchFound ? "validate" : "confirm");
                $control->setUserResolve($this->getUser());
                $control->setUpdatedAt($date);
            }
            
            $control->setDescriptionResolve($control->getDescriptionResolve() .$user. " le ".$date->format('d-m-Y'). " : ".$descriptionResolve . "\n");
            $this->entityManager->persist($control);
            $this->entityManager->flush();

            return $this->json([
                'message' => 'Validation successful',
            ], JsonResponse::HTTP_OK);

        } catch (Exception $e) {
            $statusCode = $e->getMessage() === 'control by id not found' ? JsonResponse::HTTP_NOT_FOUND : JsonResponse::HTTP_INTERNAL_SERVER_ERROR;
            return $this->json(['error' => $e->getMessage()], $statusCode);
            
        }
    }

    /**
     * Méthode pour confirmer la validation d'un controle (ROLE controleur)
     * @Route("/api/control/confirm/{id}", methods={"PUT"})
     * @param int $id L'ID du contrôle à confirmer.
     * @return JsonResponse
    */
    #[Route('/control/confirm/{id}', methods:["PUT"])]
    public function confrimControlValidate($id)
    {
        try {
            $control = $this->controlRepository->find($id);

            if (!$control) {
                throw new Exception('control by id not found');
            }

            $control->setState('confirm');
            $this->entityManager->persist($control);
            $this->entityManager->flush();

            return $this->json([
                'message' => 'successful confirmation',
            ], JsonResponse::HTTP_OK);

        } catch (Exception $e) {
            $statusCode = $e->getMessage() === 'control by id not found' ? JsonResponse::HTTP_NOT_FOUND : JsonResponse::HTTP_INTERNAL_SERVER_ERROR;
            return $this->json(['error' => $e->getMessage()], $statusCode);
        }
    }



    /**
     * Permet de supprimer  un controle
     * @Route("/api/control/delete/{id}", methods={"DELETE"})
     * @param int $id L'identifiant du contrôle à supprimer.
     *
     * @return JsonResponse 
    */
    #[Route('/control/delete/{id}', methods:["DELETE"])]
    public function controlDelete($id)
    {
        try {

            $control = $this->controlRepository->find($id);

            if (!$control ) {
                throw new Exception('control by id not found');
            }

            $this->entityManager->remove($control);
            $this->entityManager->flush();

            return $this->json([
                'message' => 'delete successful',
            ], JsonResponse::HTTP_OK);

        } catch (Exception $e) {
            $statusCode = $e->getMessage() === 'control by id not found' ? JsonResponse::HTTP_NOT_FOUND : JsonResponse::HTTP_INTERNAL_SERVER_ERROR;
            return $this->json(['error' => $e->getMessage()], $statusCode);
        }
    }


    /**
     * Cette méthode reçoit des critères de recherche, filtre les controles
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-control", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-control', methods:["POST"])]
    public function getSearchControl(Request $request): JsonResponse
    {
        $requestData    = json_decode($request->getContent(), true);
        $search         = $requestData["search"] ?? null;
        $startDate      = $requestData["startDate"] ?? null;
        $endDate        = $requestData["endDate"] ?? null;

        $data = $this->controlRepository->searchControl($search, $startDate, $endDate);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }

    /**
     * Cette méthode reçoit un critères de recherche qui est le nombre jour, filtre les contrôles
     * selon le critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/filter-control-data", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant le critère de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les contrôles filtrés.
    */

    #[Route('/filter-control-data', methods:["POST"])]
    public function findPdfDataForPdfDownload(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $numberOfDays = $data['numberOfDays'] ?? null;

        if ($numberOfDays === null) {
            return new JsonResponse(['error' => 'numberOfDays is required'], 400);
        }

        $hours = $numberOfDays * 24;
        $controlValidated = $this->controlRepository->downloadControlValidated($hours);
        $controlInProgress = $this->controlRepository->downloadControlInProgress($hours);

        return $this->json([
            'controlValidated' => $controlValidated,
            'controlInProgress' => $controlInProgress
        ], JsonResponse::HTTP_OK);
    }
}