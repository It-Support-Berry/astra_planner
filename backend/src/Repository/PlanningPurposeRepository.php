<?php

namespace App\Repository;

use App\Entity\PlanningPurpose;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<PlanningPurpose>
 *
 * @method PlanningPurpose|null find($id, $lockMode = null, $lockVersion = null)
 * @method PlanningPurpose|null findOneBy(array $criteria, array $orderBy = null)
 * @method PlanningPurpose[]    findAll()
 * @method PlanningPurpose[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class PlanningPurposeRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, PlanningPurpose::class);
    }

//    /**
//     * @return PlanningPurpose[] Returns an array of PlanningPurpose objects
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

//    public function findOneBySomeField($value): ?PlanningPurpose
//    {
//        return $this->createQueryBuilder('p')
//            ->andWhere('p.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
