<?php

namespace App\Repository;

use App\Entity\Leakage;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Leakage>
 *
 * @method Leakage|null find($id, $lockMode = null, $lockVersion = null)
 * @method Leakage|null findOneBy(array $criteria, array $orderBy = null)
 * @method Leakage[]    findAll()
 * @method Leakage[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class LeakageRepository extends ServiceEntityRepository
{
    use DateFilterTrait;

    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Leakage::class);
    }

//    /**
//     * @return Leakage[] Returns an array of Leakage objects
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

//    public function findOneBySomeField($value): ?Leakage
//    {
//        return $this->createQueryBuilder('l')
//            ->andWhere('l.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }


    /**
     * Méthode pour appliquer le filtre (mot clé et date )sur les fuites
     */
    public function searchLeakage($search, $startDate, $endDate)
    {
        $qb = $this->createQueryBuilder('l');
        $qb->leftJoin('l.team', 't')
                ->leftJoin('l.machine', 'm') 
                ->where('l.state = :state')
                ->setParameter('state', 'confirm')
        ;

        if ($search) {
            $qb->andWhere(
                $qb->expr()->orX(
                    $qb->expr()->like('t.name', ':search'),
                   $qb->expr()->like('m.name', ':search'),
                   $qb->expr()->like('l.description', ':search'),
                )
            )
           ->setParameter('search', '%' . $search . '%');
        }

        $this->applyDateFilter($qb, $startDate, $endDate, 'l', 'updatedAt');
        $qb->orderBy('l.updatedAt', 'DESC');

        return $qb->getQuery()->getResult();
    }
}
