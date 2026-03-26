// src/pages/Dashboard/Dashboard.jsx
import React from 'react';
import { useResources } from '../../hooks/useResources';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import SearchBar from '../../components/dashboard/SearchBar';
import ResourceList from '../../components/dashboard/ResourceList';
import LoadingState from '../../components/dashboard/LoadingState';
import ErrorState from '../../components/dashboard/ErrorState';
import EmptyState from '../../components/dashboard/EmptyState';

const Dashboard = () => {
  const { 
    resources, 
    loading, 
    error, 
    searchQuery, 
    handleSearch, 
    handleUpvote, 
    refresh 
  } = useResources();

  const handleClearSearch = () => {
    handleSearch('');
  };

  return (
    <div className="dashboard-page">
      <DashboardHeader title="Developer Resource Hub" />
      
      <main className="dashboard-main container">
        <div className="dashboard-controls">
          <SearchBar onSearch={handleSearch} initialValue={searchQuery} />
        </div>

        {loading && <LoadingState />}
        
        {error && !loading && (
          <ErrorState message={error} onRetry={refresh} />
        )}

        {!loading && !error && resources.length === 0 && (
          <EmptyState searchQuery={searchQuery} onClear={handleClearSearch} />
        )}

        {!loading && !error && resources.length > 0 && (
          <ResourceList resources={resources} onUpvote={handleUpvote} />
        )}
      </main>
      
      <footer className="dashboard-footer-main">
        <p>&copy; {new Date().getFullYear()} DevHub. Built with ❤️ for Developers.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
