<?php

namespace App\Controller\Admin;

use App\Entity\ChecklistAS07;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ChecklistAS07CrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ChecklistAS07::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
