package com.estore.estoreProject.catalog.service;

import com.estore.estoreProject.catalog.entity.Product;
import com.estore.estoreProject.catalog.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }


    public List<Product> getProducts(String keyword, Long categoryId) {
        if (keyword != null && !keyword.isEmpty() && categoryId != null) {
            // Les deux filtres combinés
            return productRepository.findByNameContainingIgnoreCaseAndCategoryId(keyword, categoryId);
        } else if (keyword != null && !keyword.isEmpty()) {
            // Recherche par mot-clé uniquement
            return productRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(keyword, keyword);
        } else if (categoryId != null) {
            // Filtrage par catégorie uniquement
            return productRepository.findByCategoryId(categoryId);
        } else {
            // Aucun filtre → tous les produits
            return productRepository.findAll();
        }
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }


}