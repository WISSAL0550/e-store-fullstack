package com.estore.estoreProject.customer.service;

import com.estore.estoreProject.customer.dto.LoginRequest;
import com.estore.estoreProject.customer.dto.RegisterRequest;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.exception.BadRequestException;
import com.estore.estoreProject.exception.EmailAlreadyExistsException;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    // ✅ AJOUT : encodeur BCrypt pour hacher les mots de passe
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Email déjà utilisé");
        }

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        // ✅ CORRECTION : mot de passe haché avant sauvegarde
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        return userRepository.save(user);
    }

    public User login(LoginRequest request) {
        Optional<User> userOptional = userRepository.findByEmail(request.getEmail());

        if (!userOptional.isPresent()) {
            throw new ResourceNotFoundException("Email introuvable");
        }

        User user = userOptional.get();

        // ✅ CORRECTION : comparaison avec le hash BCrypt (pas d'égalité directe)
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadRequestException("Mot de passe incorrect");
        }

        return user;
    }
}