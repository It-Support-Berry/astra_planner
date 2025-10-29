<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistLeakage;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistLeakageCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistLeakage::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
