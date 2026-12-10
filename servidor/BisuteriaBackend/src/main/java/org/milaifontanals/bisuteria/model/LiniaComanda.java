package org.milaifontanals.bisuteria.model;

import java.math.BigDecimal;

public class LiniaComanda {

    private Comanda comanda;
    private Producte producte;
    private int quantitat;
    private BigDecimal preuUnitari;
    private BigDecimal pctIva;

    public LiniaComanda() {
    }

    public LiniaComanda(Comanda comanda,
            Producte producte, int quantitat,
            BigDecimal preuUnitari, BigDecimal pctIva) {

        this.comanda = comanda;
        this.producte = producte;
        this.quantitat = quantitat;
        this.preuUnitari = preuUnitari;
        this.pctIva = pctIva;
    }

    public Comanda getComanda() {
        return comanda;
    }

    public void setComanda(Comanda comanda) {
        this.comanda = comanda;
    }

    public Producte getProducte() {
        return producte;
    }

    public void setProducte(Producte producte) {
        this.producte = producte;
    }

    public int getQuantitat() {
        return quantitat;
    }

    public void setQuantitat(int quantitat) {
        this.quantitat = quantitat;
    }

    public BigDecimal getPreuUnitari() {
        return preuUnitari;
    }

    public void setPreuUnitari(BigDecimal preuUnitari) {
        this.preuUnitari = preuUnitari;
    }

    public BigDecimal getPctIva() {
        return pctIva;
    }

    public void setPctIva(BigDecimal pctIva) {
        this.pctIva = pctIva;
    }
}