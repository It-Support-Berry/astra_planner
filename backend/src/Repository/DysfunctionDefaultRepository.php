<?php

namespace App\Repository;

use App\Entity\DysfunctionDefault;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<DysfunctionDefault>
 *
 * @method DysfunctionDefault|null find($id, $lockMode = null, $lockVersion = null)
 * @method DysfunctionDefault|null findOneBy(array $criteria, array $orderBy = null)
 * @method DysfunctionDefault[]    findAll()
 * @method DysfunctionDefault[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class DysfunctionDefaultRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, DysfunctionDefault::class);
    }

//    /**
//     * @return DysfunctionDefault[] Returns an array of DysfunctionDefault objects
//     */
//    public function findByExampleField($value): array
//    {
//        return $this->createQueryBuilder('d')
//            ->andWhere('d.exampleField = :val')
//            ->setParameter('val', $value)
//            ->orderBy('d.id', 'ASC')
//            ->setMaxResults(10)
//            ->getQuery()
//            ->getResult()
//        ;
//    }

//    public function findOneBySomeField($value): ?DysfunctionDefault
//    {
//        return $this->createQueryBuilder('d')
//            ->andWhere('d.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
