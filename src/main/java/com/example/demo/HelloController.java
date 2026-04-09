package com.example.demo;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
public class HelloController {

    @GetMapping("/api/test")
    public String hello() {
        return "Hello from Spring Boot";
    }
}