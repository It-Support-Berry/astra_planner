<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistAS21;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistAS21CrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistAS21::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
