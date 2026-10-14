
CREATE SCHEMA IF NOT EXISTS `basic`;

CREATE TABLE `basic`.`names` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `first_name` VARCHAR(45) NOT NULL,
  `last_name` VARCHAR(45) NOT NULL,
  `age` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`id`));

INSERT INTO `basic`.`names` (`first_name`, `last_name`, `age`) VALUES ('jim', 'smith', '20');
INSERT INTO `basic`.`names` (`first_name`, `last_name`, `age`) VALUES ('joe', 'soap', '33');
INSERT INTO `basic`.`names` (`first_name`, `last_name`, `age`) VALUES ('sue', 'smith', '44');
