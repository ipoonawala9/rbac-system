package com.botmakers.rbac.controller;

import com.botmakers.rbac.dto.response.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@Tag(name = "Content", description = "Role-based content endpoints")
public class ContentController {

    // ── PUBLIC ──────────────────────────────────────────────
    @GetMapping("/api/public")
    @Operation(summary = "Public content", description = "Accessible by everyone, no authentication required")
    public ResponseEntity<ApiResponse<Map<String, String>>> publicContent() {
        return ResponseEntity.ok(ApiResponse.success("Public content retrieved", Map.of(
            "message", "Welcome! This content is available to everyone.",
            "endpoint", "/api/public"
        )));
    }

    // ── USER ─────────────────────────────────────────────────
    @GetMapping("/api/user")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @Operation(
        summary = "User content",
        description = "Accessible by USER and ADMIN roles",
        security = @SecurityRequirement(name = "bearerAuth")
    )
    public ResponseEntity<ApiResponse<Map<String, String>>> userContent() {
        return ResponseEntity.ok(ApiResponse.success("User content retrieved", Map.of(
            "message", "Welcome, authenticated user! You have access to standard user features.",
            "endpoint", "/api/user",
            "features", "Profile management, view content, basic settings"
        )));
    }

    // ── ADMIN ─────────────────────────────────────────────────
    @GetMapping("/api/admin")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(
        summary = "Admin content",
        description = "Accessible only by ADMIN role",
        security = @SecurityRequirement(name = "bearerAuth")
    )
    public ResponseEntity<ApiResponse<Map<String, String>>> adminContent() {
        return ResponseEntity.ok(ApiResponse.success("Admin content retrieved", Map.of(
            "message", "Welcome, Administrator! You have full system access.",
            "endpoint", "/api/admin",
            "features", "User management, system configuration, analytics dashboard, audit logs"
        )));
    }
}
