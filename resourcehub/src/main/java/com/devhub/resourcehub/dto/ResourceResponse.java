package com.devhub.resourcehub.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ResourceResponse {
    private Long id;
    private String title;
    private String url;
    private String description;
    private Long userId;
    private String username;
    private Long categoryId;
    private String categoryName;
    private Integer upvotesCount;
    private LocalDateTime createdAt;
}
