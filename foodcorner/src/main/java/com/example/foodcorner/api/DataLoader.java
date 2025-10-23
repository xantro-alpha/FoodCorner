package com.example.foodcorner.api;

import java.util.Arrays;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
@Component
public class DataLoader implements CommandLineRunner{

    @Autowired
    private MenuItemRepository repository;

    @Override
    public void run(String... args) throws Exception {
        // Clear existing data
        repository.deleteAll(); 

        // --- PASTE YOUR MANUAL IMAGE URLS HERE ---
        // Find a URL, right-click -> "Copy Image Address"
        
        // Example:
        String burgerImg = "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80";
        String pizzaImg = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80";
        String pastaImg = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80";
        String saladImg = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80";
        String friesImg = "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1025";
        String shakeImg = "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687";
        String wingsImg = "https://plus.unsplash.com/premium_photo-1683657860968-7474e7ea2d80?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687";
        String paneerImg = "https://images.unsplash.com/photo-1666001120694-3ebe8fd207be?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170";
        String biryaniImg = "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1246";
        String samosaImg = "https://plus.unsplash.com/premium_photo-1695297516676-04a259917c03?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687";


        // Add your new items with the manual URLs
        repository.saveAll(Arrays.asList(
            new MenuItem(null, "Classic Burger", "A juicy veg patty", 150.00, burgerImg),
            new MenuItem(null, "Cheese Pizza", "Classic mozzarella", 250.00, pizzaImg),
            new MenuItem(null, "Veggie Pasta", "Pasta with fresh veggies", 180.00, pastaImg),
            new MenuItem(null, "Chicken Salad", "Grilled chicken breast", 200.00, saladImg),
            new MenuItem(null, "French Fries", "Crispy golden fries", 90.00, friesImg),
            new MenuItem(null, "Chocolate Shake", "Thick chocolate milkshake", 120.00, shakeImg),
            new MenuItem(null, "Spicy Chicken Wings", "6 pieces, hot sauce", 220.00, wingsImg),
            new MenuItem(null, "Paneer Tikka", "Grilled cottage cheese", 210.00, paneerImg),
            new MenuItem(null, "Veg Biryani", "Aromatic rice and vegetables", 190.00, biryaniImg),
            new MenuItem(null, "Samosa", "2 pieces, potato filling", 60.00, samosaImg)
            
            // You can add the other 15 items here if you want,
            // just find more URLs for them.
        ));

        System.out.println("Loaded " + repository.count() + " menu items with YOUR manual URLs.");
    }
}

        
       
           