<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20240814131814 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE action_plan (id INT AUTO_INCREMENT NOT NULL, defaults LONGTEXT NOT NULL, solution LONGTEXT DEFAULT NULL, created_at DATETIME NOT NULL, user_id INT NOT NULL, team_id INT DEFAULT NULL, INDEX IDX_ABBBE073A76ED395 (user_id), INDEX IDX_ABBBE073296CD8AE (team_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE action_plan_machine (action_plan_id INT NOT NULL, machine_id INT NOT NULL, INDEX IDX_37C843AC323B8A7A (action_plan_id), INDEX IDX_37C843ACF6B75B26 (machine_id), PRIMARY KEY(action_plan_id, machine_id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE atelier (id INT AUTO_INCREMENT NOT NULL, description LONGTEXT DEFAULT NULL, created_at DATETIME NOT NULL, user_id INT NOT NULL, INDEX IDX_E1BB1823A76ED395 (user_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE atelier_response_item (id INT AUTO_INCREMENT NOT NULL, response TINYINT(1) NOT NULL, question_id INT NOT NULL, atelier_id INT NOT NULL, INDEX IDX_A02CC6931E27F6BF (question_id), INDEX IDX_A02CC69382E2CF35 (atelier_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE control (id INT AUTO_INCREMENT NOT NULL, tint VARCHAR(255) DEFAULT NULL, article VARCHAR(255) DEFAULT NULL, number_turn VARCHAR(50) DEFAULT NULL, stoped TINYINT(1) DEFAULT NULL, mold VARCHAR(255) DEFAULT NULL, description LONGTEXT DEFAULT NULL, created_at DATETIME DEFAULT NULL, updated_at DATETIME DEFAULT NULL, description_resolve LONGTEXT DEFAULT NULL, status VARCHAR(255) DEFAULT NULL, state VARCHAR(15) DEFAULT NULL, defaults_id INT NOT NULL, machine_id INT NOT NULL, user_control_id INT NOT NULL, user_resolve_id INT DEFAULT NULL, team_id INT NOT NULL, INDEX IDX_EDDB2C4BA2C2A69B (defaults_id), INDEX IDX_EDDB2C4BF6B75B26 (machine_id), INDEX IDX_EDDB2C4B95D901E2 (user_control_id), INDEX IDX_EDDB2C4B63D854F6 (user_resolve_id), INDEX IDX_EDDB2C4B296CD8AE (team_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE control_default (id INT AUTO_INCREMENT NOT NULL, name VARCHAR(255) NOT NULL, active TINYINT(1) DEFAULT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE dysfunction (id INT AUTO_INCREMENT NOT NULL, defaults LONGTEXT NOT NULL, solution LONGTEXT DEFAULT NULL, state TINYINT(1) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME DEFAULT NULL, type VARCHAR(15) DEFAULT NULL, team_id INT NOT NULL, user_id INT DEFAULT NULL, user_resolve_id INT DEFAULT NULL, INDEX IDX_E774CC40296CD8AE (team_id), INDEX IDX_E774CC40A76ED395 (user_id), INDEX IDX_E774CC4063D854F6 (user_resolve_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE dysfunction_machine (dysfunction_id INT NOT NULL, machine_id INT NOT NULL, INDEX IDX_492A5DF326FC6570 (dysfunction_id), INDEX IDX_492A5DF3F6B75B26 (machine_id), PRIMARY KEY(dysfunction_id, machine_id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE leakage (id INT AUTO_INCREMENT NOT NULL, description LONGTEXT DEFAULT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, state VARCHAR(25) NOT NULL, team_id INT NOT NULL, machine_id INT NOT NULL, user_id INT DEFAULT NULL, INDEX IDX_9F478059296CD8AE (team_id), INDEX IDX_9F478059F6B75B26 (machine_id), INDEX IDX_9F478059A76ED395 (user_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE leakage_response_item (id INT AUTO_INCREMENT NOT NULL, response VARCHAR(10) NOT NULL, name VARCHAR(10) NOT NULL, question_id INT NOT NULL, leakage_id INT NOT NULL, INDEX IDX_3BC9258D1E27F6BF (question_id), INDEX IDX_3BC9258DD6179CE8 (leakage_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE machine (id INT AUTO_INCREMENT NOT NULL, name VARCHAR(255) NOT NULL, active TINYINT(1) DEFAULT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE planning (id INT AUTO_INCREMENT NOT NULL, date DATE DEFAULT NULL, created_at DATETIME NOT NULL, description_planning LONGTEXT DEFAULT NULL, updated_at DATETIME DEFAULT NULL, validation_description LONGTEXT DEFAULT NULL, number_of VARCHAR(50) DEFAULT NULL, is_urgent TINYINT(1) DEFAULT NULL, state VARCHAR(50) NOT NULL, number VARCHAR(255) DEFAULT NULL, cycle DOUBLE PRECISION DEFAULT NULL, checklist TINYINT(1) NOT NULL, type VARCHAR(10) NOT NULL, team_id INT NOT NULL, planning_purpose_id INT NOT NULL, user_planning_id INT NOT NULL, user_validator_id INT DEFAULT NULL, INDEX IDX_D499BFF6296CD8AE (team_id), INDEX IDX_D499BFF6E6631051 (planning_purpose_id), INDEX IDX_D499BFF6949D9A84 (user_planning_id), INDEX IDX_D499BFF630A836EE (user_validator_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE planning_machine (planning_id INT NOT NULL, machine_id INT NOT NULL, INDEX IDX_C868826F3D865311 (planning_id), INDEX IDX_C868826FF6B75B26 (machine_id), PRIMARY KEY(planning_id, machine_id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE planning_purpose (id INT AUTO_INCREMENT NOT NULL, description VARCHAR(255) NOT NULL, active TINYINT(1) NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE planning_response_item (id INT AUTO_INCREMENT NOT NULL, response VARCHAR(10) NOT NULL, name VARCHAR(10) NOT NULL, question_id INT NOT NULL, planning_id INT NOT NULL, INDEX IDX_43A746021E27F6BF (question_id), INDEX IDX_43A746023D865311 (planning_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE question (id INT AUTO_INCREMENT NOT NULL, description VARCHAR(255) NOT NULL, active TINYINT(1) NOT NULL, dtype VARCHAR(255) NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE team (id INT AUTO_INCREMENT NOT NULL, name VARCHAR(100) NOT NULL, active TINYINT(1) NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE user (id INT AUTO_INCREMENT NOT NULL, matricule VARCHAR(100) NOT NULL, roles JSON NOT NULL, password VARCHAR(255) NOT NULL, firstname VARCHAR(255) NOT NULL, lastname VARCHAR(255) NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('CREATE TABLE validation_pending_list (id INT AUTO_INCREMENT NOT NULL, name VARCHAR(100) NOT NULL, active TINYINT(1) NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('ALTER TABLE action_plan ADD CONSTRAINT FK_ABBBE073A76ED395 FOREIGN KEY (user_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE action_plan ADD CONSTRAINT FK_ABBBE073296CD8AE FOREIGN KEY (team_id) REFERENCES team (id)');
        $this->addSql('ALTER TABLE action_plan_machine ADD CONSTRAINT FK_37C843AC323B8A7A FOREIGN KEY (action_plan_id) REFERENCES action_plan (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE action_plan_machine ADD CONSTRAINT FK_37C843ACF6B75B26 FOREIGN KEY (machine_id) REFERENCES machine (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE atelier ADD CONSTRAINT FK_E1BB1823A76ED395 FOREIGN KEY (user_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE atelier_response_item ADD CONSTRAINT FK_A02CC6931E27F6BF FOREIGN KEY (question_id) REFERENCES question (id)');
        $this->addSql('ALTER TABLE atelier_response_item ADD CONSTRAINT FK_A02CC69382E2CF35 FOREIGN KEY (atelier_id) REFERENCES atelier (id)');
        $this->addSql('ALTER TABLE control ADD CONSTRAINT FK_EDDB2C4BA2C2A69B FOREIGN KEY (defaults_id) REFERENCES control_default (id)');
        $this->addSql('ALTER TABLE control ADD CONSTRAINT FK_EDDB2C4BF6B75B26 FOREIGN KEY (machine_id) REFERENCES machine (id)');
        $this->addSql('ALTER TABLE control ADD CONSTRAINT FK_EDDB2C4B95D901E2 FOREIGN KEY (user_control_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE control ADD CONSTRAINT FK_EDDB2C4B63D854F6 FOREIGN KEY (user_resolve_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE control ADD CONSTRAINT FK_EDDB2C4B296CD8AE FOREIGN KEY (team_id) REFERENCES team (id)');
        $this->addSql('ALTER TABLE dysfunction ADD CONSTRAINT FK_E774CC40296CD8AE FOREIGN KEY (team_id) REFERENCES team (id)');
        $this->addSql('ALTER TABLE dysfunction ADD CONSTRAINT FK_E774CC40A76ED395 FOREIGN KEY (user_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE dysfunction ADD CONSTRAINT FK_E774CC4063D854F6 FOREIGN KEY (user_resolve_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE dysfunction_machine ADD CONSTRAINT FK_492A5DF326FC6570 FOREIGN KEY (dysfunction_id) REFERENCES dysfunction (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE dysfunction_machine ADD CONSTRAINT FK_492A5DF3F6B75B26 FOREIGN KEY (machine_id) REFERENCES machine (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE leakage ADD CONSTRAINT FK_9F478059296CD8AE FOREIGN KEY (team_id) REFERENCES team (id)');
        $this->addSql('ALTER TABLE leakage ADD CONSTRAINT FK_9F478059F6B75B26 FOREIGN KEY (machine_id) REFERENCES machine (id)');
        $this->addSql('ALTER TABLE leakage ADD CONSTRAINT FK_9F478059A76ED395 FOREIGN KEY (user_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE leakage_response_item ADD CONSTRAINT FK_3BC9258D1E27F6BF FOREIGN KEY (question_id) REFERENCES question (id)');
        $this->addSql('ALTER TABLE leakage_response_item ADD CONSTRAINT FK_3BC9258DD6179CE8 FOREIGN KEY (leakage_id) REFERENCES leakage (id)');
        $this->addSql('ALTER TABLE planning ADD CONSTRAINT FK_D499BFF6296CD8AE FOREIGN KEY (team_id) REFERENCES team (id)');
        $this->addSql('ALTER TABLE planning ADD CONSTRAINT FK_D499BFF6E6631051 FOREIGN KEY (planning_purpose_id) REFERENCES planning_purpose (id)');
        $this->addSql('ALTER TABLE planning ADD CONSTRAINT FK_D499BFF6949D9A84 FOREIGN KEY (user_planning_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE planning ADD CONSTRAINT FK_D499BFF630A836EE FOREIGN KEY (user_validator_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE planning_machine ADD CONSTRAINT FK_C868826F3D865311 FOREIGN KEY (planning_id) REFERENCES planning (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE planning_machine ADD CONSTRAINT FK_C868826FF6B75B26 FOREIGN KEY (machine_id) REFERENCES machine (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE planning_response_item ADD CONSTRAINT FK_43A746021E27F6BF FOREIGN KEY (question_id) REFERENCES question (id)');
        $this->addSql('ALTER TABLE planning_response_item ADD CONSTRAINT FK_43A746023D865311 FOREIGN KEY (planning_id) REFERENCES planning (id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE action_plan DROP FOREIGN KEY FK_ABBBE073A76ED395');
        $this->addSql('ALTER TABLE action_plan DROP FOREIGN KEY FK_ABBBE073296CD8AE');
        $this->addSql('ALTER TABLE action_plan_machine DROP FOREIGN KEY FK_37C843AC323B8A7A');
        $this->addSql('ALTER TABLE action_plan_machine DROP FOREIGN KEY FK_37C843ACF6B75B26');
        $this->addSql('ALTER TABLE atelier DROP FOREIGN KEY FK_E1BB1823A76ED395');
        $this->addSql('ALTER TABLE atelier_response_item DROP FOREIGN KEY FK_A02CC6931E27F6BF');
        $this->addSql('ALTER TABLE atelier_response_item DROP FOREIGN KEY FK_A02CC69382E2CF35');
        $this->addSql('ALTER TABLE control DROP FOREIGN KEY FK_EDDB2C4BA2C2A69B');
        $this->addSql('ALTER TABLE control DROP FOREIGN KEY FK_EDDB2C4BF6B75B26');
        $this->addSql('ALTER TABLE control DROP FOREIGN KEY FK_EDDB2C4B95D901E2');
        $this->addSql('ALTER TABLE control DROP FOREIGN KEY FK_EDDB2C4B63D854F6');
        $this->addSql('ALTER TABLE control DROP FOREIGN KEY FK_EDDB2C4B296CD8AE');
        $this->addSql('ALTER TABLE dysfunction DROP FOREIGN KEY FK_E774CC40296CD8AE');
        $this->addSql('ALTER TABLE dysfunction DROP FOREIGN KEY FK_E774CC40A76ED395');
        $this->addSql('ALTER TABLE dysfunction DROP FOREIGN KEY FK_E774CC4063D854F6');
        $this->addSql('ALTER TABLE dysfunction_machine DROP FOREIGN KEY FK_492A5DF326FC6570');
        $this->addSql('ALTER TABLE dysfunction_machine DROP FOREIGN KEY FK_492A5DF3F6B75B26');
        $this->addSql('ALTER TABLE leakage DROP FOREIGN KEY FK_9F478059296CD8AE');
        $this->addSql('ALTER TABLE leakage DROP FOREIGN KEY FK_9F478059F6B75B26');
        $this->addSql('ALTER TABLE leakage DROP FOREIGN KEY FK_9F478059A76ED395');
        $this->addSql('ALTER TABLE leakage_response_item DROP FOREIGN KEY FK_3BC9258D1E27F6BF');
        $this->addSql('ALTER TABLE leakage_response_item DROP FOREIGN KEY FK_3BC9258DD6179CE8');
        $this->addSql('ALTER TABLE planning DROP FOREIGN KEY FK_D499BFF6296CD8AE');
        $this->addSql('ALTER TABLE planning DROP FOREIGN KEY FK_D499BFF6E6631051');
        $this->addSql('ALTER TABLE planning DROP FOREIGN KEY FK_D499BFF6949D9A84');
        $this->addSql('ALTER TABLE planning DROP FOREIGN KEY FK_D499BFF630A836EE');
        $this->addSql('ALTER TABLE planning_machine DROP FOREIGN KEY FK_C868826F3D865311');
        $this->addSql('ALTER TABLE planning_machine DROP FOREIGN KEY FK_C868826FF6B75B26');
        $this->addSql('ALTER TABLE planning_response_item DROP FOREIGN KEY FK_43A746021E27F6BF');
        $this->addSql('ALTER TABLE planning_response_item DROP FOREIGN KEY FK_43A746023D865311');
        $this->addSql('DROP TABLE action_plan');
        $this->addSql('DROP TABLE action_plan_machine');
        $this->addSql('DROP TABLE atelier');
        $this->addSql('DROP TABLE atelier_response_item');
        $this->addSql('DROP TABLE control');
        $this->addSql('DROP TABLE control_default');
        $this->addSql('DROP TABLE dysfunction');
        $this->addSql('DROP TABLE dysfunction_machine');
        $this->addSql('DROP TABLE leakage');
        $this->addSql('DROP TABLE leakage_response_item');
        $this->addSql('DROP TABLE machine');
        $this->addSql('DROP TABLE planning');
        $this->addSql('DROP TABLE planning_machine');
        $this->addSql('DROP TABLE planning_purpose');
        $this->addSql('DROP TABLE planning_response_item');
        $this->addSql('DROP TABLE question');
        $this->addSql('DROP TABLE team');
        $this->addSql('DROP TABLE user');
        $this->addSql('DROP TABLE validation_pending_list');
    }
}
