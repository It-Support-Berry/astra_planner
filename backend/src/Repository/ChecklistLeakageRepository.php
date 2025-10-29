<?php

namespace App\Repository;

use App\Entity\ChecklistLeakage;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ChecklistLeakage>
 *
 * @method ChecklistLeakage|null find($id, $lockMode = null, $lockVersion = null)
 * @method ChecklistLeakage|null findOneBy(array $criteria, array $orderBy = null)
 * @method ChecklistLeakage[]    findAll()
 * @method ChecklistLeakage[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ChecklistLeakageRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ChecklistLeakage::class);
    }

//    /**
//     * @return ChecklistLeakage[] Returns an array of ChecklistLeakage objects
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

//    public function findOneBySomeField($value): ?ChecklistLeakage
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
