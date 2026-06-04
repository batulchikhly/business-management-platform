package com.business.dto;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class RegisterResponse {

    private Long userId;

    private String message;

    public RegisterResponse() {
    }

    public RegisterResponse(Long userId, String message) {
        this.userId = userId;
        this.message = message;
    }

}
