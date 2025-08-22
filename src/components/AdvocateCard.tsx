import React, { memo } from 'react';
import { Advocate } from '../types';

interface AdvocateCardProps {
  advocate: Advocate;
}

export const AdvocateCard: React.FC<AdvocateCardProps> = memo(({ advocate }) => {
  const formatPhoneNumber = (phoneNumber: number) => {
    const phone = phoneNumber.toString();
    return `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`;
  };

  const getDegreeColor = (degree: string) => {
    switch (degree) {
      case 'MD': return 'bg-blue-100 text-blue-800';
      case 'PhD': return 'bg-purple-100 text-purple-800';
      case 'MSW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
            {advocate.firstName[0]}{advocate.lastName[0]}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {advocate.firstName} {advocate.lastName}
            </h3>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDegreeColor(advocate.degree)}`}>
              {advocate.degree}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-600">
          📍 {advocate.city}
        </div>
        <div className="text-sm font-medium text-blue-600">
          {advocate.yearsOfExperience} years experience
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Specialties</h4>
        <div className="flex flex-wrap gap-1">
          {advocate.specialties.slice(0, 3).map((specialty, index) => (
            <span 
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700"
            >
              {specialty}
            </span>
          ))}
          {advocate.specialties.length > 3 && (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-200 text-gray-600">
              +{advocate.specialties.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-600">
          📞 {formatPhoneNumber(advocate.phoneNumber)}
        </div>
        <button className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
          Contact
        </button>
      </div>
    </div>
  );
});

AdvocateCard.displayName = 'AdvocateCard';
