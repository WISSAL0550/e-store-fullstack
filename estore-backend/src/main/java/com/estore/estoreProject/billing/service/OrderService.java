package com.estore.estoreProject.billing.service;

import com.estore.estoreProject.billing.entity.Order;
import com.estore.estoreProject.billing.entity.OrderItem;
import com.estore.estoreProject.billing.repository.OrderItemRepository;
import com.estore.estoreProject.billing.repository.OrderRepository;
import com.estore.estoreProject.exception.EmptyCartException;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import com.estore.estoreProject.exception.StockInsufficientException;
import com.estore.estoreProject.inventory.entity.Inventory;
import com.estore.estoreProject.inventory.repository.InventoryRepository;
import com.estore.estoreProject.shopping.entity.Cart;
import com.estore.estoreProject.shopping.entity.CartItem;
import com.estore.estoreProject.shopping.repository.CartItemRepository;
import com.estore.estoreProject.shopping.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    // ✅ AJOUT : repository Inventory pour décrémenter le stock
    private final InventoryRepository inventoryRepository;

    public OrderService(OrderRepository orderRepository,
                        OrderItemRepository orderItemRepository,
                        CartRepository cartRepository,
                        CartItemRepository cartItemRepository,
                        InventoryRepository inventoryRepository) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.inventoryRepository = inventoryRepository;
    }

    public Order createOrderFromCart(Long cartId) {
        Optional<Cart> cartOptional = cartRepository.findById(cartId);
        if (!cartOptional.isPresent()) {
            throw new ResourceNotFoundException("Panier introuvable");
        }

        Cart cart = cartOptional.get();
        List<CartItem> cartItems = cartItemRepository.findByCartId(cartId);

        if (cartItems.isEmpty()) {
            throw new EmptyCartException("Le panier est vide");
        }

        // ✅ AJOUT : vérification du stock pour chaque article avant de créer la commande
        for (CartItem item : cartItems) {
            Optional<Inventory> inventoryOptional = inventoryRepository.findByProductId(item.getProduct().getId());
            if (!inventoryOptional.isPresent()) {
                throw new ResourceNotFoundException("Stock introuvable pour le produit : " + item.getProduct().getName());
            }
            Inventory inventory = inventoryOptional.get();
            if (inventory.getQuantity() < item.getQuantity()) {
                throw new StockInsufficientException(
                        "Stock insuffisant pour : " + item.getProduct().getName() +
                                ". Disponible : " + inventory.getQuantity() +
                                ", demandé : " + item.getQuantity()
                );
            }
        }

        double total = 0.0;
        for (CartItem item : cartItems) {
            total += item.getUnitPrice() * item.getQuantity();
        }

        Order order = new Order();
        order.setOrderDate(LocalDateTime.now());
        order.setTotalAmount(total);
        order.setStatus("CONFIRMED");
        order.setUser(cart.getUser());

        Order savedOrder = orderRepository.save(order);

        for (CartItem item : cartItems) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(savedOrder);
            orderItem.setProduct(item.getProduct());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setUnitPrice(item.getUnitPrice());
            orderItemRepository.save(orderItem);

            // ✅ AJOUT : décrémentation du stock après validation
            Inventory inventory = inventoryRepository.findByProductId(item.getProduct().getId()).get();
            inventory.setQuantity(inventory.getQuantity() - item.getQuantity());
            inventoryRepository.save(inventory);
        }

        // ✅ AJOUT : vider le panier après la commande
        cartItemRepository.deleteAll(cartItems);

        return savedOrder;
    }

    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public List<OrderItem> getOrderItems(Long orderId) {
        return orderItemRepository.findByOrderId(orderId);
    }
}