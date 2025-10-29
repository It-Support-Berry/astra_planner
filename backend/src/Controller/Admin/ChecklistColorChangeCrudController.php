<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistColorChange;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistColorChangeCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistColorChange::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
