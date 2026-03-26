package com.devhub.resourcehub.service;

import com.devhub.resourcehub.dto.ResourceRequest;
import com.devhub.resourcehub.dto.ResourceResponse;
import com.devhub.resourcehub.exception.ResourceNotFoundException;
import com.devhub.resourcehub.model.Category;
import com.devhub.resourcehub.model.Resource;
import com.devhub.resourcehub.model.User;
import com.devhub.resourcehub.repository.ResourceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ResourceServiceImpl implements ResourceService {

    private final ResourceRepository resourceRepository;

    @Override
    @Transactional
    public ResourceResponse createResource(ResourceRequest request) {
        // In a real app, we would fetch User and Category from repositories
        // For this module, we'll create proxy objects or assume they exist
        User user = new User();
        user.setId(request.getUserId());

        Category category = new Category();
        category.setId(request.getCategoryId());

        Resource resource = Resource.builder()
                .title(request.getTitle())
                .url(request.getUrl())
                .description(request.getDescription())
                .user(user)
                .category(category)
                .build();

        Resource savedResource = resourceRepository.save(resource);
        return mapToResponse(savedResource);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ResourceResponse> getAllResources(Long categoryId, String searchTerm, Pageable pageable) {
        return resourceRepository.findAllWithFilters(categoryId, searchTerm, pageable)
                .map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public ResourceResponse getResourceById(Long id) {
        Resource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found with id: " + id));
        return mapToResponse(resource);
    }

    @Override
    @Transactional
    public ResourceResponse updateResource(Long id, ResourceRequest request) {
        Resource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found with id: " + id));

        resource.setTitle(request.getTitle());
        resource.setUrl(request.getUrl());
        resource.setDescription(request.getDescription());

        // Update category if changed
        if (!resource.getCategory().getId().equals(request.getCategoryId())) {
            Category category = new Category();
            category.setId(request.getCategoryId());
            resource.setCategory(category);
        }

        Resource updatedResource = resourceRepository.save(resource);
        return mapToResponse(updatedResource);
    }

    @Override
    @Transactional
    public void deleteResource(Long id) {
        if (!resourceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Resource not found with id: " + id);
        }
        resourceRepository.deleteById(id);
    }

    private ResourceResponse mapToResponse(Resource resource) {
        return ResourceResponse.builder()
                .id(resource.getId())
                .title(resource.getTitle())
                .url(resource.getUrl())
                .description(resource.getDescription())
                .userId(resource.getUser().getId())
                .username(resource.getUser().getUsername())
                .categoryId(resource.getCategory().getId())
                .categoryName(resource.getCategory().getName())
                .upvotesCount(resource.getUpvotesCount())
                .createdAt(resource.getCreatedAt())
                .build();
    }
}
