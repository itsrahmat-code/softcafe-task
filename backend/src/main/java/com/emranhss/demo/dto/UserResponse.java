package com.emranhss.demo.dto;

import com.emranhss.demo.entity.User;

public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private String password;
    private User.Status status;


    public UserResponse() {
    }

    public UserResponse(Long id, String username, String email, String password, User.Status status) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public User.Status getStatus() {
        return status;
    }

    public void setStatus(User.Status status) {
        this.status = status;
    }
}

