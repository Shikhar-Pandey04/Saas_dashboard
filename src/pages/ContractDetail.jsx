import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useContracts } from '../context/ContractsContext';
import Navbar from '../components/Navbar';

const ContractDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getContractById } = useContracts();
  const [contract, setContract] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);

  useEffect(() => {
    const contractData = getContractById(id);
    if (contractData) {
      setContract(contractData);
    } else {
      navigate('/dashboard');
    }
  }, [id, getContractById, navigate]);

  if (!contract) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const statusStyles = {
      'Active': 'bg-green-100 text-green-800',
      'Expired': 'bg-red-100 text-red-800',
      'Renewal Due': 'bg-yellow-100 text-yellow-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  const getRiskBadge = (risk) => {
    const riskStyles = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${riskStyles[risk] || 'bg-gray-100 text-gray-800'}`}>
        {risk}
      </span>
    );
  };

  const getSeverityBadge = (severity) => {
    const severityStyles = {
      'Low': 'bg-blue-100 text-blue-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${severityStyles[severity] || 'bg-gray-100 text-gray-800'}`}>
        {severity}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'clauses', name: 'Clauses' },
    { id: 'insights', name: 'AI Insights' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 mt-16">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center mb-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="mr-4 text-gray-400 hover:text-gray-600"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{contract.name}</h1>
              <div className="flex items-center space-x-4 mt-2">
                {getStatusBadge(contract.status)}
                {getRiskBadge(contract.riskScore)}
              </div>
            </div>
          </div>
        </div>

        <div className="flex space-x-6">
          {/* Main Content */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-white shadow rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Contract Details</h3>
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Parties</dt>
                      <dd className="mt-1 text-sm text-gray-900">{contract.parties.join(', ')}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Start Date</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formatDate(contract.startDate)}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Expiry Date</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formatDate(contract.expiryDate)}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Status</dt>
                      <dd className="mt-1">{getStatusBadge(contract.status)}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Risk Score</dt>
                      <dd className="mt-1">{getRiskBadge(contract.riskScore)}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            {activeTab === 'clauses' && (
              <div className="space-y-4">
                {contract.clauses.map((clause, index) => (
                  <div key={index} className="bg-white shadow rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-gray-900">{clause.title}</h4>
                        <p className="mt-2 text-sm text-gray-600">{clause.summary}</p>
                      </div>
                      <div className="ml-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {clause.confidenceScore}% confidence
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'insights' && (
              <div className="space-y-6">
                {/* Risks */}
                <div className="bg-white shadow rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Identified Risks</h3>
                  <div className="space-y-4">
                    {contract.aiInsights.risks.map((risk, index) => (
                      <div key={index} className="border-l-4 border-red-400 pl-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="text-sm font-medium text-gray-900">{risk.type}</h4>
                            <p className="mt-1 text-sm text-gray-600">{risk.description}</p>
                          </div>
                          {getSeverityBadge(risk.severity)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-white shadow rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Recommendations</h3>
                  <div className="space-y-4">
                    {contract.aiInsights.recommendations.map((rec, index) => (
                      <div key={index} className="border-l-4 border-blue-400 pl-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="text-sm font-medium text-gray-900">{rec.type}</h4>
                            <p className="mt-1 text-sm text-gray-600">{rec.description}</p>
                          </div>
                          {getSeverityBadge(rec.severity)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Evidence Panel Button */}
          <div className="w-80">
            <button
              onClick={() => setIsEvidenceOpen(!isEvidenceOpen)}
              className="w-full bg-white shadow rounded-lg p-4 text-left hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Evidence</h3>
                <svg
                  className={`h-5 w-5 text-gray-400 transform transition-transform duration-200 ${
                    isEvidenceOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {/* Evidence Panel */}
            {isEvidenceOpen && (
              <div className="mt-4 bg-white shadow rounded-lg p-4">
                <div className="space-y-4">
                  {contract.evidence.map((item, index) => (
                    <div key={index} className="border-l-4 border-primary-400 pl-4">
                      <p className="text-sm text-gray-600 italic">"{item.snippet}"</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs text-gray-500">Relevance</span>
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary-100 text-primary-800">
                          {item.relevanceScore}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractDetail;