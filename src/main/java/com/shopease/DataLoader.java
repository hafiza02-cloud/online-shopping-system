package com.shopease;

import com.shopease.model.Product;
import com.shopease.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner loadProducts(ProductRepository repository) {

        return args -> {

            if (repository.count() > 0) {
                return;
            }

            // =========================
            // MEN
            // =========================

            repository.save(new Product(
                    "Classic Men's Watch",
                    "Men",
                    2499,
                    "Men_watch_1.jpg",
                    "Classic stylish watch for men.",
                    20
            ));

            repository.save(new Product(
                    "Premium Men's Watch",
                    "Men",
                    2999,
                    "Men_watch_2.jpg",
                    "Premium watch with an elegant design.",
                    15
            ));

            repository.save(new Product(
                    "Modern Men's Watch",
                    "Men",
                    1999,
                    "Men_watch_3.jpg",
                    "Modern everyday watch for men.",
                    25
            ));


            // =========================
            // WOMEN
            // =========================

            repository.save(new Product(
                    "Women's Dress",
                    "Women",
                    1599,
                    "women_dress_1.jpg",
                    "Elegant women's dress for every occasion.",
                    25
            ));

            repository.save(new Product(
                    "Women's Jeans",
                    "Women",
                    1299,
                    "women_jeans_1.jpg",
                    "Comfortable and stylish women's jeans.",
                    30
            ));

            repository.save(new Product(
                    "Women's Top",
                    "Women",
                    899,
                    "women_top_1.jpg",
                    "Trendy women's top with a modern style.",
                    30
            ));

            repository.save(new Product(
                    "Women's Watch",
                    "Women",
                    1899,
                    "women_watch_1.jpg",
                    "Elegant watch designed for women.",
                    18
            ));


            // =========================
            // SHOES
            // =========================

            repository.save(new Product(
                    "Women's Casual Shoes",
                    "Shoes",
                    1499,
                    "women_shoes_1.jpg",
                    "Comfortable casual shoes for everyday use.",
                    20
            ));

            repository.save(new Product(
                    "Women's Fashion Shoes",
                    "Shoes",
                    1799,
                    "women_shoes_2.jpg",
                    "Stylish fashion shoes for women.",
                    15
            ));

            repository.save(new Product(
                    "Women's Sneakers",
                    "Shoes",
                    1999,
                    "women_shoes_3.jpg",
                    "Comfortable sneakers for daily wear.",
                    25
            ));

            repository.save(new Product(
                    "Women's Premium Shoes",
                    "Shoes",
                    2299,
                    "women_shoes_4.jpg",
                    "Premium shoes with a stylish finish.",
                    12
            ));


            // =========================
            // BAGS
            // =========================

            repository.save(new Product(
                    "Classic Backpack",
                    "Bags",
                    999,
                    "backpack_1.jpg",
                    "Practical backpack for everyday use.",
                    30
            ));

            repository.save(new Product(
                    "Travel Backpack",
                    "Bags",
                    1399,
                    "backpack_2.jpg",
                    "Spacious backpack suitable for travel.",
                    20
            ));

            repository.save(new Product(
                    "Casual Backpack",
                    "Bags",
                    1099,
                    "backpack_3.jpg",
                    "Lightweight backpack for daily use.",
                    25
            ));

            repository.save(new Product(
                    "Premium Backpack",
                    "Bags",
                    1699,
                    "backpack_4.jpg",
                    "Premium backpack with extra storage.",
                    15
            ));

            repository.save(new Product(
                    "College Backpack",
                    "Bags",
                    899,
                    "backpack_5.jpg",
                    "Durable backpack suitable for college.",
                    35
            ));


            // =========================
            // ELECTRONICS
            // =========================

            repository.save(new Product(
                    "Wireless Headphones",
                    "Electronics",
                    2499,
                    "Headphones_1.jpg",
                    "Wireless headphones with clear sound.",
                    20
            ));

            repository.save(new Product(
                    "Premium Headphones",
                    "Electronics",
                    3499,
                    "Headphones_2.jpg",
                    "Premium headphones for an immersive experience.",
                    15
            ));

            repository.save(new Product(
                    "Bluetooth Headphones",
                    "Electronics",
                    1999,
                    "Headphones_3.jpg",
                    "Bluetooth headphones for everyday entertainment.",
                    25
            ));


            // =========================
            // HOME
            // =========================

            repository.save(new Product(
                    "Coffee Mug",
                    "Home",
                    399,
                    "Coffee Mug_1.jpg",
                    "Stylish coffee mug for your home or office.",
                    40
            ));

            repository.save(new Product(
                    "Classic Coffee Mug",
                    "Home",
                    449,
                    "Coffee Mug_2.jpg",
                    "Classic ceramic coffee mug.",
                    35
            ));

            repository.save(new Product(
                    "Premium Coffee Mug",
                    "Home",
                    599,
                    "Coffee Mug_3.jpg",
                    "Premium mug with an elegant design.",
                    25
            ));

            repository.save(new Product(
                    "Modern Coffee Mug",
                    "Home",
                    499,
                    "Coffee Mug_4.jpg",
                    "Modern coffee mug for everyday use.",
                    30
            ));

            repository.save(new Product(
                    "Designer Coffee Mug",
                    "Home",
                    649,
                    "Coffee Mug_5.jpg",
                    "Designer coffee mug with a stylish finish.",
                    20
            ));

            System.out.println("====================================");
            System.out.println("       ShopEase Products Loaded");
            System.out.println("====================================");
            System.out.println("Total Products: " + repository.count());
        };
    }
}
