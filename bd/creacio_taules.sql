DROP TABLE LINIA_COMANDA CASCADE CONSTRAINTS;
DROP TABLE COMANDA CASCADE CONSTRAINTS;
DROP TABLE PRODUCTE CASCADE CONSTRAINTS;
DROP TABLE TIPUS_IVA CASCADE CONSTRAINTS;
DROP TABLE CATEGORIA CASCADE CONSTRAINTS;

DROP SEQUENCE comanda_seq;

CREATE TABLE CATEGORIA(
    id_categoria NUMBER,
    nom VARCHAR2(50) NOT NULL,

    CONSTRAINT pk_categoria PRIMARY KEY (id_categoria),
    CONSTRAINT uk_categoria_nom UNIQUE (nom)
);

CREATE TABLE TIPUS_IVA(
    id_iva NUMBER,
    nom VARCHAR2(30) NOT NULL,
    percentatge NUMBER(5, 2) NOT NULL,

    CONSTRAINT pk_tipus_iva PRIMARY KEY (id_iva),
    CONSTRAINT uk_tipus_iva_nom UNIQUE (nom),
    CONSTRAINT ck_tipus_iva_percentatge CHECK (percentatge >= 0 AND percentatge <= 100)
);

-- preu = preu sense IVA. El preu final es calcula amb el percentatge de TIPUS_IVA
-- actiu = 0 amaga el producte del cataleg sense esborrar-lo (les comandes antigues hi apunten)
CREATE TABLE PRODUCTE(
    id_producte NUMBER,
    nom VARCHAR2(100) NOT NULL,
    descripcio VARCHAR2(1000),
    preu NUMBER(8, 2) NOT NULL,
    material VARCHAR2(100),
    imatge VARCHAR2(255),
    actiu NUMBER(1) DEFAULT 1 NOT NULL,
    id_categoria NUMBER NOT NULL,
    id_iva NUMBER NOT NULL,

    CONSTRAINT pk_producte PRIMARY KEY (id_producte),
    CONSTRAINT fk_producte_categoria FOREIGN KEY (id_categoria) REFERENCES CATEGORIA(id_categoria),
    CONSTRAINT fk_producte_iva FOREIGN KEY (id_iva) REFERENCES TIPUS_IVA(id_iva),
    CONSTRAINT ck_producte_preu CHECK (preu >= 0),
    CONSTRAINT ck_producte_actiu CHECK (actiu IN (0, 1))
);

-- Les dades del client van a la comanda: la compra es simulada i no hi ha usuaris registrats
-- base, iva i total es desen per conservar l'import historic encara que canvii el cataleg
CREATE TABLE COMANDA(
    id_comanda NUMBER,
    data DATE DEFAULT SYSDATE NOT NULL,
    nom_client VARCHAR2(100) NOT NULL,
    email_client VARCHAR2(150) NOT NULL,
    base NUMBER(10, 2) NOT NULL,
    iva NUMBER(10, 2) NOT NULL,
    total NUMBER(10, 2) NOT NULL,

    CONSTRAINT pk_comanda PRIMARY KEY (id_comanda),
    CONSTRAINT ck_comanda_imports CHECK (base >= 0 AND iva >= 0),
    -- el total ha de ser la suma de la base i l'IVA ja arrodonits
    CONSTRAINT ck_comanda_total CHECK (total = base + iva)
);

-- Entitat feble de COMANDA: id_linia numera les linies (1, 2, 3...) dins de cada comanda
-- preu_unitari i iva_aplicat es copien del producte en el moment de la compra
CREATE TABLE LINIA_COMANDA(
    id_comanda NUMBER,
    id_linia NUMBER NOT NULL,
    id_producte NUMBER NOT NULL,
    quantitat NUMBER NOT NULL,
    preu_unitari NUMBER(8, 2) NOT NULL,
    iva_aplicat NUMBER(5, 2) NOT NULL,

    CONSTRAINT pk_linia_comanda PRIMARY KEY (id_comanda, id_linia),
    -- en eliminar una comanda s'eliminen les seves linies
    CONSTRAINT fk_linia_comanda FOREIGN KEY (id_comanda) REFERENCES COMANDA(id_comanda) ON DELETE CASCADE,
    CONSTRAINT fk_linia_producte FOREIGN KEY (id_producte) REFERENCES PRODUCTE(id_producte),
    -- un producte no es pot repetir dins de la mateixa comanda (se suma la quantitat)
    CONSTRAINT uk_linia_producte UNIQUE (id_comanda, id_producte),
    CONSTRAINT ck_linia_id CHECK (id_linia > 0),
    CONSTRAINT ck_linia_quantitat CHECK (quantitat >= 1 AND quantitat <= 10),
    CONSTRAINT ck_linia_preu CHECK (preu_unitari >= 0),
    CONSTRAINT ck_linia_iva CHECK (iva_aplicat >= 0 AND iva_aplicat <= 100)
);

CREATE SEQUENCE comanda_seq START WITH 100;
