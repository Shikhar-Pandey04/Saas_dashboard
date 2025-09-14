import { useContracts } from '../context/ContractsContext';

const Filters = () => {
  const { statusFilter, setStatusFilter, riskFilter, setRiskFilter } = useContracts();

  const statusOptions = ['All', 'Active', 'Expired', 'Renewal Due'];
  const riskOptions = ['All', 'Low', 'Medium', 'High'];

  return (
    <div className="flex space-x-4">
      <div>
        <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Status
        </label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="risk-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Risk Level
        </label>
        <select
          id="risk-filter"
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
          className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
        >
          {riskOptions.map((risk) => (
            <option key={risk} value={risk}>
              {risk}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;