<?php

namespace App\Repository;

use App\Entity\ChecklistColorChange;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ChecklistColorChange>
 *
 * @method ChecklistColorChange|null find($id, $lockMode = null, $lockVersion = null)
 * @method ChecklistColorChange|null findOneBy(array $criteria, array $orderBy = null)
 * @method ChecklistColorChange[]    findAll()
 * @method ChecklistColorChange[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ChecklistColorChangeRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ChecklistColorChange::class);
    }

//    /**
//     * @return ChecklistColorChange[] Returns an array of ChecklistColorChange objects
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

//    public function findOneBySomeField($value): ?ChecklistColorChange
//    {
//        return $this->createQueryBuilder('c')
//            ->andWhere('c.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }

}
