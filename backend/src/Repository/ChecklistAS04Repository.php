<?php

namespace App\Repository;

use App\Entity\ChecklistAS04;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ChecklistAS04>
 *
 * @method ChecklistAS04|null find($id, $lockMode = null, $lockVersion = null)
 * @method ChecklistAS04|null findOneBy(array $criteria, array $orderBy = null)
 * @method ChecklistAS04[]    findAll()
 * @method ChecklistAS04[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ChecklistAS04Repository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ChecklistAS04::class);
    }

//    /**
//     * @return ChecklistAS04[] Returns an array of ChecklistAS04 objects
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

//    public function findOneBySomeField($value): ?ChecklistAS04
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
