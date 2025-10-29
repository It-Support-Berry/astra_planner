<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20240828124522 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE dysfunction DROP FOREIGN KEY FK_E774CC40C65AD4E2');
        $this->addSql('ALTER TABLE dysfunction ADD CONSTRAINT FK_E774CC40C65AD4E2 FOREIGN KEY (dysfunction_defaults_id) REFERENCES dysfunction_default (id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE dysfunction DROP FOREIGN KEY FK_E774CC40C65AD4E2');
        $this->addSql('ALTER TABLE dysfunction ADD CONSTRAINT FK_E774CC40C65AD4E2 FOREIGN KEY (dysfunction_defaults_id) REFERENCES dysfunction (id)');
    }
}
