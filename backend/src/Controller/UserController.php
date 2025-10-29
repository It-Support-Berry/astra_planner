<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Annotation\Route;


class UserController extends AbstractController
{
    private $entityManager;
    private $userRepository;
    private $passwordHasher;

    public function __construct(EntityManagerInterface $entityManager, UserRepository $userRepository, UserPasswordHasherInterface $passwordHasher) 
    {
        $this->entityManager    = $entityManager;
        $this->userRepository   = $userRepository;
        $this->passwordHasher   = $passwordHasher;
    }


    /**
     * Route pour l'inscription des utilisateurs.
     * @param Request $request La requête HTTP contenant les données de l'utilisateur.
     * 
     * @return JsonResponse La réponse JSON indiquant le succès ou l'échec de l'inscription.
    */
    #[Route('/register', methods: ["POST"])]
    public function register(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $matricule = $data["matricule"];
        
        // Vérifier si le matricule existe déjà
        if ($this->userExists($matricule)) {
            return $this->json(['message' => 'Matricule déjà utilisé. Veuillez choisir un autre.'], 409);
        }

        // Création de l'utilisateur
        $user = $this->createUser($data, $this->passwordHasher);

        $this->saveUser($user);

        return $this->json(['message' => 'Inscription réussie'], 201);
    }



    /**
     * Vérifie si un utilisateur existe par son matricule.
     * @param string $matricule Le matricule de l'utilisateur.
     * @return bool true si l'utilisateur existe, false sinon.
     */
    private function userExists(string $matricule): bool
    {
        return (bool) $this->userRepository->findOneBy(['matricule' => $matricule]);
    }

    /**
     * Crée un nouvel utilisateur avec les données fournies.
     * @param array $data Les données de l'utilisateur.
     * 
     * @return User L'entité utilisateur créée.
     */
    private function createUser(array $data): User
    {
        $user = new User();
        $user->setMatricule($data["matricule"]);
        $user->setFirstname($data["firstname"]);
        $user->setLastname($data["lastname"]);
        $user->setRoles([$data["roles"]]);

        $user->setPassword($this->hashPassword($user, $data["password"], $this->passwordHasher));

        return $user;
    }

    /**
     * Hache le mot de passe d'un utilisateur.
     * @param User $user L'utilisateur.
     * @param string $plainPassword Le mot de passe en clair.
     * @param UserPasswordHasherInterface $passwordHasher Le service de hachage des mots de passe.
     * 
     * @return string Le mot de passe haché.
     */
    private function hashPassword(User $user, string $plainPassword, UserPasswordHasherInterface $passwordHasher): string
    {
        return $passwordHasher->hashPassword($user, $plainPassword);
    }

    /**
     * Sauvegarde l'utilisateur dans la base de données.
     * @param User $user L'entité utilisateur à sauvegarder.
     * 
     * @return void
     */
    private function saveUser(User $user): void
    {
        $this->entityManager->persist($user);
        $this->entityManager->flush();
    }


    /**
     * Méthode pour rénitialiser le mot de passer d'un utilisateur 
     * @param Request $request La requête HTTP contenant les données de l'utilisateur.
     */
    #[Route('/reset-password', methods: ["PUT"])]
    public function resetPassword(Request $request, UserPasswordHasherInterface $passwordHasher): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $matricule = $data["matricule"];
        
        // Vérifier si l'utilisateur existe
        $user = $this->userRepository->findOneBy(['matricule' => $matricule]);

        if (!$user) {
            return $this->json(['message' => 'user not found'], 404);
        }

        // Réinitialisation du mot de passe
        $user->setPassword($this->hashPassword($user, $data["password"], $passwordHasher));

        $this->saveUser($user);

        return $this->json(['message' => 'update success'], 201);
    }
}
