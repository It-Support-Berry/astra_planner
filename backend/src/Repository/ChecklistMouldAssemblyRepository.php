<?php

namespace App\Repository;

use App\Entity\ChecklistMouldAssembly;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ChecklistMouldAssembly>
 *
 * @method ChecklistMouldAssembly|null find($id, $lockMode = null, $lockVersion = null)
 * @method ChecklistMouldAssembly|null findOneBy(array $criteria, array $orderBy = null)
 * @method ChecklistMouldAssembly[]    findAll()
 * @method ChecklistMouldAssembly[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ChecklistMouldAssemblyRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ChecklistMouldAssembly::class);
    }

//    /**
//     * @return ChecklistMouldAssembly[] Returns an array of ChecklistMouldAssembly objects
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

//    public function findOneBySomeField($value): ?ChecklistMouldAssembly
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
