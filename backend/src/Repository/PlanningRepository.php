<?php

namespace App\Repository;

use App\Entity\Planning;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Planning>
 *
 * @method Planning|null find($id, $lockMode = null, $lockVersion = null)
 * @method Planning|null findOneBy(array $criteria, array $orderBy = null)
 * @method Planning[]    findAll()
 * @method Planning[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class PlanningRepository extends ServiceEntityRepository
{
    use DateFilterTrait;

    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Planning::class);
    }

//    /**
//     * @return Planning[] Returns an array of Planning objects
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

//    public function findOneBySomeField($value): ?Planning
//    {
//        return $this->createQueryBuilder('p')
//            ->andWhere('p.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }


    // methode qui affiche la liste des planifications confirmées
    public function getPlanningConfirm()
    {
        $qb = $this->createQueryBuilder('p');
        $qb ->Where('p.state = :confirm')
            ->andwhere('p.type = :planning')
            ->setParameter('confirm', 'confirm')
            ->setParameter('planning', 'planning')
            ->addOrderBy('p.updatedAt', 'DESC')
        ;
        return $qb->getQuery()->getResult();
    }
 
    // methode qui affiche la liste des planifications confirmées
    public function getPlanningMissed()
    {
        $qb = $this->createQueryBuilder('p');
        $qb ->Where('p.state = :confirm')
            ->andwhere('p.type = :missed')
            ->setParameter('confirm', 'confirm')
            ->setParameter('missed', 'missed')
            ->addOrderBy('p.updatedAt', 'DESC')
        ;
        return $qb->getQuery()->getResult();
    }


    /**
     * Méthode pour récupérer la liste des planifications a afficher sur la page d'accueil
     */
    public function getPlannings()
    {
        $qb = $this->createQueryBuilder('p')
            ->where('p.state = :schedule')
            ->setParameter('schedule', 'schedule')
            ->addOrderBy('p.isUrgent', 'DESC')
            ->addOrderBy('p.date', 'ASC')
            ->addOrderBy('p.team', 'ASC')
            ->select('p');

        return $qb->getQuery()->getResult();
    }


    /**
     * Méthode pour récupérer les détails d'une planification
     */
    public function getPlanningById($id)
    {
        $qb = $this->createQueryBuilder('p')
            ->where('p.id = :id')
            ->setParameter('id', $id)
            ->select('p');

        return $qb->getQuery()->getResult();
    }


    /**
     * Méthode pour appliquer la recherche par mot clé et par dates
     */
    public function searchPlanning($search, $startDate, $endDate)
    {
        return $this->searchByType($search, $startDate, $endDate, 'planning');
    }

    /**
     * Méthode pour appliquer la recherche par mot clé et par dates sur les anciennes planifications
     */
    public function searchPlanningMised($search, $startDate, $endDate)
    {
        return $this->searchByType($search, $startDate, $endDate, 'missed');
    }


    private function searchByType($search, $startDate, $endDate, $type)
    {
        $qb = $this->createQueryBuilder('p');
        $qb->leftJoin('p.team', 't')
            ->leftJoin('p.machine', 'm')
            ->leftJoin('p.planningPurpose', 'pp')
            ->where('p.state = :state')
            ->andWhere('p.type = :type')
            ->setParameter('state', 'confirm')
            ->setParameter('type', $type);

        if ($search) {
            $qb->andWhere(
                $qb->expr()->orX(
                    $qb->expr()->like('t.name', ':search'),
                    $qb->expr()->like('m.name', ':search'),
                    $qb->expr()->like('pp.description', ':search')
                )
            )
            ->setParameter('search', '%' . $search . '%');
        }

        $this->applyDateFilter($qb, $startDate, $endDate, 'p', 'updatedAt');
        $qb->orderBy('p.updatedAt', 'DESC');

        return $qb->getQuery()->getResult();
    }

}
