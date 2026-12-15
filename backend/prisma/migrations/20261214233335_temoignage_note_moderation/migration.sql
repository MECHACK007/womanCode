-- AlterTable
ALTER TABLE `temoignage` ADD COLUMN `aValider` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `email` VARCHAR(190) NULL,
    ADD COLUMN `note` TINYINT NULL;

-- CreateIndex
CREATE INDEX `Temoignage_aValider_idx` ON `Temoignage`(`aValider`);
