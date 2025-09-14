import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const ContractsContext = createContext();

export const useContracts = () => {
  const context = useContext(ContractsContext);
  if (!context) {
    throw new Error('useContracts must be used within a ContractsProvider');
  }
  return context;
};

export const ContractsProvider = ({ children }) => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Fetch contracts from mock API
  const fetchContracts = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/contracts.json');
      if (!response.ok) {
        throw new Error('Failed to fetch contracts');
      }
      const data = await response.json();
      setContracts(data.contracts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Get single contract by ID
  const getContractById = useCallback((id) => {
    return contracts.find(contract => contract.id === parseInt(id));
  }, [contracts]);

  // Filter contracts based on search and filters
  const filteredContracts = useMemo(() => {
    return contracts.filter(contract => {
      const matchesSearch = contract.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           contract.parties.some(party => party.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = statusFilter === 'All' || contract.status === statusFilter;
      const matchesRisk = riskFilter === 'All' || contract.riskScore === riskFilter;
      
      return matchesSearch && matchesStatus && matchesRisk;
    });
  }, [contracts, searchTerm, statusFilter, riskFilter]);

  // Paginated contracts
  const paginatedContracts = useMemo(() => {
    return filteredContracts.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredContracts, currentPage, itemsPerPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredContracts.length / itemsPerPage);
  }, [filteredContracts.length, itemsPerPage]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, riskFilter]);

  const value = {
    contracts,
    filteredContracts,
    paginatedContracts,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    riskFilter,
    setRiskFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    fetchContracts,
    getContractById
  };

  return (
    <ContractsContext.Provider value={value}>
      {children}
    </ContractsContext.Provider>
  );
};