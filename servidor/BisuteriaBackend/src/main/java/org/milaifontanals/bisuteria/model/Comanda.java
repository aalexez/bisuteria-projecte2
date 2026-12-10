package org.milaifontanals.bisuteria.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class Comanda {

    private int idComanda;
    private LocalDateTime data;
    private String nomClient;
    private String emailClient;
    private BigDecimal base;
    private BigDecimal iva;
    private BigDecimal total;

    public Comanda() {
    }

    public Comanda(int idComanda, LocalDateTime data,
            String nomClient, String emailClient,
            BigDecimal base, BigDecimal iva,
            BigDecimal total) {

        this.idComanda = idComanda;
        this.data = data;
        this.nomClient = nomClient;
        this.emailClient = emailClient;
        this.base = base;
        this.iva = iva;
        this.total = total;
    }

    public int getIdComanda() {
        return idComanda;
    }

    public void setIdComanda(int idComanda) {
        this.idComanda = idComanda;
    }

    public LocalDateTime getData() {
        return data;
    }

    public void setData(LocalDateTime data) {
        this.data = data;
    }

    public String getNomClient() {
        return nomClient;
    }

    public void setNomClient(String nomClient) {
        this.nomClient = nomClient;
    }

    public String getEmailClient() {
        return emailClient;
    }

    public void setEmailClient(String emailClient) {
        this.emailClient = emailClient;
    }

    public BigDecimal getBase() {
        return base;
    }

    public void setBase(BigDecimal base) {
        this.base = base;
    }

    public BigDecimal getIva() {
        return iva;
    }

    public void setIva(BigDecimal iva) {
        this.iva = iva;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }
}