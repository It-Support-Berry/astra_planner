<?php

namespace App\Repository;

use App\Entity\ValidationPendingList;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ValidationPendingList>
 *
 * @method ValidationPendingList|null find($id, $lockMode = null, $lockVersion = null)
 * @method ValidationPendingList|null findOneBy(array $criteria, array $orderBy = null)
 * @method ValidationPendingList[]    findAll()
 * @method ValidationPendingList[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ValidationPendingListRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ValidationPendingList::class);
    }

//    /**
//     * @return ValidationPendingList[] Returns an array of ValidationPendingList objects
//     */
//    public function findByExampleField($value): array
//    {
//        return $this->createQueryBuilder('v')
//            ->andWhere('v.exampleField = :val')
//            ->setParameter('val', $value)
//            ->orderBy('v.id', 'ASC')
//            ->setMaxResults(10)
//            ->getQuery()
//            ->getResult()
//        ;
//    }

//    public function findOneBySomeField($value): ?ValidationPendingList
//    {
//        return $this->createQueryBuilder('v')
//            ->andWhere('v.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
