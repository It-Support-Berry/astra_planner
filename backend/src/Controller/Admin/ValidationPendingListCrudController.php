<?php

namespace App\Controller\Admin;

use App\Entity\ValidationPendingList;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class ValidationPendingListCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return ValidationPendingList::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
