package org.milaifontanals.bisuteria.model;

import java.math.BigDecimal;

public class TipusIVA {

    private int idIva;
    private String nom;
    private BigDecimal percentatge;

    public TipusIVA() {
    }

    public TipusIVA(int idIva, String nom, BigDecimal percentatge) {
        this.idIva = idIva;
        this.nom = nom;
        this.percentatge = percentatge;
    }

    public int getIdIva() {
        return idIva;
    }

    public void setIdIva(int idIva) {
        this.idIva = idIva;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public BigDecimal getPercentatge() {
        return percentatge;
    }

    public void setPercentatge(BigDecimal percentatge) {
        this.percentatge = percentatge;
    }
}