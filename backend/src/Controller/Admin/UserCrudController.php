<?php

namespace App\Controller\Admin;

use App\Entity\User;
use EasyCorp\Bundle\EasyAdminBundle\Field\ChoiceField;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;
use EasyCorp\Bundle\EasyAdminBundle\Config\Action;
use EasyCorp\Bundle\EasyAdminBundle\Config\Actions;


class UserCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return User::class;
    }


    public function configureActions(Actions $actions): Actions
    {
        return $actions 
        ->disable(Action::DELETE) 
        ->disable(Action::NEW)
        ; 
    }
    
    
    public function configureFields(string $pageName): iterable
    {
        return [
            TextField::new('firstname'),
            TextField::new('lastname'),
            TextField::new('matricule'),
            ChoiceField::new('roles')
                ->setChoices([
                    'Admin' => 'ROLE_ADMIN',
                    'Qualité' => 'ROLE_QUALITY',
                    'Chef d\'équipe' => 'ROLE_LEADER',
                    'Maintenance Générale' => 'ROLE_MAINTENANCE',
                ])
            ->allowMultipleChoices(true)
            ->renderExpanded(false)
            ->renderAsBadges(), 
        ];
    }
    
}
