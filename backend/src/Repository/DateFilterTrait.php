<?php

namespace App\Repository;

use Doctrine\ORM\QueryBuilder;

trait DateFilterTrait
{   

    /**
     * Applique des filtres de date à une requête QueryBuilder.
     * 
     * Cette méthode ajoute des conditions à une instance de QueryBuilder pour 
     * filtrer les résultats en fonction des paramètres de date de début et de fin.
     * 
     * @param QueryBuilder $qb L'instance de QueryBuilder à laquelle les filtres de date seront appliqués.
     * @param string|null $startDate La date de début pour le filtre (format 'Y-m-d'). Peut être null.
     * @param string|null $endDate La date de fin pour le filtre (format 'Y-m-d'). Peut être null.
     * @param string $alias L'alias de la table utilisé dans la requête. Par défaut, 'p'.
     * @return QueryBuilder Retourne l'instance de QueryBuilder avec les filtres de date appliqués.
     */

    protected function applyDateFilter(QueryBuilder $qb, $startDate, $endDate, $alias = 'p', $field = 'updatedAt')
    {
        if (!in_array($field, ['createdAt', 'updatedAt'])) {
            throw new \InvalidArgumentException('Invalid field specified. Allowed fields are createdAt and updatedAt.');
        }

        if ($startDate || $endDate) {
            $startDateTime = $startDate ? new \DateTime($startDate) : null;
            $endDateTime = $endDate ? (new \DateTime($endDate))->modify('+1 day') : null;

            if ($startDateTime) {
                $startDateTime->setTime(0, 0, 0);
            }

            if ($endDateTime) {
                $endDateTime->setTime(23, 59, 59);
            }

            if ($startDateTime && $endDateTime) {
                $qb->andWhere("$alias.$field BETWEEN :startDate AND :endDate")
                    ->setParameter('startDate', $startDateTime->format('Y-m-d 00:00:00'))
                    ->setParameter('endDate', $endDateTime->format('Y-m-d 23:59:59'));
            } elseif ($startDateTime) {
                $endOfDay = (clone $startDateTime)->setTime(23, 59, 59);
                $qb->andWhere("$alias.$field BETWEEN :startDate AND :endOfDay")
                    ->setParameter('startDate', $startDateTime->format('Y-m-d 00:00:00'))
                    ->setParameter('endOfDay', $endOfDay->format('Y-m-d 23:59:59'));
            } elseif ($endDateTime) {
                $startOfDay = (clone $endDateTime)->setTime(0, 0, 0);
                $qb->andWhere("$alias.$field BETWEEN :startOfDay AND :endDate")
                    ->setParameter('startOfDay', $startOfDay->format('Y-m-d 00:00:00'))
                    ->setParameter('endDate', $endDateTime->format('Y-m-d 23:59:59'));
            }
        }
        return $qb;
    }



    /**
     * Méthode générique pour télécharger des données filtrées par date et état.
     * 
     * @param QueryBuilder $qb L'instance de QueryBuilder à laquelle les filtres seront appliqués.
     * @param int $hours Le nombre d'heures dans le passé pour commencer le filtre.
     * @param $state L'état à filtrer.
     * @param string|null $type Le type à filtrer. Peut être null.
     * @param string $dateField Le champ de date sur lequel appliquer le filtre. Par défaut, 'updatedAt'.
     * @return array Retourne un tableau des résultats de la requête.
     */
    public function downloadFilteredData(QueryBuilder $qb, $hours, $state, ?string $type = null, string $dateField = 'updatedAt'): array
    {
        $currentTime = new \DateTime();
        $pastTime = (new \DateTime())->modify("-$hours hours");

        $qb->where('d.state = :state')
           ->setParameter('state', $state)
           ->andWhere("d.$dateField BETWEEN :pastTime AND :currentTime")
           ->setParameter('pastTime', $pastTime->format('Y-m-d H:i:s'))
           ->setParameter('currentTime', $currentTime->format('Y-m-d H:i:s'));

        if ($type !== null) {
            $qb->andWhere('d.type = :type')
               ->setParameter('type', $type)
            ;

        }

        return $qb->getQuery()->getResult();
    }

}
