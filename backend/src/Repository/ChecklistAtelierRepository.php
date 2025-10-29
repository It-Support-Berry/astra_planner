<?php

namespace App\Repository;

use App\Entity\ChecklistAtelier;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ChecklistAtelier>
 *
 * @method ChecklistAtelier|null find($id, $lockMode = null, $lockVersion = null)
 * @method ChecklistAtelier|null findOneBy(array $criteria, array $orderBy = null)
 * @method ChecklistAtelier[]    findAll()
 * @method ChecklistAtelier[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ChecklistAtelierRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ChecklistAtelier::class);
    }

//    /**
//     * @return ChecklistAtelier[] Returns an array of ChecklistAtelier objects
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

//    public function findOneBySomeField($value): ?ChecklistAtelier
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
