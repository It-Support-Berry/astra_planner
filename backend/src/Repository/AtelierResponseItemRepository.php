<?php

namespace App\Repository;

use App\Entity\AtelierResponseItem;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<AtelierResponseItem>
 *
 * @method AtelierResponseItem|null find($id, $lockMode = null, $lockVersion = null)
 * @method AtelierResponseItem|null findOneBy(array $criteria, array $orderBy = null)
 * @method AtelierResponseItem[]    findAll()
 * @method AtelierResponseItem[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class AtelierResponseItemRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, AtelierResponseItem::class);
    }

//    /**
//     * @return AtelierResponseItem[] Returns an array of AtelierResponseItem objects
//     */
//    public function findByExampleField($value): array
//    {
//        return $this->createQueryBuilder('a')
//            ->andWhere('a.exampleField = :val')
//            ->setParameter('val', $value)
//            ->orderBy('a.id', 'ASC')
//            ->setMaxResults(10)
//            ->getQuery()
//            ->getResult()
//        ;
//    }

//    public function findOneBySomeField($value): ?AtelierResponseItem
//    {
//        return $this->createQueryBuilder('a')
//            ->andWhere('a.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
