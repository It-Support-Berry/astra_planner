<?php

namespace App\Controller\Admin;

use App\Entity\Machine;
use App\Controller\Admin\MachineCrudController;
use App\Entity\ChecklistAS04;
use App\Entity\ChecklistAS07;
use App\Entity\ChecklistAS21;
use App\Entity\ChecklistAtelier;
use App\Entity\ChecklistLeakage;
use App\Entity\ChecklistColorChange;
use App\Entity\ChecklistMouldAssembly;
use App\Entity\ChecklistToConfirmPlanning;
use App\Entity\ControlDefault;
use App\Entity\DysfunctionDefault;
use App\Entity\PlanningPurpose;
use App\Entity\Team;
use App\Entity\User;
use App\Entity\ValidationPendingList;
use EasyCorp\Bundle\EasyAdminBundle\Config\Dashboard;
use EasyCorp\Bundle\EasyAdminBundle\Config\MenuItem;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractDashboardController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use EasyCorp\Bundle\EasyAdminBundle\Router\AdminUrlGenerator;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Session\SessionInterface;


class DashboardController extends AbstractDashboardController
{

    private $adminUrlGenerator;

    public function __construct(AdminUrlGenerator $adminUrlGenerator)
    {
        $this->adminUrlGenerator = $adminUrlGenerator;
    }


    #[Route('/admin', name: 'admin')]
    public function index(): Response
    {
        //dd($this->getUser()):
        return $this->redirect($this->adminUrlGenerator->setController(MachineCrudController::class)->generateUrl());
    }

    public function configureDashboard(): Dashboard
    {
        return Dashboard::new()
            ->setTitle('Backend');
    }

    public function configureMenuItems(): iterable
    {
        yield MenuItem::linkToDashboard('Accueil', 'fa fa-home');
        yield MenuItem::linkToCrud('Checklist Atelier', 'fas fa-list-check', ChecklistAtelier::class);
        yield MenuItem::linkToCrud('Checklist Fuite', 'fas fa-list-check', ChecklistLeakage::class);
        yield MenuItem::linkToCrud('Couleur / Version / OF', 'fas fa-list-check', ChecklistColorChange::class);
        yield MenuItem::linkToCrud('Démarrage AS04', 'fas fa-list-check', ChecklistAS04::class); 
        yield MenuItem::linkToCrud('Démarrage AS07', 'fas fa-list-check', ChecklistAS07::class); 
        yield MenuItem::linkToCrud('Démarrage AS21', 'fas fa-list-check', ChecklistAS21::class);
        yield MenuItem::linkToCrud('Equipe', 'fas fa-solid fa-people-group', Team::class);
        yield MenuItem::linkToCrud('Liste Défaut Aléa', 'fas fa-list', DysfunctionDefault::class);
        yield MenuItem::linkToCrud('Liste Validation Contrôle', 'fas fa-list-check', ValidationPendingList::class);
        yield MenuItem::linkToCrud('Liste Validation Checklist', 'fas fa-list-check', ChecklistToConfirmPlanning::class);
        yield MenuItem::linkToCrud('Machine', 'fas fa-list', Machine::class);
        yield MenuItem::linkToCrud('Montage de moule', 'fas fa-list-check', ChecklistMouldAssembly::class);
        yield MenuItem::linkToCrud('Motif Contrôle', 'fas fa-sliders-h', ControlDefault::class);
        yield MenuItem::linkToCrud('Motif Planification', 'fas fa-calendar-alt', PlanningPurpose::class);
        yield MenuItem::linkToCrud('Utilisateur', 'fas fa-solid fa-user', User::class);
    }
}
