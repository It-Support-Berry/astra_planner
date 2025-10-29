<?php

namespace App\Controller;

use App\Entity\Dysfunction;
use App\Entity\DysfunctionDefault;
use App\Repository\DysfunctionDefaultRepository;
use App\Repository\DysfunctionRepository;
use App\Repository\MachineRepository;
use App\Repository\TeamRepository;
use Doctrine\ORM\EntityManagerInterface;
use Exception;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Annotation\Route;

class DysfunctionController extends AbstractController
{
    private $dysfunctionRepository;
    private $entityManager;
    private $machineRepository;
    private $teamRepository;
    private $dysfunctionDefaultRepository; 

    public function __construct(
        DysfunctionRepository           $dysfunctionRepository, 
        EntityManagerInterface          $entityManager, 
        MachineRepository               $machineRepository,
        TeamRepository                  $teamRepository, 
        DysfunctionDefaultRepository    $dysfunctionDefaultRepository
    )
    {
        $this->dysfunctionRepository            = $dysfunctionRepository;
        $this->entityManager                    = $entityManager;
        $this->machineRepository                = $machineRepository;
        $this->teamRepository                   = $teamRepository;
        $this->dysfunctionDefaultRepository     = $dysfunctionDefaultRepository;
    }



     /**
     * Méthode pour récupérer les motifs de dysfonctionnements (Aléas)
     * @Route("/api/dysfunctions-default", methods={"GET"})
     *
     * @return JsonResponse
     */
    #[Route('/dysfunction-defaults', methods:["GET"])]
    public function getDysfunctionDefaults(): JsonResponse
    {
        $data = $this->dysfunctionDefaultRepository->findBy(['active' => true],['name' => 'ASC']);

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour récupérer les dysfonctionnements (Aléas)
     * @Route("/api/dysfunction", methods={"GET"})
     *
     * @return JsonResponse
     */
    #[Route('/dysfunctions', methods:["GET"])]
    public function getDysfunctions(): JsonResponse
    {
        $data = $this->dysfunctionRepository->findBy(['state' => true, 'type' => 'dysfunction'], ['updatedAt' => 'DESC']);

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }

    /**
     * Méthode pour récupérer les dysfonctionnements (Aléas) de type sécurité
     * @Route("/api/dysfunction-type-security", methods={"GET"})
     *
     * @return JsonResponse
     */
    #[Route('/dysfunctions-type-security', methods:["GET"])]
    public function getDysfunctionsTypeSecurity(): JsonResponse
    {
        $data = $this->dysfunctionRepository->findBy(['state' => true, 'type' => 'security'], ['updatedAt' => 'DESC']);

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Récupère les détails sur un dysfonctionnement (nouveau aléa) spécifique en utilisant son identifiant
     * @Route("/api/dysfunction-details/{id}", methods={"GET"})
     * @param int $id L'identifiant de l'aléa à récupérer.
     *
     * @return JsonResponse 
    */
    #[Route('/dysfunction/details/{id}', methods:["GET"])]
    public function getDysfunctionById($id,): JsonResponse
    {        
        try {
            $data = $this->dysfunctionRepository->find($id);

            if (!$data) {
                throw new Exception('dysfunction not found');
            }
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        return $this->json([
            'data' => $data
        ],JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour créer nouveau aléa
     * @Route("/api/dysfunction/create", methods={"POST"})
     * @param Request $request l'objet de requête HTTP.
     * @return JsonResponse
     */
    #[Route('/dysfunction/create', methods:["POST"])]
    public function dysfunctionCreate(Request $request)
    {
        $data                   = json_decode($request->getContent(), true);
        $action                 = $data["action"];
        $dataMachine            = $data["machine"];
        $dataTeam               = $data["team"];
        $defaults               = $data["defaults"];
        $solution               = $data["solution"] ?? null;
        $dataDysfunctionDefault = $data["dysfunctionDefault"] ?? null;
        $type                   = $data["type"];

        try {
            list($team, $machines, $dysfunctionDefault) = $this->validateTeamAndMachines($dataTeam, $dataMachine, $dataDysfunctionDefault);
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_NOT_FOUND);
        }

        $dysfunction = $this->createDysfunction($team, $defaults, $solution, $machines, $type, $dysfunctionDefault);

        if ($action === 'Resolve') {
            $this->resolveDysfunction($dysfunction);
        }

        return $this->saveDysfunction($dysfunction, 'successful insertion');
    }


    /**
     * Permet de modifier ou de valider un dysfonctionnement (aléa)
     * @Route("/api/dysfunction/update-validate/{id}", methods={"GET"})
     * @param int $id L'identifiant de l'aléa à récupérer.
     *
     * @return JsonResponse 
    */
    #[Route('/dysfunction/update-validate/{id}', methods:["PUT"])]
    public function updateOrValidateDysfunction(Request $request, $id)
    {
        $dysfunction = $this->dysfunctionRepository->find($id);

        if (!$dysfunction) {
            return $this->json(['message' => 'Dysfunction not found'], JsonResponse::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        $action = $data["action"];
        $solution = $data["solution"] ?? null;

        if ($action === 'Validate') {
            $dysfunction->setDefaults($dysfunction->getDefaults() . "\n" . $this->getUser()->getFirstName() . " " . $this->getUser()->getLastName() . " : " . $solution);
        } elseif ($action === 'Resolve') {
            $this->resolveDysfunction($dysfunction, $solution);
        }

        return $this->saveDysfunction($dysfunction, 'update successful');
    }


    /**
     * Méthode pour valider la machine et equipe 
     */
    private function validateTeamAndMachines($dataTeam, $dataMachine, $dataDysfunctionDefault)
    {
        $team = $this->teamRepository->find($dataTeam);
        if (!$team) {
            throw new NotFoundHttpException("Team not found");
        }

        $machines = $this->machineRepository->findBy(['id' => $dataMachine]);
        if (count($machines) !== count($dataMachine)) {
            throw new BadRequestHttpException("Some machines do not exist");
        }

        $dysfunctionDefault = $this->dysfunctionDefaultRepository->find($dataDysfunctionDefault);
        if (!$dysfunctionDefault) {
            throw new NotFoundHttpException("dysfunctionDefault not found");
        }

        return [$team, $machines, $dysfunctionDefault];
    }

    /**
     * Méthode pour créer un aléa
     */
    private function createDysfunction($team, $defaults, $solution, $machines, $type, $dysfunctionDefault)
    {
        $dysfunction = new Dysfunction();
        $dysfunction->setTeam($team)
            ->setDefaults($this->getUser()->getFirstName() . " " . $this->getUser()->getLastName() . " : " . $defaults)
            ->setSolution($solution)
            ->setUser($this->getUser())
            ->setType($type)   
            ->setDysfunctionDefaults($dysfunctionDefault) 
        ;

        foreach ($machines as $machine) {
            $dysfunction->addMachine($machine);
        }

        return $dysfunction;
    }

    /**
     * Méthode pour resoudre un aléas
     */
    private function resolveDysfunction($dysfunction, $solution = null)
    {
        $dysfunction->setUserResolve($this->getUser())
            ->setUpdatedAt(new \DateTimeImmutable('now'))
            ->setState(true);

        if ($solution) {
            $dysfunction->setSolution($solution);
        }
    }

    /**
     * Méthode pour enregister 
     */
    private function saveDysfunction($dysfunction, $message)
    {
        try {
            $this->entityManager->persist($dysfunction);
            $this->entityManager->flush();
        } catch (Exception $e) {
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return $this->json([
            'message' => $message,
        ], JsonResponse::HTTP_OK);
    }



    /**
     * Permet de supprimer  un dysfonctionnement (aléa)
     * @Route("/api/dysfunction/delete/{id}", methods={"DELETE"})
     * @param int $id L'identifiant de l'aléa à supprimer.
     *
     * @return JsonResponse 
    */
    #[Route('/dysfunction/delete/{id}', methods:["DELETE"])]
    public function dysfunctionDelete($id)
    {
        $dysfunction = $this->dysfunctionRepository->find($id);

        // Vérifier si l'aléa existe 
        if (!$dysfunction) {
            return $this->json([
                'message' => 'Dysfunction not found',
            ], JsonResponse::HTTP_NOT_FOUND);
        }

        try {
            // Utiliser une transaction pour s'assurer que la suppression est effectuée avec succès
            $this->entityManager->remove($dysfunction);
            $this->entityManager->flush();
            
        } catch (Exception $e) {
            // Annuler la transaction en cas d'erreur
            return $this->json(['error' => $e->getMessage()], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }
        return $this->json([
            'message' => 'delete successful',
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Cette méthode reçoit des critères de recherche, filtre les aléas
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-dysfunction", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-dysfunction', methods:["POST"])]
    public function getSearchDysfunction(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $search = $data["search"] ?? null;
        $startDate = $data["startDate"] ?? null;
        $endDate = $data["endDate"] ?? null;

        $data = $this->dysfunctionRepository->searchDysfunction($search, $startDate, $endDate);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }

    /**
     * Cette méthode reçoit des critères de recherche, filtre les aléas de type security
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-dysfunction-type-security", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-dysfunction-type-security', methods:["POST"])]
    public function getSearchDysfunctionTypeSecurity(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $search = $data["search"] ?? null;
        $startDate = $data["startDate"] ?? null;
        $endDate = $data["endDate"] ?? null;

        $data = $this->dysfunctionRepository->searchSecurity($search, $startDate, $endDate);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }

    /**
     * Cette méthode reçoit des critères de recherche, filtre les aléas en cours
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-dysfunction-in-progress", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
    */
    #[Route('/search-dysfunction-in-progress', methods:["POST"])]
    public function getSearchDysfunctionInProgress(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $search = $data["search"] ?? null;
        $startDate = $data["startDate"] ?? null;
        $endDate = $data["endDate"] ?? null;

        $data = $this->dysfunctionRepository->searchDysfunctionInProgress($search, $startDate, $endDate);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }



        /**
     * Cette méthode reçoit un critères de recherche qui est le nombre jour, filtre les aléas (dysfunction)
     * selon le critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/filter-dysfunction-data", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant le critère de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les contrôles filtrés.
    */
    #[Route('/filter-dysfunction-data', methods:["POST"])]
    public function findDysfunctionDataForPdfDownload(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $numberOfDays = $data['numberOfDays'] ?? null;

        if ($numberOfDays === null) {
            return new JsonResponse(['error' => 'numberOfDays is required'], 400);
        }

        $hours = $numberOfDays * 24;
        $dysfunctionValidated = $this->dysfunctionRepository->downloadDysfunctionValidated($hours);
        $dysfunctionInProgress = $this->dysfunctionRepository->downloadDysfunctionInProgress($hours);

        return $this->json([
            'dysfunctionValidated' => $dysfunctionValidated,
            'dysfunctionInProgress' => $dysfunctionInProgress
        ], JsonResponse::HTTP_OK);
    }
}
