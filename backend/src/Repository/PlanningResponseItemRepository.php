<?php

namespace App\Repository;

use App\Entity\PlanningResponseItem;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<PlanningResponseItem>
 *
 * @method PlanningResponseItem|null find($id, $lockMode = null, $lockVersion = null)
 * @method PlanningResponseItem|null findOneBy(array $criteria, array $orderBy = null)
 * @method PlanningResponseItem[]    findAll()
 * @method PlanningResponseItem[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class PlanningResponseItemRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, PlanningResponseItem::class);
    }

//    /**
//     * @return PlanningResponseItem[] Returns an array of PlanningResponseItem objects
//     */
//    public function findByExampleField($value): array
//    {
//        return $this->createQueryBuilder('p')
//            ->andWhere('p.exampleField = :val')
//            ->setParameter('val', $value)
//            ->orderBy('p.id', 'ASC')
//            ->setMaxResults(10)
//            ->getQuery()
//            ->getResult()
//        ;
//    }

//    public function findOneBySomeField($value): ?PlanningResponseItem
//    {
//        return $this->createQueryBuilder('p')
//            ->andWhere('p.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
