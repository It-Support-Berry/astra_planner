<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistAtelier;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistAtelierCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistAtelier::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
