<?php

namespace App\Repository;

use App\Entity\Control;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Controle>
 *
 * @method Controle|null find($id, $lockMode = null, $lockVersion = null)
 * @method Controle|null findOneBy(array $criteria, array $orderBy = null)
 * @method Controle[]    findAll()
 * @method Controle[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ControlRepository extends ServiceEntityRepository
{
    use DateFilterTrait;

    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Control::class);
    }

//    /**
//     * @return Controle[] Returns an array of Controle objects
//     */
//    public function findByExampleField($value): array
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->orderBy('c.id', 'ASC')
//            ->setMaxResults(10)
//            ->getQuery()
//            ->getResult()
//        ;
//    }

//    public function findOneBySomeField($value): ?Controle
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }


   // methode qui affiche la liste des controls qui ne sont pas confirmés
   public function getControls()
   {
        $qb = $this->createQueryBuilder('c');
        $qb ->Where('c.state != :confirm ')
            ->setParameter('confirm', 'confirm')
            ->addOrderBy('c.stoped', 'DESC')
            ->addOrderBy('c.createdAt', 'ASC')
            ->addOrderBy('c.team', 'ASC')
        ;
        return $qb->getQuery()->getResult();
   }


   // Méthode pour appliquer la recherche
   public function searchControl($search, $startDate, $endDate)
   {
        $qb = $this->createQueryBuilder('c');
        $qb->leftJoin('c.team', 't')
                ->leftJoin('c.machine', 'm') 
                ->where('c.state = :state')
                ->setParameter('state', 'confirm')
        ;

        if ($search) {
            $qb->andWhere(
                $qb->expr()->orX(
                    $qb->expr()->like('t.name', ':search'),
                   $qb->expr()->like('m.name', ':search'),
                   $qb->expr()->like('c.mold', ':search'),
                   $qb->expr()->like('c.tint', ':search'),
                   $qb->expr()->like('c.article', ':search'),
                   $qb->expr()->like('c.description', ':search'),
                   $qb->expr()->like('c.descriptionResolve', ':search'),
                )
            )
           ->setParameter('search', '%' . $search . '%');
        }

        $this->applyDateFilter($qb, $startDate, $endDate, 'c', 'updatedAt');
        $qb->orderBy('c.updatedAt', 'DESC');

        return $qb->getQuery()->getResult();
   }


    /**
     * Méthode pour obtenir les données validées qui sont filtrées sur le nombre de jour 
     */
    public function downloadControlValidated(int $hours): array
    {
        $qb = $this->createQueryBuilder('d');
        $this->downloadFilteredData($qb, $hours, 'confirm', null, 'updatedAt');
        $qb->orderBy('d.updatedAt', 'DESC');

        return $qb->getQuery()->getResult();
    }


    /**
     * Méthode pour obtenir les données en cours qui sont filtrées sur le nombre de jour 
     */
    public function downloadControlInProgress(int $hours): array
    {
        $qb = $this->createQueryBuilder('d');
        $this->downloadFilteredData($qb, $hours, 'control', null, 'createdAt');
        $qb->orderBy('d.createdAt', 'DESC');
 
         return $qb->getQuery()->getResult();
    }
}
