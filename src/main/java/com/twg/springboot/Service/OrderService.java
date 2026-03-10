package com.twg.springboot.Service;

import java.util.List; 

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.twg.springboot.entites.Cart;
import com.twg.springboot.entites.CartItem;
import com.twg.springboot.entites.Order;
import com.twg.springboot.entites.OrderItem;
import com.twg.springboot.entites.Product;
import com.twg.springboot.entites.User;
import com.twg.springboot.repositories.CartItemRepository;
import com.twg.springboot.repositories.CartRepository;
import com.twg.springboot.repositories.OrderItemRepository;
import com.twg.springboot.repositories.OrderRepository;
import com.twg.springboot.repositories.ProductRepository;
import com.twg.springboot.repositories.UserRepository;

import jakarta.transaction.Transactional;


@Service
public class OrderService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private CartItemRepository cartItemRepository;
    
    @Autowired
    private ProductRepository productRepository;

    @Transactional
    public Order placeOrder(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUserId(userId);

        if(cart == null){
            throw new RuntimeException("Cart not found");
        }

        List<CartItem> cartItems = cartItemRepository.findByCartId(cart.getId());

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        Order order = new Order();
        order.setUser(user);
        order.setStatus("CREATED");

        Order savedOrder = orderRepository.save(order);

        double total = 0;

        for (CartItem cartItem : cartItems) {

            Product product = cartItem.getProduct();

            //  STOCK VALIDATION
            if (product.getQuantity() < cartItem.getQuantity()) {
                throw new RuntimeException(
                        "Insufficient stock for product: " + product.getName());
            }

            //  REDUCE STOCK
            product.setQuantity(product.getQuantity() - cartItem.getQuantity());
            productRepository.save(product);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(savedOrder);
            orderItem.setProduct(product);
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPrice(product.getPrice());

            total += cartItem.getQuantity() * product.getPrice();

            orderItemRepository.save(orderItem);
        }

        savedOrder.setTotalAmount(total);
        orderRepository.save(savedOrder);

        //  CLEAR CART
        cartItemRepository.deleteAll(cartItems);

        return savedOrder;
    }
    
    public List<Order> getOrdersByUser(Long userId){
        return orderRepository.findByUserId(userId);
    }
    
    
}
