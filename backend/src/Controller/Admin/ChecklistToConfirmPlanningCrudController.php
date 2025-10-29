<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistToConfirmPlanning;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistToConfirmPlanningCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistToConfirmPlanning::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
