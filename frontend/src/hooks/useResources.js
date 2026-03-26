// src/hooks/useResources.js
import { useState, useEffect, useCallback } from 'react';
import resourceService from '../services/resourceService';

export const useResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchResources = useCallback(async (search = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await resourceService.getAllResources(search);
      setResources(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResources(searchQuery);
  }, [searchQuery, fetchResources]);

  const handleUpvote = async (resourceId) => {
    // 1. Optimistic Update
    const originalResources = [...resources];
    setResources(prev => 
      prev.map(res => 
        res.id === resourceId 
          ? { ...res, upvotes: (res.upvotes || 0) + 1, hasUpvoted: true } 
          : res
      )
    );

    try {
      await resourceService.upvoteResource(resourceId);
      // Success: No need to do anything as UI is already updated
    } catch (err) {
      // 2. Revert on Failure
      setResources(originalResources);
      alert(err.message || 'Failed to upvote. Please try again.');
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return {
    resources,
    loading,
    error,
    searchQuery,
    handleSearch,
    handleUpvote,
    refresh: () => fetchResources(searchQuery)
  };
};
