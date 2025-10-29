<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistAS04;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistAS04CrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistAS04::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
