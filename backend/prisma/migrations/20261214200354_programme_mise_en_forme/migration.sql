-- AlterTable
ALTER TABLE `programme` ADD COLUMN `chiffreDetailFr` TEXT NULL,
    ADD COLUMN `chiffreLibelleFr` VARCHAR(190) NULL,
    ADD COLUMN `chiffreValeur` VARCHAR(40) NULL,
    ADD COLUMN `listeFr` TEXT NULL,
    ADD COLUMN `listeTitreFr` VARCHAR(190) NULL,
    ADD COLUMN `noteFr` TEXT NULL;
