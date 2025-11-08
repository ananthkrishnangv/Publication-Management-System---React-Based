import React from 'react';

interface TableSkeletonProps {
  rows?: number;
  cols?: number;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({ rows = 5, cols = 4 }) => {
  return (
    <div className="w-full animate-pulse space-y-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex space-x-4 items-center">
            {Array.from({ length: cols }).map((_, j) => (
                <div 
                    key={j} 
                    className="h-5 bg-gray-200 rounded-md"
                    style={{width: `${[40, 15, 20, 15][j % 4]}%`}} // Varying widths for realism
                ></div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default TableSkeleton;
