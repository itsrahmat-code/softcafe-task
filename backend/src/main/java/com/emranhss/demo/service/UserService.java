package com.emranhss.demo.service;

import com.emranhss.demo.dto.UserRequest;
import com.emranhss.demo.dto.UserResponse;
import com.emranhss.demo.entity.User;
import com.emranhss.demo.exception.ResourceNotFoundException;
import com.emranhss.demo.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {

    private final UserRepository repository;
    private final PasswordEncoder encoder;

    public UserService(UserRepository repository, PasswordEncoder encoder) {
        this.repository = repository;
        this.encoder = encoder;
    }

    public List<UserResponse> findAll() {
        return repository.findAll().stream().map(this::mapToDto).toList();
    }

    public UserResponse findById(Long id) {
        return mapToDto(repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found")));
    }

    public UserResponse create(UserRequest request) {
        if (repository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (repository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(encoder.encode(request.getPassword()));
        user.setStatus(request.getStatus());

        return mapToDto(repository.save(user));
    }

    public UserResponse update(Long id, UserRequest request) {
        User user = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(encoder.encode(request.getPassword()));
        user.setStatus(request.getStatus());

        return mapToDto(repository.save(user));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    private UserResponse mapToDto(User user) {
        UserResponse dto = new UserResponse();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setPassword(user.getPassword());
        dto.setStatus(user.getStatus());
        return dto;
    }
}
