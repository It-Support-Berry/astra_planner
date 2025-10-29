<?php

namespace App\Controller\Admin;

use App\Entity\PlanningPurpose;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;
class PlanningPurposeCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return PlanningPurpose::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
