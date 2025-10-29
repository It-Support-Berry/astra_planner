<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistMouldAssembly;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistMouldAssemblyCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistMouldAssembly::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
