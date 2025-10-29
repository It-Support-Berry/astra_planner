<?php

namespace App\Repository;

use App\Entity\Dysfunction;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Dysfunction>
 *
 * @method Dysfunction|null find($id, $lockMode = null, $lockVersion = null)
 * @method Dysfunction|null findOneBy(array $criteria, array $orderBy = null)
 * @method Dysfunction[]    findAll()
 * @method Dysfunction[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class DysfunctionRepository extends ServiceEntityRepository
{
    use DateFilterTrait;
    
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Dysfunction::class);
    }

    //    /**
    //     * @return Dysfunction[] Returns an array of Dysfunction objects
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

    //    public function findOneBySomeField($value): ?Dysfunction
    //    {
    //        return $this->createQueryBuilder('d')
    //            ->andWhere('d.exampleField = :val')
    //            ->setParameter('val', $value)
    //            ->getQuery()
    //            ->getOneOrNullResult()
    //        ;
    //    }

    /**
     * Méthode pour appliquer le filtre sur les aléas validés de type dysfunction
     */
    public function searchDysfunction($search, $startDate, $endDate)
    {
        return $this->searchByType($search, $startDate, $endDate, 'dysfunction', 1, 'updatedAt');
    }


    /**
     * Méthode pour appliquer le filtre sur les aléas validés de type secutité 
     */
    public function searchSecurity($search, $startDate, $endDate)
    {
        return $this->searchByType($search, $startDate, $endDate, 'security', 1, 'updatedAt');
    }

    /**
     * Méthode pour appliquer le filtre sur les aléas en cours de type secutité 
     */
    public function searchDysfunctionInProgress($search, $startDate, $endDate)
    {
        return $this->searchByType($search, $startDate, $endDate, 'dysfunction', 0, 'createdAt');
    }


    /**
     * Fonction générique utilisée pour factoriser le code lors du téléchargement sur les pages historiques
     */
    private function searchByType ($search, $startDate, $endDate, $type, $state, $field){
        $qb = $this->createQueryBuilder('d');
        $qb->leftJoin('d.team', 't')
            ->leftJoin('d.machine', 'm')
            ->leftJoin('d.dysfunctionDefaults', 'dd') 
            ->where('d.state = :state')
            ->andWhere('d.type = :type') 
            ->setParameter('state', $state)
            ->setParameter('type', $type)
        ;

        if ($search) {
            $qb->andWhere(
                $qb->expr()->orX(
                    $qb->expr()->like('t.name', ':search'),
                    $qb->expr()->like('m.name', ':search'),
                    $qb->expr()->like('dd.name', ':search'),
                    $qb->expr()->like('d.defaults', ':search'),
                    $qb->expr()->like('d.solution', ':search')
                )
            )
            ->setParameter('search', '%' . $search . '%');
        }

        // if ($search) {
        //     $qb->andWhere(
        //         $qb->expr()->orX(
        //             $qb->expr()->like('t.name', ':search'),
        //             $qb->expr()->like('m.name', ':search'),
        //             $qb->expr()->like('d.defaults', ':search'),
        //             $qb->expr()->like('d.solution', ':search')
        //         )
        //     )
        //     ->setParameter('search', '%' . $search . '%');
        // }
        
        $this->applyDateFilter($qb, $startDate, $endDate, 'd', $field);
        $qb->orderBy('d.updatedAt', 'DESC');

        return $qb->getQuery()->getResult();
    }


    /**
     * Méthode pour télécharger les données validées qui sont filtrées sur le nombre de jour pour 
     */
    public function downloadDysfunctionValidated(int $hours): array
    {
        $qb = $this->createQueryBuilder('d');
        $this->downloadFilteredData($qb, $hours, 1, 'dysfunction', 'updatedAt');
        $qb->orderBy('d.updatedAt', 'DESC');

        return $qb->getQuery()->getResult();
    }


    /**
     * Méthode pour télécharger les données en cours qui sont filtrées sur le nombre de jour pour 
     */
    public function downloadDysfunctionInProgress(int $hours): array
    {
        $qb = $this->createQueryBuilder('d');
        $this->downloadFilteredData($qb, $hours, 0, 'dysfunction', 'createdAt');
        $qb->orderBy('d.createdAt', 'DESC');

        return $qb->getQuery()->getResult();
    }
}
