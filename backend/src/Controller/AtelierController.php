<?php

namespace App\Controller;

use App\Entity\Atelier;
use App\Entity\AtelierResponseItem;
use App\Repository\AtelierRepository;
use App\Repository\ChecklistAtelierRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Annotation\Route;

class AtelierController extends AbstractController
{

    private $atelierRepository;
    private $checklistAtelierRepository; 

    public function __construct(
        AtelierRepository $atelierRepository, 
        ChecklistAtelierRepository $checklistAtelierRepository
    )
    {
        $this->atelierRepository            = $atelierRepository;
        $this->checklistAtelierRepository   = $checklistAtelierRepository;
    }   


    // Récupérer la liste des point a contrôler pour tour atelier
    #[Route('/atelier-checklists', methods:["GET"])]
    public function getAteliersCheklists(): JsonResponse
    {
        $data = $this->checklistAtelierRepository->findAll(['active' => true]);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Méthode pour créer un nouveau tour d'atelier 
     * @Route("/api/atelier/create", methods={"POST"})
     * @param Request $request The HTTP request object.
     * @return JsonResponse
     */
    #[Route('/atelier/create', methods:["POST"])]
    public function create(Request $request, EntityManagerInterface $entityManager): JsonResponse
    {
        $requestData = json_decode($request->getContent(), true);
        $description = $requestData['description'] ?? null;
        
        $atelier = new Atelier();
        $atelier->setDescription($description);
        $atelier->setUser($this->getUser());

        try {
            $entityManager->persist($atelier);

            foreach ($requestData as $questionId => $response) {
                if (is_numeric($questionId)) {
                    $atelierItem = new AtelierResponseItem();

                    $atelierItem->setResponse($response);
                    $atelierItem->setQuestion($this->checklistAtelierRepository->find($questionId));
                    $atelierItem->setAtelier($atelier);
    
                    $entityManager->persist($atelierItem);
                }
            }

            $entityManager->flush();

            return $this->json([
                'message' => 'Insertion completed successfully'
            ], JsonResponse::HTTP_OK);
        

        } catch (\Exception $e) {
            return $this->json(['message' => 'An error occurred during the insertion'. $e], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }
    }



    /**
     * Récupère la liste des tours effectués dans l'atelier
     * 
     * @Route("/api/atelier", methods={"GET"})
     * @param $responseRepository pour accéder aux informations de la bdd
     * @return JsonResponse
    */
    #[Route('/atelier', methods:["GET"])]
    public function getAteliers(): JsonResponse
    {
        $ateliers = $this->atelierRepository->findBy([],['createdAt' => 'DESC']);

        $data = $this->transformAteliers($ateliers);

        return $this->json([
            'data' => $data,
        ], JsonResponse::HTTP_OK);
    }


    /**
     * Récupère les détails de la question et sa réponse
     * 
     * @Route("/api/atelier/{id}", methods={"GET"})
     * @param $responseRepository pour accéder aux informations de la bdd
     * @return JsonResponse
    */
    #[Route('/atelier/{id}', methods:["GET"])]
    public function getAtelierById($id): JsonResponse
    {
        $atelier = $this->atelierRepository->find($id);
        if (!$atelier) {
            throw new NotFoundHttpException("Atelier not found");
        }

        $data = [
            'id' => $atelier->getId(),
            'description' => $atelier->getDescription(),
            'user' => [
                'id' => $atelier->getUser()->getId(),
                'firstname' => $atelier->getUser()->getFirstname(),
                'lastname' => $atelier->getUser()->getLastname()
            ],
            'createdAt' => $atelier->getCreatedAt(),
            'atelierResponseItems' => array_map(function($responseItem) {
                return [
                    'response' => $responseItem->getResponse(),
                    'question' => $responseItem->getQuestion()->getDescription(),
                ];
            }, $atelier->getAtelierResponseItems()->toArray())
        ];

        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);
    }
    

    /**
     * Cette méthode reçoit des critères de recherche, filtre les tours atelier 
     * selon ces critères, et renvoie les résultats sous forme de réponse JSON.
     * 
     * @Route("/search-atelier", methods={"POST"})
     * 
     * @param Request $request La requête HTTP contenant les critères de recherche en format JSON.
     * @return JsonResponse Une réponse JSON contenant les planifications filtrées.
     */
    #[Route('/search-ateliers', methods:["POST"])]
    public function getSearchAteliers(Request $request): JsonResponse
    {
        $requestData = json_decode($request->getContent(), true);
        $search = $requestData["search"] ?? null;
        $startDate = $requestData["startDate"] ?? null;
        $endDate = $requestData["endDate"] ?? null;

        $ateliers = $this->atelierRepository->searchAtelier($search, $startDate, $endDate); 
        $data = $this->transformAteliers($ateliers);

        return $this->json([
            'data' => $data
        ], JsonResponse::HTTP_OK);
    }

    /**
     * Méthode réutilisable pour transformer les objets tour atelier en tableau de données
     * @param array $ateliers Un tableau d'objets Leakage
     * @return array Un tableau de tableaux associatifs contenant les données des Leakages
     */
    private function transformAteliers(array $ateliers): array
    {
        return array_map(function($ateliersItem) {
            return [
                'id'            => $ateliersItem->getId(),
                'user'          => $ateliersItem->getUser(),
                'description'   => $ateliersItem->getDescription(),
                'createdAt'     => $ateliersItem->getCreatedAt()
            ];
        }, $ateliers);
    }

}   
