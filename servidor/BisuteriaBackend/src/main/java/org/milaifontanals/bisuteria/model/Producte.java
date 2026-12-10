package org.milaifontanals.bisuteria.model;

import java.math.BigDecimal;

public class Producte {

    private int idProducte;
    private String nom;
    private String descripcio;
    private BigDecimal preu;
    private String material;
    private String imatge;
    private boolean actiu;
    private Categoria categoria;
    private TipusIVA tipusIva;

    public Producte() {
    }

    public Producte(int idProducte, String nom,
            String descripcio, BigDecimal preu,
            String material, String imatge,
            boolean actiu, Categoria categoria,
            TipusIVA tipusIva) {

        this.idProducte = idProducte;
        this.nom = nom;
        this.descripcio = descripcio;
        this.preu = preu;
        this.material = material;
        this.imatge = imatge;
        this.actiu = actiu;
        this.categoria = categoria;
        this.tipusIva = tipusIva;
    }

    public int getIdProducte() {
        return idProducte;
    }

    public void setIdProducte(int idProducte) {
        this.idProducte = idProducte;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getDescripcio() {
        return descripcio;
    }

    public void setDescripcio(String descripcio) {
        this.descripcio = descripcio;
    }

    public BigDecimal getPreu() {
        return preu;
    }

    public void setPreu(BigDecimal preu) {
        this.preu = preu;
    }

    public String getMaterial() {
        return material;
    }

    public void setMaterial(String material) {
        this.material = material;
    }

    public String getImatge() {
        return imatge;
    }

    public void setImatge(String imatge) {
        this.imatge = imatge;
    }

    public boolean isActiu() {
        return actiu;
    }

    public void setActiu(boolean actiu) {
        this.actiu = actiu;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }

    public TipusIVA getTipusIva() {
        return tipusIva;
    }

    public void setTipusIva(TipusIVA tipusIva) {
        this.tipusIva = tipusIva;
    }
}