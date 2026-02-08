package com.emranhss.demo.restcontroller;

import com.emranhss.demo.dto.LoginRequest;
import com.emranhss.demo.dto.LoginResponse;
import com.emranhss.demo.dto.UserRequest;
import com.emranhss.demo.dto.UserResponse;
import com.emranhss.demo.service.AuthService;
import com.emranhss.demo.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UserService userService;

    public AuthController(AuthService authService, UserService userService) {
        this.authService = authService;
        this.userService = userService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        String token = authService.login(request.getUsername(), request.getPassword());
        return new LoginResponse(token);
    }

    @PostMapping("/register")
    public UserResponse register(@Valid @RequestBody UserRequest request) {
        return userService.create(request);
    }
}
