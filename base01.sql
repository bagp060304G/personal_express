USE base01;

-- OPCIÓN A: Si la tabla ya existe y tiene registros (recomendado)
ALTER TABLE personal
  ADD COLUMN ciudad    VARCHAR(80)   NOT NULL DEFAULT '',
  ADD COLUMN telefono  VARCHAR(20)   NOT NULL DEFAULT '',
  ADD COLUMN sexo      VARCHAR(15)   NOT NULL DEFAULT '',
  ADD COLUMN email     VARCHAR(120)  NOT NULL DEFAULT '',
  ADD COLUMN fechanac  DATE          NULL,
  ADD COLUMN salario   DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  ADD COLUMN profesion VARCHAR(100)  NOT NULL DEFAULT '';

-- OPCIÓN B: Si vas a recrear la tabla desde cero
DROP TABLE IF EXISTS personal;
CREATE TABLE personal (
  codigo    INT AUTO_INCREMENT PRIMARY KEY,
  nombre    VARCHAR(100)  NOT NULL,
  edad      INT           NOT NULL,
  ciudad    VARCHAR(80)   NOT NULL,
  telefono  VARCHAR(20)   NOT NULL,
  sexo      VARCHAR(15)   NOT NULL,
  email     VARCHAR(120)  NOT NULL,
  fechanac  DATE          NOT NULL,
  salario   DECIMAL(10,2) NOT NULL,
  profesion VARCHAR(100)  NOT NULL
);