-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fullname` VARCHAR(120) NOT NULL,
    `email` VARCHAR(190) NOT NULL,
    `passwordHash` VARCHAR(255) NOT NULL,
    `role` ENUM('ADMIN', 'EDITEUR') NOT NULL DEFAULT 'EDITEUR',
    `actif` BOOLEAN NOT NULL DEFAULT true,
    `failedLogins` INTEGER NOT NULL DEFAULT 0,
    `lockedUntil` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Session` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tokenHash` CHAR(64) NOT NULL,
    `userId` INTEGER NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `ip` VARCHAR(45) NULL,
    `userAgent` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Session_tokenHash_key`(`tokenHash`),
    INDEX `Session_userId_idx`(`userId`),
    INDEX `Session_expiresAt_idx`(`expiresAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PasswordReset` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tokenHash` CHAR(64) NOT NULL,
    `userId` INTEGER NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `usedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `PasswordReset_tokenHash_key`(`tokenHash`),
    INDEX `PasswordReset_userId_idx`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AuditLog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NULL,
    `action` VARCHAR(60) NOT NULL,
    `entity` VARCHAR(60) NULL,
    `entityId` VARCHAR(40) NULL,
    `ip` VARCHAR(45) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `AuditLog_createdAt_idx`(`createdAt`),
    INDEX `AuditLog_action_idx`(`action`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Slider` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titreFr` VARCHAR(255) NOT NULL,
    `titreEn` VARCHAR(255) NULL,
    `sousTitreFr` VARCHAR(255) NULL,
    `sousTitreEn` VARCHAR(255) NULL,
    `descriptionFr` TEXT NULL,
    `descriptionEn` TEXT NULL,
    `image` VARCHAR(255) NULL,
    `lien` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Slider_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Programme` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(160) NOT NULL,
    `nomFr` VARCHAR(255) NOT NULL,
    `nomEn` VARCHAR(255) NULL,
    `descriptionFr` TEXT NULL,
    `descriptionEn` TEXT NULL,
    `contenuFr` MEDIUMTEXT NULL,
    `contenuEn` MEDIUMTEXT NULL,
    `image` VARCHAR(255) NULL,
    `lien` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Programme_slug_key`(`slug`),
    INDEX `Programme_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Actualite` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(160) NOT NULL,
    `titreFr` VARCHAR(255) NOT NULL,
    `titreEn` VARCHAR(255) NULL,
    `extraitFr` TEXT NULL,
    `extraitEn` TEXT NULL,
    `contenuFr` MEDIUMTEXT NULL,
    `contenuEn` MEDIUMTEXT NULL,
    `image` VARCHAR(255) NULL,
    `datePub` DATE NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Actualite_slug_key`(`slug`),
    INDEX `Actualite_statut_datePub_idx`(`statut`, `datePub`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Temoignage` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(190) NOT NULL,
    `roleFr` VARCHAR(190) NULL,
    `roleEn` VARCHAR(190) NULL,
    `temoignageFr` TEXT NULL,
    `temoignageEn` TEXT NULL,
    `image` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Temoignage_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Ambassadrice` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(190) NOT NULL,
    `roleFr` VARCHAR(190) NULL,
    `roleEn` VARCHAR(190) NULL,
    `bioFr` TEXT NULL,
    `bioEn` TEXT NULL,
    `image` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Ambassadrice_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Partenaire` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(190) NOT NULL,
    `image` VARCHAR(255) NULL,
    `lien` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Partenaire_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GalerieItem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titreFr` VARCHAR(255) NULL,
    `titreEn` VARCHAR(255) NULL,
    `image` VARCHAR(255) NOT NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `GalerieItem_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Equipe` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(190) NOT NULL,
    `roleFr` VARCHAR(190) NULL,
    `roleEn` VARCHAR(190) NULL,
    `bioFr` TEXT NULL,
    `bioEn` TEXT NULL,
    `image` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Equipe_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Territoire` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(190) NOT NULL,
    `descriptionFr` TEXT NULL,
    `descriptionEn` TEXT NULL,
    `image` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Territoire_statut_position_idx`(`statut`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Evenement` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titreFr` VARCHAR(255) NOT NULL,
    `titreEn` VARCHAR(255) NULL,
    `descriptionFr` TEXT NULL,
    `descriptionEn` TEXT NULL,
    `dateEvt` DATE NULL,
    `lieu` VARCHAR(190) NULL,
    `image` VARCHAR(255) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `statut` ENUM('PUBLIE', 'BROUILLON') NOT NULL DEFAULT 'PUBLIE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Evenement_statut_dateEvt_idx`(`statut`, `dateEvt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Demande` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `type` VARCHAR(40) NOT NULL,
    `nom` VARCHAR(190) NULL,
    `email` VARCHAR(190) NULL,
    `telephone` VARCHAR(60) NULL,
    `message` TEXT NULL,
    `donnees` JSON NULL,
    `statut` ENUM('NOUVEAU', 'EN_COURS', 'TRAITE', 'CLOS') NOT NULL DEFAULT 'NOUVEAU',
    `notes` TEXT NULL,
    `ip` VARCHAR(45) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Demande_type_statut_idx`(`type`, `statut`),
    INDEX `Demande_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `NewsletterAbonne` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(190) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `NewsletterAbonne_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Parametre` (
    `cle` VARCHAR(60) NOT NULL,
    `valeur` TEXT NULL,

    PRIMARY KEY (`cle`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Media` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(255) NOT NULL,
    `chemin` VARCHAR(255) NOT NULL,
    `mime` VARCHAR(60) NOT NULL,
    `taille` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Session` ADD CONSTRAINT `Session_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PasswordReset` ADD CONSTRAINT `PasswordReset_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AuditLog` ADD CONSTRAINT `AuditLog_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
