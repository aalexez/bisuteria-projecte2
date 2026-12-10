package org.milaifontanals.bisuteria.model;

public class Categoria {

    private int idCategoria;
    private String nom;

    public Categoria() {
    }

    public Categoria(int idCategoria, String nom) {
        this.idCategoria = idCategoria;
        this.nom = nom;
    }

    public int getIdCategoria() {
        return idCategoria;
    }

    public void setIdCategoria(int idCategoria) {
        this.idCategoria = idCategoria;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }
}