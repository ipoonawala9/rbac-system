package com.botmakers.rbac.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeIn;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.annotations.servers.Server;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
    info = @Info(
        title = "RBAC Authentication API",
        version = "1.0",
        description = "Full Stack Authentication & Role-Based Access Control System",
        contact = @Contact(name = "Botmakers", email = "dev@botmakers.com")
    ),
    servers = @Server(url = "http://localhost:8080", description = "Local Development Server")
)
@SecurityScheme(
    name = "bearerAuth",
    description = "JWT Authentication - Enter 'Bearer <token>'",
    scheme = "bearer",
    type = SecuritySchemeType.HTTP,
    bearerFormat = "JWT",
    in = SecuritySchemeIn.HEADER
)
public class OpenApiConfig {
}
