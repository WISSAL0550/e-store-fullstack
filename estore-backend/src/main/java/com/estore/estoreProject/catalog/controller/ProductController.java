package com.estore.estoreProject.catalog.controller;

import com.estore.estoreProject.catalog.entity.Product;
import com.estore.estoreProject.catalog.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        Product savedProduct = productService.saveProduct(product);
        return ResponseEntity.ok(savedProduct);
    }

    // ✅ MODIFIÉ : GET /api/products peut maintenant recevoir keyword et categoryId
    // Exemples :
    //   GET /api/products                        → tous les produits
    //   GET /api/products?keyword=laptop         → recherche par mot-clé
    //   GET /api/products?categoryId=2           → filtrage par catégorie
    //   GET /api/products?keyword=laptop&categoryId=2 → les deux combinés
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId) {

        List<Product> products = productService.getProducts(keyword, categoryId);
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        Optional<Product> product = productService.getProductById(id);

        if (product.isPresent()) {
            return ResponseEntity.ok(product.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
