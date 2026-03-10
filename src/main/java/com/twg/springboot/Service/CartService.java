package com.twg.springboot.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.twg.springboot.entites.Cart;
import com.twg.springboot.entites.CartItem;
import com.twg.springboot.entites.Product;
import com.twg.springboot.entites.User;
import com.twg.springboot.repositories.CartItemRepository;
import com.twg.springboot.repositories.CartRepository;
import com.twg.springboot.repositories.ProductRepository;
import com.twg.springboot.repositories.UserRepository;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    public Cart addToCart(Long userId, Long productId, int quantity) {

        Cart cart = cartRepository.findById(userId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("User not found"));
                    newCart.setUser(user);
                    return cartRepository.save(newCart);
                });

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        Optional<CartItem> existingItem=cartItemRepository.findByCartIdAndProductId( cart.getId(), productId);
        
        if(existingItem.isPresent()) {
        	 CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
            cartItemRepository.save(item);
        }
        else {
        	
        
        CartItem cartItem = new CartItem();
        cartItem.setCart(cart);
        cartItem.setProduct(product);
        cartItem.setQuantity(quantity);

        cartItemRepository.save(cartItem);
       }

        return cart;
    }

    public List<CartItem> getCartItems(Long userId) {
        Cart cart = cartRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        return cartItemRepository.findAll()
                .stream()
                .filter(item -> item.getCart().getId().equals(cart.getId()))
                .toList();
    }

    public void removeItem(Long cartItemId) {
        cartItemRepository.deleteById(cartItemId);
    }
    
    public CartItem updateCartItem(Long cartItemId, int quantity){

    	CartItem cartItem =
    	cartItemRepository.findById(cartItemId)
    	.orElseThrow(() -> new RuntimeException("Cart item not found"));

    	cartItem.setQuantity(quantity);

    	return cartItemRepository.save(cartItem);

    	}
}