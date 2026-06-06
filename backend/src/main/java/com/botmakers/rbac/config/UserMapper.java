package com.botmakers.rbac.config;

import com.botmakers.rbac.dto.response.UserResponse;
import com.botmakers.rbac.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface UserMapper {
    UserResponse toUserResponse(User user);
}
