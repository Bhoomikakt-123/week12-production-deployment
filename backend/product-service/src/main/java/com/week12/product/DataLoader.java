package com.week12.product;
import org.springframework.boot.CommandLineRunner;import org.springframework.stereotype.Component;
@Component public class DataLoader implements CommandLineRunner { private final ProductRepository repo; public DataLoader(ProductRepository repo){this.repo=repo;} public void run(String... args){ if(repo.count()==0){ repo.save(new Product("Laptop","High performance developer laptop",65000)); repo.save(new Product("Smart Watch","Fitness and notification watch",4999)); repo.save(new Product("Wireless Earbuds","Noise cancelling earbuds",2499)); } } }
