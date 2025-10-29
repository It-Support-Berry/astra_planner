<?php

namespace App\Repository;

use App\Entity\ChecklistAS07;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ChecklistAS07>
 *
 * @method ChecklistAS07|null find($id, $lockMode = null, $lockVersion = null)
 * @method ChecklistAS07|null findOneBy(array $criteria, array $orderBy = null)
 * @method ChecklistAS07[]    findAll()
 * @method ChecklistAS07[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ChecklistAS07Repository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ChecklistAS07::class);
    }

//    /**
//     * @return ChecklistAS07[] Returns an array of ChecklistAS07 objects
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

//    public function findOneBySomeField($value): ?ChecklistAS07
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
