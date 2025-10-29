<?php

namespace App\Repository;

use App\Entity\ActionPlan;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ActionPlan>
 *
 * @method ActionPlan|null find($id, $lockMode = null, $lockVersion = null)
 * @method ActionPlan|null findOneBy(array $criteria, array $orderBy = null)
 * @method ActionPlan[]    findAll()
 * @method ActionPlan[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ActionPlanRepository extends ServiceEntityRepository
{

    use DateFilterTrait;

    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ActionPlan::class);
    }

//    /**
//     * @return ActionPlan[] Returns an array of ActionPlan objects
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

//    public function findOneBySomeField($value): ?ActionPlan
//    {
//        return $this->createQueryBuilder('p')
//            ->andWhere('p.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }


    public function searchActionPlan($search, $startDate, $endDate)
    {
        $qb = $this->createQueryBuilder('a');
        $qb->leftJoin('a.team', 't')
                ->leftJoin('a.machine', 'm')
        ;

        if ($search) {
            $qb->andWhere(
                $qb->expr()->orX(
                    $qb->expr()->like('t.name', ':search'),
                    $qb->expr()->like('m.name', ':search'),
                    $qb->expr()->like('a.defaults', ':search'),
                    $qb->expr()->like('a.solution', ':search')
                )
            )
        ->setParameter('search', '%' . $search . '%');
        }

        $this->applyDateFilter($qb, $startDate, $endDate, 'a', 'createdAt');
        $qb->orderBy('a.createdAt', 'DESC');

        return $qb->getQuery()->getResult();
    }
}
