<?php

namespace App\Repository;

use App\Entity\ChecklistToConfirmPlanning;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ChecklistToConfirmPlanning>
 *
 * @method ChecklistToConfirmPlanning|null find($id, $lockMode = null, $lockVersion = null)
 * @method ChecklistToConfirmPlanning|null findOneBy(array $criteria, array $orderBy = null)
 * @method ChecklistToConfirmPlanning[]    findAll()
 * @method ChecklistToConfirmPlanning[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ChecklistToConfirmPlanningRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ChecklistToConfirmPlanning::class);
    }

//    /**
//     * @return ChecklistToConfirmPlanning[] Returns an array of ChecklistToConfirmPlanning objects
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

//    public function findOneBySomeField($value): ?ChecklistToConfirmPlanning
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
