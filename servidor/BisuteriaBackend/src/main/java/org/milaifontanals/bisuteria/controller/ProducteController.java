package org.milaifontanals.bisuteria.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

import org.milaifontanals.bisuteria.model.Producte;
import org.milaifontanals.bisuteria.model.Categoria;
import org.milaifontanals.bisuteria.model.TipusIVA;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@RestController
public class ProducteController {

    @GetMapping("/productes")
    public List<Producte> getProductes() {

        Categoria categoria = new Categoria(1, "Collars");

        TipusIVA iva = new TipusIVA(
                1, "General", new BigDecimal("21"));

        Producte p1 = new Producte(
                1,
                "Collar de perles",
                "Collar artesanal",
                new BigDecimal("25.00"),
                "Perles",
                "collar.jpg",
                true,
                categoria,
                iva
        );

        Producte p2 = new Producte(
                2,
                "Collar de plata",
                "Collar fet a mà",
                new BigDecimal("35.00"),
                "Plata",
                "collar_plata.jpg",
                true,
                categoria,
                iva
        );

        List<Producte> productes = new ArrayList<>();

        productes.add(p1);
        productes.add(p2);

        return productes;
    }
}