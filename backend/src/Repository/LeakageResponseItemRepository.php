<?php

namespace App\Repository;

use App\Entity\LeakageResponseItem;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<LeakageResponseItem>
 *
 * @method LeakageResponseItem|null find($id, $lockMode = null, $lockVersion = null)
 * @method LeakageResponseItem|null findOneBy(array $criteria, array $orderBy = null)
 * @method LeakageResponseItem[]    findAll()
 * @method LeakageResponseItem[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class LeakageResponseItemRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, LeakageResponseItem::class);
    }

//    /**
//     * @return LeakageResponseItem[] Returns an array of LeakageResponseItem objects
//     */
//    public function findByExampleField($value): array
//    {
//        return $this->createQueryBuilder('l')
//            ->andWhere('l.exampleField = :val')
//            ->setParameter('val', $value)
//            ->orderBy('l.id', 'ASC')
//            ->setMaxResults(10)
//            ->getQuery()
//            ->getResult()
//        ;
//    }

//    public function findOneBySomeField($value): ?LeakageResponseItem
//    {
//        return $this->createQueryBuilder('l')
//            ->andWhere('l.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
