<?php

namespace App\Controller\Admin;

use App\Entity\DysfunctionDefault;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;

class DysfunctionDefaultCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return DysfunctionDefault::class;
    }

    public function configureActions(Actions $actions): Actions
    {
        return $actions 
            ->disable(Action::DELETE) 
        ; 
    }
}
