import { useState, useEffect } from 'react';
import { useContracts } from '../context/ContractsContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import ContractTable from '../components/ContractTable';
import Pagination from '../components/Pagination';
import UploadModal from '../components/UploadModal';

const Dashboard = () => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const { fetchContracts } = useContracts();

  useEffect(() => {
    fetchContracts();
  }, [fetchContracts]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex h-screen pt-16">
        <Sidebar onUploadClick={() => setIsUploadModalOpen(true)} />
        
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <div className="px-4 py-6 sm:px-0">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Contracts</h1>
                <p className="mt-1 text-sm text-gray-600">
                  Manage and monitor your contract portfolio
                </p>
              </div>

              {/* Search and Filters */}
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex-1 max-w-lg">
                  <SearchBar />
                </div>
                <div>
                  <Filters />
                </div>
              </div>

              {/* Contracts Table */}
              <div className="mb-6">
                <ContractTable />
              </div>

              {/* Pagination */}
              <Pagination />
            </div>
          </div>
        </main>
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <UploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;