package com.estore.estoreProject.config;

import com.estore.estoreProject.catalog.entity.Category;
import com.estore.estoreProject.catalog.entity.Product;
import com.estore.estoreProject.catalog.repository.CategoryRepository;
import com.estore.estoreProject.catalog.repository.ProductRepository;
import com.estore.estoreProject.customer.entity.Profile;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.ProfileRepository;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.inventory.entity.Inventory;
import com.estore.estoreProject.inventory.repository.InventoryRepository;
import com.estore.estoreProject.review.entity.Review;
import com.estore.estoreProject.review.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;
    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final ReviewRepository reviewRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public DataInitializer(CategoryRepository categoryRepository,
                           ProductRepository productRepository,
                           InventoryRepository inventoryRepository,
                           UserRepository userRepository,
                           ProfileRepository profileRepository,
                           ReviewRepository reviewRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.inventoryRepository = inventoryRepository;
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.reviewRepository = reviewRepository;
    }

    @Override
    public void run(String... args) throws Exception {

        // Ne pas réinsérer si les données existent déjà
        if (categoryRepository.count() > 0) return;

        // ===== CATEGORIES =====
        Category informatique = new Category();
        informatique.setName("Informatique");
        informatique.setDescription("Ordinateurs, accessoires et matériel informatique");
        categoryRepository.save(informatique);

        Category smartphones = new Category();
        smartphones.setName("Smartphones");
        smartphones.setDescription("Téléphones mobiles et accessoires");
        categoryRepository.save(smartphones);

        Category livres = new Category();
        livres.setName("Livres");
        livres.setDescription("Romans, manuels et livres techniques");
        categoryRepository.save(livres);

        Category sport = new Category();
        sport.setName("Sport");
        sport.setDescription("Équipements et vêtements de sport");
        categoryRepository.save(sport);

        // ===== PRODUITS =====
        Product laptop = new Product();
        laptop.setName("Laptop Dell Inspiron 15");
        laptop.setPrice(5999.99);
        laptop.setDescription("Ordinateur portable Intel Core i5, 8Go RAM, 512Go SSD");
        laptop.setImageUrl("/images/dell.png");
        laptop.setCategory(informatique);
        productRepository.save(laptop);

        Product clavier = new Product();
        clavier.setName("Clavier mécanique RGB");
        clavier.setPrice(299.99);
        clavier.setDescription("Clavier mécanique gaming avec rétroéclairage RGB");
        clavier.setImageUrl("/images/clavier.png");
        clavier.setCategory(informatique);
        productRepository.save(clavier);

        Product souris = new Product();
        souris.setName("Souris sans fil Logitech");
        souris.setPrice(149.99);
        souris.setDescription("Souris ergonomique sans fil, autonomie 18 mois");
        souris.setImageUrl("/images/souris.png");
        souris.setCategory(informatique);
        productRepository.save(souris);

        Product iphone = new Product();
        iphone.setName("iPhone 14 128Go");
        iphone.setPrice(8999.99);
        iphone.setDescription("Smartphone Apple iPhone 14, 128Go, noir");
        iphone.setImageUrl("/images/iPhone.png");
        iphone.setCategory(smartphones);
        productRepository.save(iphone);

        Product samsung = new Product();
        samsung.setName("Samsung Galaxy S23");
        samsung.setPrice(7499.99);
        samsung.setDescription("Smartphone Samsung Galaxy S23, 256Go, blanc");
        samsung.setImageUrl("/images/s23.png");
        samsung.setCategory(smartphones);
        productRepository.save(samsung);

        Product livreJava = new Product();
        livreJava.setName("Spring Boot en action");
        livreJava.setPrice(199.99);
        livreJava.setDescription("Livre de référence pour apprendre Spring Boot");
        livreJava.setImageUrl("/images/spring.png");
        livreJava.setCategory(livres);
        productRepository.save(livreJava);

        Product livreAngular = new Product();
        livreAngular.setName("Angular - Le guide complet");
        livreAngular.setPrice(179.99);
        livreAngular.setDescription("Maîtrisez Angular de zéro à expert");
        livreAngular.setImageUrl("/images/Ang.png");
        livreAngular.setCategory(livres);
        productRepository.save(livreAngular);

        Product ballon = new Product();
        ballon.setName("Ballon de football Adidas");
        ballon.setPrice(89.99);
        ballon.setDescription("Ballon officiel taille 5, idéal pour les matchs");
        ballon.setImageUrl("/images/ballon.png");
        ballon.setCategory(sport);
        productRepository.save(ballon);

        // ===== STOCKS =====
        createInventory(laptop, 15);
        createInventory(clavier, 30);
        createInventory(souris, 50);
        createInventory(iphone, 10);
        createInventory(samsung, 12);
        createInventory(livreJava, 25);
        createInventory(livreAngular, 20);
        createInventory(ballon, 40);

        // ===== UTILISATEURS =====
        User admin = new User();
        admin.setFirstName("Admin");
        admin.setLastName("EStore");
        admin.setEmail("admin@estore.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        userRepository.save(admin);

        Profile adminProfile = new Profile();
        adminProfile.setPhone("0600000001");
        adminProfile.setAddress("123 Rue Principale");
        adminProfile.setCity("Casablanca");
        adminProfile.setCountry("Maroc");
        adminProfile.setUser(admin);
        profileRepository.save(adminProfile);

        User alice = new User();
        alice.setFirstName("Alice");
        alice.setLastName("Martin");
        alice.setEmail("alice@test.com");
        alice.setPassword(passwordEncoder.encode("password123"));
        userRepository.save(alice);

        Profile aliceProfile = new Profile();
        aliceProfile.setPhone("0600000002");
        aliceProfile.setAddress("45 Avenue Hassan II");
        aliceProfile.setCity("Rabat");
        aliceProfile.setCountry("Maroc");
        aliceProfile.setUser(alice);
        profileRepository.save(aliceProfile);

        User bob = new User();
        bob.setFirstName("Bob");
        bob.setLastName("Dupont");
        bob.setEmail("bob@test.com");
        bob.setPassword(passwordEncoder.encode("password123"));
        userRepository.save(bob);

        // ===== AVIS MONGODB =====
        Review avis1 = new Review();
        avis1.setProductId(laptop.getId());
        avis1.setUserId(alice.getId());
        avis1.setAuthorName("Alice Martin");
        avis1.setRating(5);
        avis1.setComment("Excellent laptop, très rapide et silencieux. Je recommande vivement !");
        avis1.setCreatedAt(LocalDateTime.now().minusDays(5));
        reviewRepository.save(avis1);

        Review avis2 = new Review();
        avis2.setProductId(laptop.getId());
        avis2.setUserId(bob.getId());
        avis2.setAuthorName("Bob Dupont");
        avis2.setRating(4);
        avis2.setComment("Bon rapport qualité-prix, batterie correcte.");
        avis2.setCreatedAt(LocalDateTime.now().minusDays(2));
        reviewRepository.save(avis2);

        Review avis3 = new Review();
        avis3.setProductId(iphone.getId());
        avis3.setUserId(alice.getId());
        avis3.setAuthorName("Alice Martin");
        avis3.setRating(5);
        avis3.setComment("Superbe téléphone, appareil photo incroyable !");
        avis3.setCreatedAt(LocalDateTime.now().minusDays(1));
        reviewRepository.save(avis3);

        System.out.println("===================================");
        System.out.println("  Données de démo initialisées !");
        System.out.println("  Comptes de test :");
        System.out.println("    admin@estore.com / admin123");
        System.out.println("    alice@test.com   / password123");
        System.out.println("    bob@test.com     / password123");
        System.out.println("===================================");
    }

    private void createInventory(Product product, int quantity) {
        Inventory inventory = new Inventory();
        inventory.setProduct(product);
        inventory.setQuantity(quantity);
        inventoryRepository.save(inventory);
    }
}